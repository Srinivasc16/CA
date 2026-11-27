import 'dotenv/config';
import express, { type Express, type Request, type Response } from 'express';
import {
  formatGeminiError,
  generateBackstory,
  generateDailyInsight,
  resolveDoubt,
  runModelDiagnostics,
  solveBackstoryQuestion,
  streamAnswerEvaluation,
  streamQuizBatch,
} from './gemini.ts';
import { getCachedHeadlines, getNews } from './news.ts';
import {
  addQuestionToSession,
  clearDoubts,
  clearHistory,
  clearSavedItemsForDevice,
  createSession,
  deleteDoubt,
  ensureCachedDoubtForDevice,
  findCachedBackstory,
  findCachedDoubt,
  getBackstoryByKey,
  getHistory,
  getQuestionHistory,
  getRecentBackstories,
  getRecentDoubts,
  getRecentTopicsForDevice,
  getSavedItemsForDevice,
  getStats,
  recordAttempt,
  removeSavedItemForDevice,
  resolveDeviceId,
  saveBackstory,
  saveBackstorySolution,
  saveDoubt,
  syncSavedItemsForDevice,
  toggleSavedItemForDevice,
} from './store.ts';
import { normalizeDifficulty, paperById } from '../src/data/papers.ts';
import type {
  DailyInsight,
  DifficultyId,
  DoubtMode,
  NewsItem,
  QuizCaseMix,
  QuizQuestion,
  SavedItem,
} from '../src/types.ts';

const PAPER_NEWS_PREFS: Record<string, string[]> = {
  fr: ['Corporate', 'Demergers & Restructuring', 'Regulators', 'Banking & Finance', 'AI & Tech'],
  afm: ['Markets', 'Banking & Finance', 'M&A India', 'M&A Global', 'Investment Banking'],
  audit: ['Regulators', 'Corporate', 'AI & Tech', 'Banking & Finance'],
  dt: ['Tax', 'M&A India', 'M&A Global', 'Demergers & Restructuring', 'Policy & Economy'],
  idt: ['Tax', 'Policy & Economy', 'Corporate', 'Local'],
  ibs: ['Demergers & Restructuring', 'M&A India', 'Regulators', 'Corporate', 'Policy & Economy'],
  ib: ['Investment Banking', 'M&A India', 'M&A Global', 'Markets', 'Demergers & Restructuring'],
  pe: ['Private Equity', 'M&A India', 'M&A Global', 'Corporate'],
  hf: ['Hedge Funds', 'Markets', 'M&A Global', 'Policy & Economy'],
  ai: ['AI & Tech', 'Corporate', 'Regulators'],
  geo: ['Geopolitics', 'Policy & Economy', 'Markets', 'Local'],
  mc: ['Consulting & Strategy', 'Demergers & Restructuring', 'Corporate', 'AI & Tech'],
};

const DEFAULT_INSIGHT_FOCUS = ['ib', 'hf', 'fr', 'afm'];
const DAILY_INSIGHT_TTL_MS = 25 * 60 * 1000;
const dailyInsightCache = new Map<string, { at: number; insight: DailyInsight }>();

function parseScoreServer(text: string): number | null {
  const m = text.match(/SCORE:\s*(\d+(?:\.\d+)?)\s*(?:\/\s*10)?/i);
  return m ? Math.max(0, Math.min(10, Number(m[1]))) : null;
}

function startNdjson(res: Response): (payload: unknown) => void {
  res.status(200);
  res.setHeader('Content-Type', 'application/x-ndjson; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache, no-transform');
  res.setHeader('Connection', 'keep-alive');
  res.setHeader('X-Accel-Buffering', 'no');
  res.flushHeaders?.();
  return (payload: unknown) => {
    if (!res.writableEnded) {
      res.write(`${JSON.stringify(payload)}\n`);
    }
  };
}

function pickHeadlinesForPaper(
  items: NewsItem[],
  paper: string,
  archiveItems: NewsItem[] = [],
): NewsItem[] {
  const prefs = PAPER_NEWS_PREFS[paper] || [];
  const livePreferred = items.filter((i) => prefs.includes(i.category));
  if (livePreferred.length >= 6) {
    return [...livePreferred].sort(() => Math.random() - 0.5);
  }
  const archivePreferred = archiveItems.filter((i) => prefs.includes(i.category));
  const combinedPreferred = [...livePreferred, ...archivePreferred];
  const pool =
    combinedPreferred.length >= 6
      ? combinedPreferred
      : items.length >= 6
        ? items
        : [...items, ...archiveItems];
  return [...pool].sort(() => Math.random() - 0.5);
}

function pickHeadlinesForFocus(
  items: NewsItem[],
  focusPapers: string[],
  priorityItems: NewsItem[] = [],
  archiveItems: NewsItem[] = [],
): NewsItem[] {
  const preferredCategories = new Set<string>();
  for (const p of focusPapers) {
    for (const cat of PAPER_NEWS_PREFS[p] || []) {
      preferredCategories.add(cat);
    }
  }

  const seen = new Set<string>();
  const ordered: NewsItem[] = [];
  const pushUnique = (list: NewsItem[]) => {
    for (const item of list) {
      const key = (item.title || '').trim().toLowerCase();
      if (!key || seen.has(key)) continue;
      seen.add(key);
      ordered.push(item);
    }
  };

  pushUnique(priorityItems.filter((i) => preferredCategories.has(i.category)));
  pushUnique(items.filter((i) => preferredCategories.has(i.category)));
  pushUnique(priorityItems);
  pushUnique(items);
  if (ordered.length < 10) {
    pushUnique(archiveItems.filter((i) => preferredCategories.has(i.category)));
    pushUnique(archiveItems);
  }
  return ordered;
}

export function createApiApp(): Express {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.get('/api/diag-models', async (_req: Request, res: Response) => {
    try {
      const result = await runModelDiagnostics();
      res.json(result);
    } catch {
      res.status(500).json({ error: 'Model diagnostics failed.' });
    }
  });

  // Live news endpoint
  app.get('/api/news', async (req: Request, res: Response) => {
    try {
      const city = typeof req.query.city === 'string' ? req.query.city : undefined;
      const tz = typeof req.query.tz === 'string' ? req.query.tz : undefined;
      const force = Boolean(req.query.t);
      const data = await getNews(city, force, tz);
      res.setHeader(
        'Cache-Control',
        force ? 'no-store' : 'public, s-maxage=300, stale-while-revalidate=600',
      );
      res.json(data);
    } catch {
      res.status(500).json({ error: 'Unable to load news headlines right now.' });
    }
  });

  // Daily Professional Insight endpoint (live high-impact market takeaway tailored to selected focus tracks)
  const handleDailyInsight = async (req: Request, res: Response) => {
    try {
      const body = (req.method === 'POST' ? req.body || {} : {}) as {
        focus?: string[];
        refresh?: boolean;
        exclude?: string[];
        city?: string;
        tz?: string;
      };

      const rawFocus = Array.isArray(body.focus)
        ? body.focus
        : typeof req.query.focus === 'string'
          ? req.query.focus.split(',')
          : DEFAULT_INSIGHT_FOCUS;

      const focusPapers = Array.from(
        new Set(
          rawFocus
            .map((s) => String(s || '').trim().toLowerCase())
            .filter((id) => Boolean(paperById(id))),
        ),
      );
      const effectiveFocus = focusPapers.length > 0 ? focusPapers : DEFAULT_INSIGHT_FOCUS;

      const refresh =
        Boolean(body.refresh) ||
        req.query.refresh === '1' ||
        req.query.refresh === 'true';

      const exclude = Array.isArray(body.exclude)
        ? body.exclude.map((t) => String(t || '').trim()).filter(Boolean).slice(0, 12)
        : typeof req.query.exclude === 'string' && req.query.exclude.trim()
          ? [req.query.exclude.trim()]
          : [];

      const city =
        typeof body.city === 'string'
          ? body.city
          : typeof req.query.city === 'string'
            ? req.query.city
            : undefined;
      const tz =
        typeof body.tz === 'string'
          ? body.tz
          : typeof req.query.tz === 'string'
            ? req.query.tz
            : undefined;

      const cacheKey = [...effectiveFocus].sort().join(',');
      const cached = dailyInsightCache.get(cacheKey);
      if (
        !refresh &&
        exclude.length === 0 &&
        cached &&
        Date.now() - cached.at < DAILY_INSIGHT_TTL_MS
      ) {
        res.json(cached.insight);
        return;
      }

      const news = await getCachedHeadlines(city, tz);
      const pool = pickHeadlinesForFocus(
        news.items || [],
        effectiveFocus,
        news.priorityItems || [],
        news.archiveItems || [],
      );

      if (pool.length === 0) {
        res.status(503).json({ error: 'Live market headlines are warming up. Try Refresh shortly.' });
        return;
      }

      const ac = new AbortController();
      res.on('close', () => {
        if (!res.writableFinished) ac.abort();
      });

      const insight = await generateDailyInsight({
        focusPapers: effectiveFocus,
        headlines: pool,
        avoidTitles: exclude,
        signal: ac.signal,
      });

      dailyInsightCache.set(cacheKey, { at: Date.now(), insight });
      if (!res.writableEnded) {
        res.json(insight);
      }
    } catch (err) {
      if (!res.writableEnded) {
        res.status(500).json({ error: formatGeminiError(err) });
      }
    }
  };

  app.get('/api/daily-insight', handleDailyInsight);
  app.post('/api/daily-insight', handleDailyInsight);

  // Streamed quiz generation (uses cached headlines + progressive question chunks)
  app.post('/api/quiz/start', async (req: Request, res: Response) => {
    const deviceId = resolveDeviceId(req.headers['x-device-id']);
    const body = (req.body || {}) as {
      paper?: string;
      difficulty?: string;
      count?: number;
      fresh?: boolean;
      city?: string;
      tz?: string;
      topicId?: string;
      caseMix?: QuizCaseMix;
    };

    const paper = paperById(body.paper)?.id || 'fr';
    const difficulty: DifficultyId = normalizeDifficulty(body.difficulty);
    const count = Math.max(1, Math.min(10, Number(body.count) || 5));
    const fresh = body.fresh !== false;
    const caseMix: QuizCaseMix =
      body.caseMix === 'live' || body.caseMix === 'past' ? body.caseMix : 'mixed';
    const topicId =
      typeof body.topicId === 'string' && body.topicId.trim() ? body.topicId.trim() : undefined;

    const send = startNdjson(res);
    const ac = new AbortController();
    let aborted = false;
    res.on('close', () => {
      if (!res.writableFinished) {
        aborted = true;
        ac.abort();
      }
    });

    const keepalive = setInterval(() => {
      if (!aborted && !res.writableEnded) {
        send({ type: 'status', message: 'Preparing next case…' });
      }
    }, 3500);

    try {
      send({ type: 'status', message: `Drafting Q1 (${difficulty})…` });
      const news = await getCachedHeadlines(body.city, body.tz);
      const headlines = pickHeadlinesForPaper(news.items, paper, news.archiveItems || []);
      const avoidTopics = fresh ? getRecentTopicsForDevice(deviceId, paper) : [];

      let session: ReturnType<typeof createSession> | null = null;

      await streamQuizBatch({
        paper,
        difficulty,
        count,
        headlines,
        avoidTopics,
        topicId,
        caseMix,
        signal: ac.signal,
        onQuestion: (q) => {
          if (aborted) return;
          clearInterval(keepalive);
          if (!session) {
            session = createSession(deviceId, paper, difficulty);
          }
          addQuestionToSession(deviceId, session.id, q);
          send({ type: 'question', question: q });
        },
        onError: (err) => {
          if (!aborted) {
            send({ type: 'error', message: formatGeminiError(err) });
          }
        },
      });

      if (!aborted) {
        send({ type: 'end' });
      }
    } catch (err) {
      if (!aborted) {
        send({ type: 'error', message: formatGeminiError(err) });
      }
    } finally {
      clearInterval(keepalive);
      if (!res.writableEnded) res.end();
    }
  });

  // Streamed answer evaluation
  app.post('/api/quiz/evaluate', async (req: Request, res: Response) => {
    const deviceId = resolveDeviceId(req.headers['x-device-id']);
    const body = (req.body || {}) as {
      paper?: string;
      questionId?: string;
      question?: QuizQuestion;
      answer?: string;
    };

    if (!body.question || !body.answer?.trim()) {
      res.status(400).json({ error: 'Question and answer are required.' });
      return;
    }

    const send = startNdjson(res);
    let aborted = false;
    res.on('close', () => {
      if (!res.writableFinished) aborted = true;
    });

    try {
      const fullText = await streamAnswerEvaluation({
        paper: body.paper || body.question.paper || 'fr',
        question: body.question,
        answer: body.answer.trim(),
        onDelta: (text) => {
          if (!aborted) send({ type: 'delta', text });
        },
      });

      if (!aborted) {
        const score = parseScoreServer(fullText);
        const qId = body.questionId || body.question.id;
        if (qId) {
          recordAttempt(deviceId, qId, {
            status: 'answered',
            answer: body.answer.trim(),
            feedback: fullText,
            score,
            questionSnapshot: body.question,
          });
        }
        send({ type: 'done', score });
      }
    } catch (err) {
      if (!aborted) {
        send({ type: 'error', message: formatGeminiError(err) });
      }
    } finally {
      if (!res.writableEnded) res.end();
    }
  });

  // Skip question
  app.post('/api/quiz/skip', (req: Request, res: Response) => {
    const deviceId = resolveDeviceId(req.headers['x-device-id']);
    const { questionId } = (req.body || {}) as { questionId?: string };
    if (questionId) {
      recordAttempt(deviceId, questionId, {
        status: 'skipped',
        answer: '',
        feedback: '',
        score: null,
      });
    }
    res.json({ ok: true });
  });

  // Backstory explainer endpoints
  app.post('/api/backstory', async (req: Request, res: Response) => {
    const deviceId = resolveDeviceId(req.headers['x-device-id']);
    const item = (req.body || {}) as NewsItem;
    if (!item.title) {
      res.status(400).json({ error: 'Headline title is required.' });
      return;
    }

    const send = startNdjson(res);
    const ac = new AbortController();
    let aborted = false;
    res.on('close', () => {
      if (!res.writableFinished) {
        aborted = true;
        ac.abort();
      }
    });

    const keepalive = setInterval(() => {
      if (!aborted && !res.writableEnded) {
        send({ type: 'status', message: 'Tracing the earlier chapters…' });
      }
    }, 3000);

    try {
      const cached = findCachedBackstory(item.title);
      if (cached) {
        send({
          type: 'story',
          key: cached.key,
          item: cached.item,
          story: cached.story,
          at: cached.at,
        });
        return;
      }

      send({ type: 'status', message: 'Tracing the earlier chapters of this story…' });
      const story = await generateBackstory(item, {
        signal: ac.signal,
        onPartial: (partialStory) => {
          clearInterval(keepalive);
          if (!aborted) {
            send({ type: 'partial', item, story: partialStory });
          }
        },
      });
      if (!aborted) {
        const rec = saveBackstory(deviceId, item, story);
        send({
          type: 'story',
          key: rec.key,
          item: rec.item,
          story: rec.story,
          at: rec.at,
        });
      }
    } catch (err) {
      if (!aborted) {
        send({ type: 'error', message: formatGeminiError(err) });
      }
    } finally {
      clearInterval(keepalive);
      if (!res.writableEnded) res.end();
    }
  });

  app.post('/api/backstory/solve', async (req: Request, res: Response) => {
    const body = (req.body || {}) as {
      key?: string;
      title?: string;
      oneLine?: string;
      concepts?: string[];
      paper?: string;
      question?: string;
    };

    const question = (body.question || '').trim();
    if (!question) {
      res.status(400).json({ error: 'Quiz question is required.' });
      return;
    }

    const send = startNdjson(res);
    const ac = new AbortController();
    let aborted = false;
    res.on('close', () => {
      if (!res.writableFinished) {
        aborted = true;
        ac.abort();
      }
    });

    try {
      const key = (body.key || '').trim();
      if (key) {
        const cached = getBackstoryByKey(key);
        const existingSolution = cached?.story?.quizAngle?.solution?.trim();
        if (existingSolution) {
          send({ type: 'done', solution: existingSolution });
          return;
        }
      }

      const solution = await solveBackstoryQuestion({
        title: body.title || 'Headline Backstory',
        oneLine: body.oneLine,
        concepts: Array.isArray(body.concepts) ? body.concepts : [],
        paper: body.paper,
        question,
        signal: ac.signal,
        onDelta: (text) => {
          if (!aborted) send({ type: 'delta', text });
        },
      });

      if (!aborted) {
        if (key && solution) {
          saveBackstorySolution(key, solution);
        }
        send({ type: 'done', solution });
      }
    } catch (err) {
      if (!aborted) {
        send({ type: 'error', message: formatGeminiError(err) });
      }
    } finally {
      if (!res.writableEnded) res.end();
    }
  });

  app.get('/api/backstory/recent', (req: Request, res: Response) => {
    const deviceId = resolveDeviceId(req.headers['x-device-id']);
    res.json({ items: getRecentBackstories(deviceId) });
  });

  app.get('/api/backstory/:key', (req: Request, res: Response) => {
    const key = String(req.params.key || '');
    const rec = getBackstoryByKey(key);
    if (!rec) {
      res.status(404).json({ error: 'Backstory not found' });
      return;
    }
    res.json(rec);
  });

  // Doubts desk endpoints
  app.get('/api/doubts', (req: Request, res: Response) => {
    const deviceId = resolveDeviceId(req.headers['x-device-id']);
    res.json({ items: getRecentDoubts(deviceId) });
  });

  app.delete('/api/doubts', (req: Request, res: Response) => {
    const deviceId = resolveDeviceId(req.headers['x-device-id']);
    clearDoubts(deviceId);
    res.json({ ok: true });
  });

  app.delete('/api/doubts/:id', (req: Request, res: Response) => {
    const deviceId = resolveDeviceId(req.headers['x-device-id']);
    deleteDoubt(deviceId, String(req.params.id || ''));
    res.json({ ok: true });
  });

  app.post('/api/doubts/resolve', async (req: Request, res: Response) => {
    const deviceId = resolveDeviceId(req.headers['x-device-id']);
    const body = (req.body || {}) as {
      mode?: DoubtMode;
      paper?: string;
      chapterName?: string;
      newsItem?: NewsItem;
      prompt?: string;
    };

    const mode: DoubtMode = body.mode === 'news' ? 'news' : 'concept';
    const paper = paperById(body.paper)?.id || (mode === 'news' ? 'ibs' : 'fr');
    const promptText = (body.prompt || '').trim();
    if (!promptText || promptText.length < 8) {
      res.status(400).json({ error: 'Describe your doubt or situation in a bit more detail.' });
      return;
    }

    const send = startNdjson(res);
    const ac = new AbortController();
    let aborted = false;
    res.on('close', () => {
      if (!res.writableFinished) {
        aborted = true;
        ac.abort();
      }
    });

    const keepalive = setInterval(() => {
      if (!aborted && !res.writableEnded) {
        send({ type: 'status', message: 'Mapping statutory steps…' });
      }
    }, 3000);

    try {
      const cached = findCachedDoubt({
        mode,
        paper,
        chapterName: body.chapterName,
        newsTitle: body.newsItem?.title,
        prompt: promptText,
      });
      if (cached) {
        const savedForDevice = ensureCachedDoubtForDevice(deviceId, {
          mode,
          paper,
          chapterName: body.chapterName,
          newsTitle: body.newsItem?.title,
          newsSource: body.newsItem?.source,
          prompt: promptText,
          resolution: cached.resolution,
        });
        send({ type: 'resolved', doubt: savedForDevice });
        return;
      }

      send({
        type: 'status',
        message:
          mode === 'news'
            ? 'Analysing news situation & action plan…'
            : 'Breaking down concept & resolution steps…',
      });
      const nowIso = new Date().toISOString();
      const resolution = await resolveDoubt({
        mode,
        paper,
        chapterName: body.chapterName,
        newsItem: body.newsItem,
        prompt: promptText,
        signal: ac.signal,
        onPartial: (partialRes) => {
          clearInterval(keepalive);
          if (!aborted) {
            send({
              type: 'partial',
              doubt: {
                id: 'streaming',
                mode,
                paper,
                chapterName: body.chapterName,
                newsTitle: body.newsItem?.title,
                newsSource: body.newsItem?.source,
                prompt: promptText,
                resolution: partialRes,
                createdAt: nowIso,
              },
            });
          }
        },
      });
      if (!aborted) {
        const rec = saveDoubt(deviceId, {
          mode,
          paper,
          chapterName: body.chapterName,
          newsTitle: body.newsItem?.title,
          newsSource: body.newsItem?.source,
          prompt: promptText,
          resolution,
        });
        send({ type: 'resolved', doubt: rec });
      }
    } catch (err) {
      if (!aborted) {
        send({ type: 'error', message: formatGeminiError(err) });
      }
    } finally {
      clearInterval(keepalive);
      if (!res.writableEnded) res.end();
    }
  });

  // History & Practice endpoints
  app.get('/api/history', (req: Request, res: Response) => {
    const deviceId = resolveDeviceId(req.headers['x-device-id']);
    const paper = typeof req.query.paper === 'string' ? req.query.paper : undefined;
    res.json({ sessions: getHistory(deviceId, paper) });
  });

  app.delete('/api/history', (req: Request, res: Response) => {
    const deviceId = resolveDeviceId(req.headers['x-device-id']);
    clearHistory(deviceId);
    res.json({ ok: true });
  });

  app.get('/api/history/question/:id', (req: Request, res: Response) => {
    const deviceId = resolveDeviceId(req.headers['x-device-id']);
    const data = getQuestionHistory(deviceId, String(req.params.id || ''));
    if (!data) {
      res.status(404).json({ error: 'Question not found' });
      return;
    }
    res.json(data);
  });

  // Saved items endpoints
  app.get('/api/saved', (req: Request, res: Response) => {
    const deviceId = resolveDeviceId(req.headers['x-device-id']);
    res.json({ items: getSavedItemsForDevice(deviceId) });
  });

  app.post('/api/saved/sync', (req: Request, res: Response) => {
    const deviceId = resolveDeviceId(req.headers['x-device-id']);
    const body = (req.body || {}) as { items?: SavedItem[] };
    const items = syncSavedItemsForDevice(deviceId, Array.isArray(body.items) ? body.items : []);
    res.json({ items });
  });

  app.post('/api/saved/toggle', (req: Request, res: Response) => {
    const deviceId = resolveDeviceId(req.headers['x-device-id']);
    const item = req.body as SavedItem;
    if (!item || typeof item.id !== 'string') {
      res.status(400).json({ error: 'Invalid saved item payload.' });
      return;
    }
    res.json(toggleSavedItemForDevice(deviceId, item));
  });

  app.delete('/api/saved', (req: Request, res: Response) => {
    const deviceId = resolveDeviceId(req.headers['x-device-id']);
    res.json({ items: clearSavedItemsForDevice(deviceId) });
  });

  app.delete('/api/saved/:id', (req: Request, res: Response) => {
    const deviceId = resolveDeviceId(req.headers['x-device-id']);
    res.json({ items: removeSavedItemForDevice(deviceId, String(req.params.id || '')) });
  });

  // Dashboard analytics
  app.get('/api/stats', (req: Request, res: Response) => {
    const deviceId = resolveDeviceId(req.headers['x-device-id']);
    res.json(getStats(deviceId));
  });

  return app;
}
