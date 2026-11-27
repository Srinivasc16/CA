import crypto from 'node:crypto';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
import { diffLabel, normalizeDifficulty, paperById } from '../src/data/papers.ts';
import { getTopicsForPaperAndDifficulty } from '../src/data/quizTopics.ts';
import { STORYLINES } from '../src/data/storylines.ts';
import type {
  BackstoryContent,
  DailyInsight,
  DifficultyId,
  DoubtMode,
  DoubtResolution,
  NewsItem,
  QuizCaseMix,
  QuizQuestion,
  QuizTopicSpec,
} from '../src/types.ts';

const OPENROUTER_API_URL = 'https://openrouter.ai/api/v1/chat/completions';
const OPENROUTER_MODELS_URL = 'https://openrouter.ai/api/v1/models';

interface OpenRouterModelSpec {
  id: string;
  label: string;
  supportsJsonObject: boolean;
}

// Ranked best-overall (quality + speed + JSON reliability) among live zero-cost OpenRouter models:
// 1. nvidia/nemotron-3.5-super-vl:free     — 120B/12B-active Hybrid Mamba-Transformer MoE, 1M ctx, native structured JSON
// 2. baidu/ernie-5.5-flash-preview:free    — 280B/14B-active Flash MoE (200+ tok/s), 1M ctx, native JSON + reasoning_effort
// 3. google/gemma-4-26b-a4b-it:free        — 25.2B/3.8B-active MoE (82.6% MMLU Pro), 262K ctx, native JSON
// 4. nvidia/nemotron-3.5-lightning:free    — 30B/3B-active NVFP4 ultra-fast MoE, 1M ctx
// 5. google/gemma-4-31b-it:free            — 30.7B dense all-rounder, 262K ctx, native JSON
// 6. nvidia/nemotron-3-ultra-550b-a55b:free — 550B/55B-active frontier MoE, 1M ctx
// 7. openrouter/free                       — Dynamic OpenRouter Free Models Router fallback
const OPENROUTER_DEFAULT_MODEL = 'nvidia/nemotron-3.5-super-vl:free';

const OPENROUTER_FAST_FREE_MODELS: OpenRouterModelSpec[] = [
  {
    id: 'nvidia/nemotron-3.5-super-vl:free',
    label: 'Nemotron 3.5 Super VL (free)',
    supportsJsonObject: true,
  },
  {
    id: 'baidu/ernie-5.5-flash-preview:free',
    label: 'ERNIE 5.5 Flash (free)',
    supportsJsonObject: true,
  },
  {
    id: 'google/gemma-4-26b-a4b-it:free',
    label: 'Gemma 4 26B A4B (free)',
    supportsJsonObject: true,
  },
  {
    id: 'nvidia/nemotron-3.5-lightning:free',
    label: 'Nemotron 3.5 Lightning (free)',
    supportsJsonObject: false,
  },
  {
    id: 'google/gemma-4-31b-it:free',
    label: 'Gemma 4 31B (free)',
    supportsJsonObject: true,
  },
  {
    id: 'nvidia/nemotron-3-ultra-550b-a55b:free',
    label: 'Nemotron 3 Ultra 550B (free)',
    supportsJsonObject: false,
  },
  {
    id: 'openrouter/free',
    label: 'OpenRouter Free Router',
    supportsJsonObject: true,
  },
];

const GEMINI_PRIMARY_MODEL = 'gemini-4-hydrogen';
const GEMINI_FAST_MODEL = 'gemini-3.1-flash-lite';

// In-memory health tracking & live catalog cache so rotated/rate-limited free endpoints are skipped in 0ms
const modelCooldownUntil = new Map<string, number>();
const reasoningUnsupportedModels = new Set<string>();
const jsonFormatUnsupportedModels = new Set<string>();

let liveFreeCatalog: OpenRouterModelSpec[] | null = null;
let liveCatalogFetchedAt = 0;
let liveCatalogRefreshPromise: Promise<void> | null = null;
const LIVE_CATALOG_TTL_MS = 30 * 60 * 1000;

function triggerLiveCatalogRefresh(): void {
  const now = Date.now();
  if (liveCatalogRefreshPromise || now - liveCatalogFetchedAt < LIVE_CATALOG_TTL_MS) {
    return;
  }
  liveCatalogRefreshPromise = (async () => {
    try {
      const res = await fetch(OPENROUTER_MODELS_URL, {
        signal: AbortSignal.timeout(4500),
        headers: { Accept: 'application/json' },
      });
      if (!res.ok) return;
      const json = (await res.json()) as {
        data?: Array<{
          id?: string;
          name?: string;
          supported_parameters?: string[];
          architecture?: { output_modalities?: string[] };
        }>;
      };
      const items = Array.isArray(json.data) ? json.data : [];
      const liveMap = new Map<string, OpenRouterModelSpec>();

      for (const m of items) {
        if (!m.id) continue;
        if (m.id !== 'openrouter/free' && !m.id.endsWith(':free')) continue;
        const outputs = m.architecture?.output_modalities || ['text'];
        if (!outputs.includes('text')) continue;
        const params = m.supported_parameters || [];
        liveMap.set(m.id, {
          id: m.id,
          label: m.name || m.id,
          supportsJsonObject:
            params.includes('response_format') || params.includes('structured_outputs'),
        });
      }

      if (liveMap.size === 0) return;

      // Preserve our benchmark-ranked order for models that are still live, then append any newly discovered free models before openrouter/free
      const ordered: OpenRouterModelSpec[] = [];
      const seen = new Set<string>();
      for (const preferred of OPENROUTER_FAST_FREE_MODELS) {
        if (preferred.id === 'openrouter/free') continue;
        const liveSpec = liveMap.get(preferred.id);
        if (liveSpec) {
          ordered.push(liveSpec);
          seen.add(preferred.id);
        }
      }
      for (const [id, spec] of liveMap.entries()) {
        if (id === 'openrouter/free' || seen.has(id)) continue;
        // Skip tiny <3B or narrow coding-only models unless needed as late fallback
        ordered.push(spec);
        seen.add(id);
      }
      const routerSpec = liveMap.get('openrouter/free') || {
        id: 'openrouter/free',
        label: 'OpenRouter Free Router',
        supportsJsonObject: true,
      };
      ordered.push(routerSpec);

      liveFreeCatalog = ordered;
      liveCatalogFetchedAt = Date.now();
    } catch {
      // Keep existing static/cached catalog on transient network failures
    } finally {
      liveCatalogRefreshPromise = null;
    }
  })();
}

function getOpenRouterApiKey(): string | null {
  const key = (process.env.OPENROUTER_API_KEY || '').trim();
  if (!key || key === 'MY_OPENROUTER_API_KEY') return null;
  return key;
}

function getGeminiApiKey(): string | null {
  const key = (process.env.GEMINI_API_KEY || '').trim();
  if (!key || key === 'MY_GEMINI_API_KEY') return null;
  return key;
}

function getGeminiClient(): GoogleGenAI {
  const apiKey = getGeminiApiKey();
  if (!apiKey) {
    throw new Error(
      'OPENROUTER_API_KEY is not configured. Add your free OpenRouter API key in Settings > Secrets.',
    );
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function getOrderedOpenRouterModels(): OpenRouterModelSpec[] {
  triggerLiveCatalogRefresh();
  const catalog = liveFreeCatalog && liveFreeCatalog.length > 0 ? liveFreeCatalog : OPENROUTER_FAST_FREE_MODELS;
  const custom = (process.env.OPENROUTER_MODEL || '').trim() || OPENROUTER_DEFAULT_MODEL;
  const matchedCustom = catalog.find((m) => m.id === custom);
  const customSpec: OpenRouterModelSpec = matchedCustom || {
    id: custom,
    label: custom,
    supportsJsonObject: false,
  };

  const base: OpenRouterModelSpec[] = [
    customSpec,
    ...catalog.filter((m) => m.id !== customSpec.id),
  ];

  const now = Date.now();
  const ready: OpenRouterModelSpec[] = [];
  const cooling: Array<{ spec: OpenRouterModelSpec; until: number }> = [];

  for (const spec of base) {
    const until = modelCooldownUntil.get(spec.id) || 0;
    if (until > now) {
      cooling.push({ spec, until });
    } else {
      ready.push(spec);
    }
  }

  cooling.sort((a, b) => a.until - b.until);
  return [...ready, ...cooling.map((c) => c.spec)];
}

function markModelCooldown(modelId: string, statusCode: number): void {
  const durationMs =
    statusCode === 404 ? 5 * 60 * 1000 : statusCode === 429 ? 45 * 1000 : 25 * 1000;
  modelCooldownUntil.set(modelId, Date.now() + durationMs);
}

class OpenRouterHttpError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.name = 'OpenRouterHttpError';
    this.status = status;
  }
}

function stripThinkingTags(text: string): string {
  return text.replace(/<think>[\s\S]*?<\/think>/gi, '').replace(/<think>[\s\S]*$/gi, '');
}

function buildAbortSignal(callerSignal: AbortSignal | undefined, timeoutMs: number): AbortSignal {
  const timeoutSig = AbortSignal.timeout(timeoutMs);
  if (!callerSignal) return timeoutSig;
  if (typeof AbortSignal.any === 'function') {
    return AbortSignal.any([callerSignal, timeoutSig]);
  }
  return callerSignal;
}

async function callOpenRouterStreamOnce(params: {
  apiKey: string;
  spec: OpenRouterModelSpec;
  systemInstruction: string;
  prompt: string;
  maxTokens: number;
  temperature?: number;
  expectJsonObject?: boolean;
  signal?: AbortSignal;
  onText?: (delta: string, fullText: string) => void;
}): Promise<string> {
  const sendRequest = async (opts: { includeReasoning: boolean; includeJsonFormat: boolean }) => {
    const body: Record<string, unknown> = {
      model: params.spec.id,
      messages: [
        { role: 'system', content: params.systemInstruction },
        { role: 'user', content: params.prompt },
      ],
      stream: true,
      temperature: params.temperature ?? 0.4,
      max_tokens: params.maxTokens,
      provider: {
        sort: 'latency',
        allow_fallbacks: true,
      },
    };

    if (opts.includeReasoning) {
      body.reasoning = { effort: 'none', exclude: true };
    }
    if (opts.includeJsonFormat) {
      body.response_format = { type: 'json_object' };
    }

    const referer =
      process.env.APP_URL && process.env.APP_URL !== 'MY_APP_URL'
        ? process.env.APP_URL
        : 'http://localhost:3000';

    return fetch(OPENROUTER_API_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${params.apiKey}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': referer,
        'X-Title': 'Concept x Application',
      },
      body: JSON.stringify(body),
      signal: buildAbortSignal(params.signal, 32_000),
    });
  };

  let includeReasoning = !reasoningUnsupportedModels.has(params.spec.id);
  let includeJsonFormat = Boolean(
    params.expectJsonObject &&
      params.spec.supportsJsonObject &&
      !jsonFormatUnsupportedModels.has(params.spec.id),
  );

  let res = await sendRequest({ includeReasoning, includeJsonFormat });

  // Adaptively strip optional params if a specific free host rejects them with 400
  if (res.status === 400 && (includeReasoning || includeJsonFormat)) {
    const errBody = await res.text().catch(() => '');
    let retried = false;
    if (includeReasoning && /reasoning|effort/i.test(errBody)) {
      reasoningUnsupportedModels.add(params.spec.id);
      includeReasoning = false;
      retried = true;
    }
    if (includeJsonFormat && /response_format|json_object|structured/i.test(errBody)) {
      jsonFormatUnsupportedModels.add(params.spec.id);
      includeJsonFormat = false;
      retried = true;
    }
    if (retried) {
      res = await sendRequest({ includeReasoning, includeJsonFormat });
    } else {
      throw new OpenRouterHttpError(400, errBody.slice(0, 400) || 'Bad request');
    }
  }

  if (!res.ok) {
    const errText = await res.text().catch(() => res.statusText);
    throw new OpenRouterHttpError(res.status, `OpenRouter ${res.status}: ${errText.slice(0, 400)}`);
  }

  if (!res.body) {
    throw new Error(`OpenRouter returned an empty response body for ${params.spec.id}`);
  }

  const reader = res.body.getReader();
  const decoder = new TextDecoder('utf-8');
  let buffer = '';
  let fullText = '';

  try {
    while (true) {
      if (params.signal?.aborted) break;
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });

      let newlineIdx = buffer.indexOf('\n');
      while (newlineIdx !== -1) {
        const line = buffer.slice(0, newlineIdx).trim();
        buffer = buffer.slice(newlineIdx + 1);
        newlineIdx = buffer.indexOf('\n');

        if (!line || line.startsWith(':')) continue;
        if (!line.startsWith('data:')) continue;
        const payload = line.slice(5).trim();
        if (!payload || payload === '[DONE]') continue;

        let parsed: {
          error?: { message?: string; code?: number };
          choices?: Array<{ delta?: { content?: string | null }; message?: { content?: string | null } }>;
        };
        try {
          parsed = JSON.parse(payload);
        } catch {
          continue;
        }

        if (parsed.error) {
          const code = Number(parsed.error.code) || 502;
          throw new OpenRouterHttpError(
            code,
            parsed.error.message || `OpenRouter stream error (${code})`,
          );
        }

        const delta = parsed.choices?.[0]?.delta?.content ?? parsed.choices?.[0]?.message?.content ?? '';
        if (delta) {
          fullText += delta;
          params.onText?.(delta, fullText);
        }
      }
    }
  } finally {
    reader.releaseLock();
  }

  const cleaned = stripThinkingTags(fullText).trim();
  if (!cleaned && !params.signal?.aborted) {
    throw new Error(`Empty response returned from ${params.spec.id}`);
  }
  return cleaned;
}

async function runOpenRouterCascade(params: {
  systemInstruction: string;
  prompt: string;
  maxTokens: number;
  temperature?: number;
  expectJsonObject?: boolean;
  signal?: AbortSignal;
  onText?: (delta: string, fullText: string) => void;
}): Promise<string> {
  const apiKey = getOpenRouterApiKey();
  if (!apiKey) {
    throw new Error(
      'OPENROUTER_API_KEY is not configured. Add your free OpenRouter API key in Settings > Secrets.',
    );
  }

  const models = getOrderedOpenRouterModels();
  let lastErr: unknown = null;

  for (const spec of models) {
    if (params.signal?.aborted) break;
    let emittedChars = 0;
    try {
      const result = await callOpenRouterStreamOnce({
        apiKey,
        spec,
        systemInstruction: params.systemInstruction,
        prompt: params.prompt,
        maxTokens: params.maxTokens,
        temperature: params.temperature,
        expectJsonObject: params.expectJsonObject,
        signal: params.signal,
        onText: (delta, fullText) => {
          emittedChars += delta.length;
          params.onText?.(delta, fullText);
        },
      });
      modelCooldownUntil.delete(spec.id);
      return result;
    } catch (err) {
      lastErr = err;
      const status = err instanceof OpenRouterHttpError ? err.status : 0;
      const msg = err instanceof Error ? err.message : String(err);
      console.error(`[openrouter] ${spec.id} failed:`, msg.slice(0, 350));

      // Hard auth error: no point trying other models with an invalid key
      if (status === 401 || status === 403) {
        throw err;
      }

      if (status === 429 || status === 404 || status >= 500 || /timeout|aborted/i.test(msg)) {
        markModelCooldown(spec.id, status || 503);
      }

      if (params.signal?.aborted || emittedChars > 0) {
        throw err;
      }
    }
  }

  throw lastErr || new Error('All OpenRouter free models are momentarily unavailable.');
}

function isQuotaError(err: unknown): boolean {
  const msg = err instanceof Error ? err.message : String(err);
  return /RESOURCE_EXHAUSTED|quota|429/i.test(msg);
}

function isFatalAuthOrClientError(err: unknown): boolean {
  const msg = err instanceof Error ? err.message : String(err);
  return /API_KEY_INVALID|PERMISSION_DENIED|NOT_FOUND|RESOURCE_EXHAUSTED|403|401|400|404|429/i.test(
    msg,
  );
}

async function withRetry<T>(fn: () => Promise<T>, maxRetries = 1): Promise<T> {
  let lastErr: unknown;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await fn();
    } catch (err) {
      lastErr = err;
      if (isFatalAuthOrClientError(err)) {
        throw err;
      }
      if (attempt < maxRetries) {
        await new Promise((r) => setTimeout(r, 400 * (attempt + 1)));
      }
    }
  }
  throw lastErr;
}

async function withGeminiFallback<T>(
  runner: (model: string, isPrimary: boolean) => Promise<T>,
  preferFast = true,
): Promise<T> {
  const firstModel = preferFast ? GEMINI_FAST_MODEL : GEMINI_PRIMARY_MODEL;
  const secondModel = preferFast ? GEMINI_PRIMARY_MODEL : GEMINI_FAST_MODEL;
  try {
    return await withRetry(() => runner(firstModel, firstModel === GEMINI_PRIMARY_MODEL));
  } catch (err) {
    try {
      return await withRetry(() => runner(secondModel, secondModel === GEMINI_PRIMARY_MODEL), 0);
    } catch (fallbackErr) {
      if (isQuotaError(fallbackErr)) {
        throw new Error(
          'OPENROUTER_API_KEY is not configured and the fallback Gemini free quota is exhausted. Add your free OPENROUTER_API_KEY in Settings > Secrets for instant free-model speed.',
        );
      }
      throw fallbackErr;
    }
  }
}

async function consumeGeminiStreamFallback(
  buildStream: (model: string, isPrimary: boolean) => Promise<AsyncIterable<{ text?: string }>>,
  options: {
    signal?: AbortSignal;
    onText: (delta: string, fullText: string) => void;
  },
): Promise<string> {
  const models = [GEMINI_FAST_MODEL, GEMINI_PRIMARY_MODEL];
  let lastErr: unknown;

  for (let i = 0; i < models.length; i++) {
    const model = models[i];
    const isPrimary = model === GEMINI_PRIMARY_MODEL;
    let fullText = '';
    try {
      const stream = await withRetry(() => buildStream(model, isPrimary), i === 0 ? 1 : 0);
      for await (const chunk of stream) {
        if (options.signal?.aborted) break;
        const delta = chunk.text || '';
        if (!delta) continue;
        fullText += delta;
        options.onText(delta, fullText);
      }
      if (!fullText && !options.signal?.aborted) {
        throw new Error(`Empty stream returned from ${model}`);
      }
      return fullText;
    } catch (err) {
      lastErr = err;
      if (options.signal?.aborted || fullText.length > 0) {
        throw err;
      }
    }
  }

  if (isQuotaError(lastErr)) {
    throw new Error(
      'OPENROUTER_API_KEY is not configured and the fallback Gemini free quota is exhausted. Add your free OPENROUTER_API_KEY in Settings > Secrets for instant free-model speed.',
    );
  }
  throw lastErr;
}

export async function runModelDiagnostics(): Promise<Record<string, unknown>> {
  const openRouterKey = getOpenRouterApiKey();
  if (openRouterKey) {
    const out: Record<string, unknown> = { provider: 'openrouter' };
    for (const spec of getOrderedOpenRouterModels()) {
      const t0 = Date.now();
      try {
        const text = await callOpenRouterStreamOnce({
          apiKey: openRouterKey,
          spec,
          systemInstruction: 'Reply concisely.',
          prompt: 'Say OK',
          maxTokens: 16,
          temperature: 0,
        });
        out[spec.id] = { ok: true, latencyMs: Date.now() - t0, text: text.slice(0, 40) };
      } catch (e) {
        out[spec.id] = {
          ok: false,
          latencyMs: Date.now() - t0,
          err: e instanceof Error ? e.message.slice(0, 140) : 'Request failed',
        };
      }
    }
    return out;
  }

  const geminiKey = getGeminiApiKey();
  if (!geminiKey) {
    return {
      provider: 'none',
      error: 'OPENROUTER_API_KEY is not configured in Settings > Secrets.',
    };
  }

  const ai = getGeminiClient();
  const out: Record<string, unknown> = { provider: 'gemini-fallback' };
  for (const [label, model] of [
    ['flash_lite', GEMINI_FAST_MODEL],
    ['hydrogen', GEMINI_PRIMARY_MODEL],
  ] as const) {
    const t0 = Date.now();
    try {
      const r = await ai.models.generateContent({ model, contents: 'Say OK' });
      out[label] = { ok: true, latencyMs: Date.now() - t0, text: (r.text || '').slice(0, 40) };
    } catch (e) {
      out[label] = {
        ok: false,
        latencyMs: Date.now() - t0,
        err: e instanceof Error ? e.message.slice(0, 140) : 'Request failed',
      };
    }
  }
  return out;
}

export function formatGeminiError(err: unknown): string {
  const raw = err instanceof Error ? err.message : String(err);
  console.error('[ai:formatError]', raw.slice(0, 500));
  if (raw.includes('OPENROUTER_API_KEY is not configured')) return raw;
  if (raw.includes('GEMINI_API_KEY is not configured')) {
    return 'OPENROUTER_API_KEY is not configured. Add your free OpenRouter API key in Settings > Secrets.';
  }
  if (/OpenRouter 401|OpenRouter 403|No auth credentials|Invalid.*key/i.test(raw)) {
    return 'OpenRouter API key was rejected. Please verify OPENROUTER_API_KEY in Settings > Secrets.';
  }
  if (/API_KEY_INVALID|PERMISSION_DENIED|403|401/.test(raw)) {
    return 'API key was rejected. Please verify OPENROUTER_API_KEY in Settings > Secrets.';
  }
  if (/OpenRouter 429|rate.?limit/i.test(raw)) {
    return 'OpenRouter free models are momentarily busy. Please tap retry in a few seconds.';
  }
  if (/503|502|504|UNAVAILABLE|high demand|timeout|aborted/i.test(raw)) {
    return 'The AI service is momentarily busy. Please tap retry in a few seconds.';
  }
  if (/RESOURCE_EXHAUSTED|quota|429/i.test(raw)) {
    return 'Free-tier quota reached. Add OPENROUTER_API_KEY in Settings > Secrets to use fast OpenRouter free models.';
  }
  if (/NOT_FOUND|404/.test(raw)) {
    return 'Requested AI model is temporarily unavailable. Please try again in a moment.';
  }
  return 'Could not reach the AI examiner service right now. Please try again in a moment.';
}

function parseJsonResponse<T>(rawText: string | undefined, fallback: T): T {
  const trimmed = stripThinkingTags(rawText || '').trim();
  if (!trimmed) return fallback;
  const cleaned = trimmed
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();
  try {
    return JSON.parse(cleaned) as T;
  } catch {
    // Extract the outermost JSON object or array if the model added prose before/after
    const objStart = cleaned.indexOf('{');
    const arrStart = cleaned.indexOf('[');
    const useArray = arrStart !== -1 && (objStart === -1 || arrStart < objStart);
    const start = useArray ? arrStart : objStart;
    const end = useArray ? cleaned.lastIndexOf(']') : cleaned.lastIndexOf('}');
    if (start !== -1 && end > start) {
      try {
        return JSON.parse(cleaned.slice(start, end + 1)) as T;
      } catch {
        // fall through to partial repair
      }
    }
    return tryParsePartialJson<T>(cleaned) ?? fallback;
  }
}

function closeOpenBrackets(fragment: string): string {
  const stack: Array<'{' | '['> = [];
  let inString = false;
  let escaped = false;
  for (let i = 0; i < fragment.length; i++) {
    const ch = fragment[i];
    if (inString) {
      if (escaped) {
        escaped = false;
      } else if (ch === '\\') {
        escaped = true;
      } else if (ch === '"') {
        inString = false;
      }
      continue;
    }
    if (ch === '"') inString = true;
    else if (ch === '{' || ch === '[') stack.push(ch);
    else if (ch === '}' && stack[stack.length - 1] === '{') stack.pop();
    else if (ch === ']' && stack[stack.length - 1] === '[') stack.pop();
  }
  let closing = '';
  for (let i = stack.length - 1; i >= 0; i--) {
    closing += stack[i] === '{' ? '}' : ']';
  }
  return fragment + closing;
}

export function tryParsePartialJson<T>(rawText: string): T | null {
  const stripped = stripThinkingTags(rawText)
    .trim()
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '');
  const objIdx = stripped.indexOf('{');
  const arrIdx = stripped.indexOf('[');
  const startIdx =
    objIdx === -1 ? arrIdx : arrIdx === -1 ? objIdx : Math.min(objIdx, arrIdx);
  if (startIdx === -1) return null;

  const text = stripped.slice(startIdx);
  let inString = false;
  let escaped = false;
  const commaIndices: number[] = [];

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inString) {
      if (escaped) {
        escaped = false;
      } else if (ch === '\\') {
        escaped = true;
      } else if (ch === '"') {
        inString = false;
      }
      continue;
    }
    if (ch === '"') inString = true;
    else if (ch === ',') commaIndices.push(i);
  }

  // Attempt 1: repair right at the streaming cursor
  let candidate = text;
  if (inString) {
    if (escaped) candidate = candidate.slice(0, -1);
    candidate += '"';
  } else {
    candidate = candidate.replace(/,\s*$/, '');
    if (/:\s*$/.test(candidate)) {
      candidate += 'null';
    }
  }
  try {
    return JSON.parse(closeOpenBrackets(candidate)) as T;
  } catch {
    // Attempt 2: peel back to the most recent completed key-value / array element boundary
    for (let k = commaIndices.length - 1; k >= Math.max(0, commaIndices.length - 4); k--) {
      const cut = text.slice(0, commaIndices[k]);
      try {
        return JSON.parse(closeOpenBrackets(cut)) as T;
      } catch {
        // try earlier comma
      }
    }
    return null;
  }
}

const DIFFICULTY_DIRECTIVES: Record<DifficultyId, string> = {
  beginner:
    'BEGINNER COMPLEXITY RULES: Focus on foundational ICAI CA Final core definitions, primary Ind AS / SA / statutory sections, and single-adjustment calculations. Keep scenario figures clean and avoid multi-standard traps or convoluted appellate exceptions.',
  intermediate:
    'INTERMEDIATE COMPLEXITY RULES: Match standard ICAI CA Final exam-paper rigour. Combine 2-3 interacting adjustments, statutory provisos/thresholds, and practical case application anchored to live headlines or landmark rulings.',
  advanced:
    'ADVANCED COMPLEXITY RULES: Test top-ranker, audit-partner, and boardroom judgment. Require multi-standard integration, subtle Supreme Court / SEBI / RBI / IBC conflicts, anti-avoidance (GAAR/SA 240/s.74) scrutiny, and numerical sensitivity.',
};

const EXPANDED_QUESTION_ARCHETYPES = [
  'Concept & Quantitative Computation',
  'Journal Entries & Balance-Sheet Measurement',
  'Statutory Interpretation & Court Ruling Application',
  'Audit Risk, Red-Flag Forensics & SA Procedure',
  'Tax/GST Structuring & Anti-Avoidance Defence',
  'Deal Valuation, Swap Ratio & Sensitivity',
  'CFO / Audit Committee Boardroom Advisory',
];

interface QuizSlotSpec {
  index: number;
  caseType: 'live' | 'past';
  topicSpec?: QuizTopicSpec;
  archetype: string;
  context: string;
  fallbackTitle: string;
  fallbackSource: string;
}

async function generateQuizChunk(params: {
  paper: string;
  paperLabel: string;
  paperName: string;
  difficulty: DifficultyId;
  difficultyLabel: string;
  slots: QuizSlotSpec[];
  avoidText: string;
  signal?: AbortSignal;
}): Promise<QuizQuestion[]> {
  const systemInstruction =
    'You are a brisk, high-precision CA Final viva examiner. Return concise, non-repetitive scenarios with exact citations as valid JSON only.';

  const prompt = `Create exactly ${params.slots.length} distinct two-part ICAI CA Final / finance viva question${params.slots.length === 1 ? '' : 's'} for ${params.paperLabel}, strictly calibrated to ${params.difficultyLabel} (${params.difficulty}).

${DIFFICULTY_DIRECTIVES[params.difficulty]}
${params.avoidText}

Matching slot${params.slots.length === 1 ? '' : 's'}:
${params.slots.map((s) => s.context).join('\n')}

Rules for EACH question:
1. Enforce the slot's Target Topic, Chapter focus, and Style.
2. Anchor the scenario to the slot's case facts; add crisp figures labelled "Assume, for illustration only:" when computation is needed.
3. STATUTORY LAW (2026): For Direct Tax & IBS tax scenarios, apply the **Income-tax Act, 2025 (w.e.f. 1 April 2026 / Tax Year 2026–27)** (s.3 Tax Year, s.2(35) demerger, s.70, s.77, s.37, s.200/202, s.206 14% MAT & 25% credit cap, s.393 TDS, s.159, ss.161–177, ss.178–184 GAAR, s.281, s.439). For GST apply s.74A, mandatory ISD, Rule 28(2); for Ind AS/Audit apply Ind AS 1/7/12/21 & Rule 11(g)/BRSR.
4. Keep each scenario tight (65–100 words) with exact ₹/US$ numbers.
5. Set difficulty strictly to "${params.difficulty}" and do not reveal answers.

Return ONLY raw valid JSON (no markdown fences, no commentary) matching this exact object shape:
{"questions":[{"difficulty":"${params.difficulty}","topic":"string","questionStyle":"string","chapterRef":"string","caseType":"live|past","caseTitle":"string","caseSource":"string","scenario":"string","conceptual":"(a) ...","practical":"(b) ..."}]}`;

  let rawText: string;

  if (getOpenRouterApiKey()) {
    rawText = await runOpenRouterCascade({
      systemInstruction,
      prompt,
      maxTokens: params.slots.length === 1 ? 850 : Math.min(2800, params.slots.length * 680),
      temperature: 0.45,
      expectJsonObject: true,
      signal: params.signal,
    });
  } else {
    const ai = getGeminiClient();
    const response = await withGeminiFallback(
      (model, isPrimary) =>
        ai.models.generateContent({
          model,
          contents: prompt,
          config: {
            systemInstruction,
            ...(isPrimary ? { thinkingConfig: { thinkingLevel: ThinkingLevel.LOW } } : {}),
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  difficulty: { type: Type.STRING },
                  topic: { type: Type.STRING },
                  questionStyle: { type: Type.STRING },
                  chapterRef: { type: Type.STRING },
                  caseType: { type: Type.STRING },
                  caseTitle: { type: Type.STRING },
                  caseSource: { type: Type.STRING },
                  scenario: { type: Type.STRING },
                  conceptual: { type: Type.STRING },
                  practical: { type: Type.STRING },
                },
                required: [
                  'difficulty',
                  'topic',
                  'questionStyle',
                  'chapterRef',
                  'caseType',
                  'caseTitle',
                  'caseSource',
                  'scenario',
                  'conceptual',
                  'practical',
                ],
              },
            },
          },
        }),
      true,
    );
    rawText = response.text || '';
  }

  const rawParsed = parseJsonResponse<unknown>(rawText, []);
  const extractedArray = Array.isArray(rawParsed)
    ? rawParsed
    : rawParsed && typeof rawParsed === 'object' && Array.isArray((rawParsed as { questions?: unknown }).questions)
      ? (rawParsed as { questions: unknown[] }).questions
      : [];
  const rawList = extractedArray as Array<Partial<Omit<QuizQuestion, 'id' | 'paper'>>>;

  const filtered = rawList.filter((item) => {
    if (!item || !item.scenario?.trim() || !item.conceptual?.trim() || !item.practical?.trim()) {
      return false;
    }
    if (item.difficulty && normalizeDifficulty(item.difficulty) !== params.difficulty) {
      return false;
    }
    return true;
  });

  const usable = filtered.length > 0 ? filtered : rawList.filter((item) => Boolean(item?.scenario?.trim()));

  return usable.slice(0, params.slots.length).map((parsed, idx) => {
    const slot = params.slots[idx];
    const ct: 'live' | 'past' =
      parsed.caseType === 'past' || slot?.caseType === 'past' ? 'past' : 'live';
    return {
      id: crypto.randomUUID(),
      paper: params.paper,
      paperName: params.paperName,
      difficulty: params.difficulty,
      questionStyle: parsed.questionStyle || slot?.archetype || 'Applied Case',
      chapterRef: parsed.chapterRef || slot?.topicSpec?.chapterRef,
      topic: parsed.topic || slot?.topicSpec?.topic || 'Applied Case Analysis',
      caseType: ct,
      caseTitle: parsed.caseTitle || slot?.fallbackTitle || 'Case Study',
      caseSource: parsed.caseSource || slot?.fallbackSource || 'Case Brief',
      scenario: parsed.scenario || '',
      conceptual: parsed.conceptual || '(a) Explain the governing conceptual framework.',
      practical: parsed.practical || '(b) Apply the framework to the case facts above.',
    };
  });
}

export async function streamQuizBatch(params: {
  paper: string;
  difficulty: DifficultyId;
  count: number;
  headlines: NewsItem[];
  avoidTopics: string[];
  topicId?: string;
  caseMix?: QuizCaseMix;
  signal?: AbortSignal;
  onQuestion?: (question: QuizQuestion) => void;
  onError?: (err: unknown) => void;
}): Promise<QuizQuestion[]> {
  const difficulty = normalizeDifficulty(params.difficulty);
  const paperInfo = paperById(params.paper);
  const paperName = paperInfo?.name || params.paper.toUpperCase();
  const paperLabel = paperInfo
    ? `${paperInfo.short} — ${paperInfo.name} (${paperInfo.description})`
    : params.paper;
  const difficultyLabel = diffLabel(difficulty);

  const difficultyTopics = getTopicsForPaperAndDifficulty(params.paper, difficulty);
  const chosenSingleTopic = params.topicId
    ? difficultyTopics.find((t) => t.id === params.topicId)
    : undefined;

  const avoidNorm = new Set(params.avoidTopics.map((t) => t.toLowerCase()));
  const freshTopics = difficultyTopics.filter(
    (t) => !avoidNorm.has(t.topic.toLowerCase()),
  );
  const topicPool: QuizTopicSpec[] = chosenSingleTopic
    ? [chosenSingleTopic]
    : (freshTopics.length >= Math.min(3, params.count) ? freshTopics : difficultyTopics).sort(
        () => Math.random() - 0.5,
      );

  const paperStorylines = STORYLINES.filter((s) => s.paper === params.paper).sort(
    () => Math.random() - 0.5,
  );
  const otherStorylines = STORYLINES.filter((s) => s.paper !== params.paper).sort(
    () => Math.random() - 0.5,
  );
  const orderedPast = [...paperStorylines, ...otherStorylines];

  const caseMix: QuizCaseMix = params.caseMix || 'mixed';
  const slotSpecs: QuizSlotSpec[] = [];

  for (let i = 0; i < params.count; i++) {
    const caseType: 'live' | 'past' =
      caseMix === 'past'
        ? 'past'
        : caseMix === 'live'
          ? params.headlines.length > 0
            ? 'live'
            : 'past'
          : i % 3 === 2 || params.headlines.length === 0
            ? 'past'
            : 'live';

    const topicSpec = topicPool.length ? topicPool[i % topicPool.length] : undefined;
    const archetype =
      topicSpec?.questionStyle ||
      EXPANDED_QUESTION_ARCHETYPES[i % EXPANDED_QUESTION_ARCHETYPES.length];
    const headline = params.headlines[i % Math.max(1, params.headlines.length)];
    const pastCase = orderedPast[i % orderedPast.length];
    const topicDirective = topicSpec
      ? `Target Topic="${topicSpec.topic}" | Chapter="${topicSpec.chapterRef}" | Complexity="${topicSpec.complexityScope}" | Style="${archetype}"`
      : `Style="${archetype}"`;

    if (caseType === 'live' && headline) {
      slotSpecs.push({
        index: i + 1,
        caseType: 'live',
        topicSpec,
        archetype,
        context: `Slot ${i + 1} [LIVE NEWS | ${difficultyLabel.toUpperCase()}]: ${topicDirective} | Headline="${headline.title}" | Source="${headline.source}" | Category="${headline.category}" | Summary="${headline.summary || 'Use headline context.'}"`,
        fallbackTitle: headline.title,
        fallbackSource: headline.source,
      });
    } else {
      slotSpecs.push({
        index: i + 1,
        caseType: 'past',
        topicSpec,
        archetype,
        context: `Slot ${i + 1} [PAST LANDMARK CASE | ${difficultyLabel.toUpperCase()}]: ${topicDirective} | Title="${pastCase.title} (${pastCase.span})" | Summary="${pastCase.oneLine}" | Concepts="${pastCase.concepts.join(', ')}"`,
        fallbackTitle: pastCase.title,
        fallbackSource: `${pastCase.kind} · ${pastCase.span}`,
      });
    }
  }

  const avoidText = params.avoidTopics.length
    ? `Avoid repeating recently practised topics: ${params.avoidTopics.slice(0, 10).join('; ')}.`
    : '';

  // Q1 solo first for rapid Time-to-First-Question, then remaining slots in bounded sequential chunks (up to 4)
  // to avoid hammering rate limits with 3-6 simultaneous API calls.
  const slotGroups: QuizSlotSpec[][] = [];
  if (slotSpecs.length > 0) {
    slotGroups.push([slotSpecs[0]]);
    for (let i = 1; i < slotSpecs.length; i += 4) {
      slotGroups.push(slotSpecs.slice(i, i + 4));
    }
  }

  const collected: QuizQuestion[] = [];
  let firstError: unknown = null;

  for (const slots of slotGroups) {
    if (params.signal?.aborted) break;
    try {
      const qs = await generateQuizChunk({
        paper: params.paper,
        paperLabel,
        paperName,
        difficulty,
        difficultyLabel,
        slots,
        avoidText,
        signal: params.signal,
      });
      for (const q of qs) {
        if (params.signal?.aborted) break;
        collected.push(q);
        params.onQuestion?.(q);
      }
    } catch (err) {
      if (!firstError) firstError = err;
      if (collected.length > 0) {
        params.onError?.(err);
      }
      break;
    }
  }

  if (collected.length === 0 && firstError) {
    throw firstError;
  }

  return collected;
}

export async function generateQuizBatch(params: {
  paper: string;
  difficulty: DifficultyId;
  count: number;
  headlines: NewsItem[];
  avoidTopics: string[];
  topicId?: string;
  caseMix?: QuizCaseMix;
}): Promise<QuizQuestion[]> {
  return streamQuizBatch(params);
}

export async function generateQuizQuestion(params: {
  paper: string;
  difficulty: DifficultyId;
  caseType: 'live' | 'past';
  headline?: NewsItem;
  avoidTopics: string[];
}): Promise<QuizQuestion> {
  const [q] = await generateQuizBatch({
    paper: params.paper,
    difficulty: params.difficulty,
    count: 1,
    headlines: params.headline ? [params.headline] : [],
    avoidTopics: params.avoidTopics,
    caseMix: params.caseType,
  });
  return q;
}

export async function streamAnswerEvaluation(params: {
  paper: string;
  question: QuizQuestion;
  answer: string;
  onDelta: (text: string) => void;
}): Promise<string> {
  const paperInfo = paperById(params.paper);
  const systemInstruction =
    'You are a concise, constructive CA Final examiner. Output SCORE immediately on line 1 and keep total feedback under 180 words.';

  const prompt = `Evaluate this candidate's written answer concisely (under 180 words total).

Paper: ${paperInfo ? `${paperInfo.short} (${paperInfo.name})` : params.paper}
Topic: ${params.question.topic}
Case: ${params.question.caseTitle}
Scenario: ${params.question.scenario}
Part (a) Conceptual: ${params.question.conceptual}
Part (b) Practical: ${params.question.practical}

Candidate's Answer:
"""
${params.answer}
"""

STATUTORY STANDARD: For Direct Tax / IBS tax answers, benchmark strictly against the **Income-tax Act, 2025 (w.e.f. 1 April 2026 / Tax Year 2026–27)** (s.3 Tax Year, s.2(35), s.77, s.200, s.206 14% MAT, s.393 TDS, s.281, s.439).

Output plain text using EXACTLY these labels (no markdown hashtags):
SCORE: <number from 0 to 10, half marks allowed>/10

Conceptual: <2 crisp sentences assessing Part (a) citations and gaps.>

Practical: <2 crisp sentences assessing Part (b) figures and logic.>

Model answer: <Tight, high-scoring model answer covering (a) and (b) with exact citations.>

Tip: <One crisp exam/interview takeaway.>`;

  if (getOpenRouterApiKey()) {
    return runOpenRouterCascade({
      systemInstruction,
      prompt,
      maxTokens: 460,
      temperature: 0.3,
      onText: (delta) => params.onDelta(delta),
    });
  }

  const ai = getGeminiClient();
  return consumeGeminiStreamFallback(
    (model, isPrimary) =>
      ai.models.generateContentStream({
        model,
        contents: prompt,
        config: {
          systemInstruction,
          ...(isPrimary ? { thinkingConfig: { thinkingLevel: ThinkingLevel.LOW } } : {}),
        },
      }),
    {
      onText: (delta) => params.onDelta(delta),
    },
  );
}

function normalizeBackstory(
  parsed: Partial<BackstoryContent>,
  item: NewsItem,
  validPaperIds: string[],
): BackstoryContent {
  const safePaper =
    parsed.quizAngle?.paper && validPaperIds.includes(parsed.quizAngle.paper)
      ? parsed.quizAngle.paper
      : 'ibs';

  return {
    headline: parsed.headline || item.title,
    storyInOneLine: parsed.storyInOneLine || item.summary || item.title,
    background: parsed.background || '',
    timeline: Array.isArray(parsed.timeline)
      ? parsed.timeline.filter((t) => Boolean(t && (t.when || t.event)))
      : [],
    keyPlayers: Array.isArray(parsed.keyPlayers)
      ? parsed.keyPlayers.filter((p) => Boolean(p && p.name))
      : [],
    glossary: Array.isArray(parsed.glossary)
      ? parsed.glossary.filter((g) => Boolean(g && g.term))
      : [],
    latestTwist: parsed.latestTwist || '',
    whyItMatters: parsed.whyItMatters || '',
    whatToWatch: Array.isArray(parsed.whatToWatch) ? parsed.whatToWatch.filter(Boolean) : [],
    quizAngle: {
      paper: safePaper,
      concepts: Array.isArray(parsed.quizAngle?.concepts)
        ? parsed.quizAngle.concepts.filter(Boolean)
        : [],
      question: parsed.quizAngle?.question || '',
      solution: parsed.quizAngle?.solution || '',
    },
  };
}

export async function generateBackstory(
  item: NewsItem,
  options?: {
    onPartial?: (partial: BackstoryContent) => void;
    signal?: AbortSignal;
  },
): Promise<BackstoryContent> {
  const validPaperIds = [
    'fr',
    'afm',
    'audit',
    'dt',
    'idt',
    'ibs',
    'ib',
    'pe',
    'hf',
    'ai',
    'geo',
    'mc',
  ];

  const systemInstruction =
    'You are a fast, authoritative financial journalist and CA Final tutor. Output ONLY raw valid JSON matching the requested schema with concise, factual entries.';

  const prompt = `Explain the full backstory behind this headline concisely and accurately.

Headline: ${item.title}
Source: ${item.source}
Category: ${item.category}
Summary: ${item.summary || 'None provided'}

Output rules (keep entries crisp and scannable):
- storyInOneLine: 1 punchy sentence.
- background: 2 tight paragraphs separated by \\n\\n explaining origin and financial/regulatory mechanics.
- timeline: 4 dated milestones up to today's headline.
- latestTwist & whyItMatters: 2 sentences each.
- keyPlayers: 3 entries; glossary: 3 terms; whatToWatch: 3 bullets.
- quizAngle: valid paper (${validPaperIds.join(', ')}), 3 concepts, 1 crisp viva question, and solution (a concise 3–4 sentence model solution answering that exact question with relevant Ind AS / SA / Income-tax Act 2025 / financial reasoning).

Return ONLY raw valid JSON (no markdown fences, no extra prose) matching this exact structure:
{"headline":"string","storyInOneLine":"string","background":"para 1\\n\\npara 2","timeline":[{"when":"string","event":"string"}],"latestTwist":"string","whyItMatters":"string","keyPlayers":[{"name":"string","role":"string"}],"glossary":[{"term":"string","meaning":"string"}],"whatToWatch":["string"],"quizAngle":{"paper":"ibs","concepts":["string"],"question":"string","solution":"string"}}`;

  let lastEmitAt = 0;
  const emitPartial = (_delta: string, accText: string) => {
    if (options?.onPartial) {
      const now = Date.now();
      if (now - lastEmitAt >= 80) {
        const partial = tryParsePartialJson<Partial<BackstoryContent>>(accText);
        if (partial && (partial.storyInOneLine || partial.background || partial.timeline?.length)) {
          lastEmitAt = now;
          options.onPartial(normalizeBackstory(partial, item, validPaperIds));
        }
      }
    }
  };

  let rawText: string;

  if (getOpenRouterApiKey()) {
    rawText = await runOpenRouterCascade({
      systemInstruction,
      prompt,
      maxTokens: 1500,
      temperature: 0.35,
      expectJsonObject: true,
      signal: options?.signal,
      onText: emitPartial,
    });
  } else {
    const ai = getGeminiClient();
    rawText = await consumeGeminiStreamFallback(
      (model, isPrimary) =>
        ai.models.generateContentStream({
          model,
          contents: prompt,
          config: {
            systemInstruction,
            ...(isPrimary ? { thinkingConfig: { thinkingLevel: ThinkingLevel.LOW } } : {}),
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              propertyOrdering: [
                'headline',
                'storyInOneLine',
                'background',
                'timeline',
                'latestTwist',
                'whyItMatters',
                'keyPlayers',
                'glossary',
                'whatToWatch',
                'quizAngle',
              ],
              properties: {
                headline: { type: Type.STRING },
                storyInOneLine: { type: Type.STRING },
                background: {
                  type: Type.STRING,
                  description: '2 concise paragraphs separated by double newlines.',
                },
                timeline: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      when: { type: Type.STRING },
                      event: { type: Type.STRING },
                    },
                    required: ['when', 'event'],
                  },
                },
                latestTwist: { type: Type.STRING },
                whyItMatters: { type: Type.STRING },
                keyPlayers: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      name: { type: Type.STRING },
                      role: { type: Type.STRING },
                    },
                    required: ['name', 'role'],
                  },
                },
                glossary: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      term: { type: Type.STRING },
                      meaning: { type: Type.STRING },
                    },
                    required: ['term', 'meaning'],
                  },
                },
                whatToWatch: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                },
                quizAngle: {
                  type: Type.OBJECT,
                  properties: {
                    paper: { type: Type.STRING },
                    concepts: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                    },
                    question: { type: Type.STRING },
                    solution: {
                      type: Type.STRING,
                      description:
                        'Concise 3-4 sentence model solution directly answering the quizAngle question with relevant regulatory, accounting, or financial reasoning.',
                    },
                  },
                  required: ['paper', 'concepts', 'question', 'solution'],
                },
              },
              required: [
                'headline',
                'storyInOneLine',
                'background',
                'timeline',
                'latestTwist',
                'whyItMatters',
                'keyPlayers',
                'glossary',
                'whatToWatch',
                'quizAngle',
              ],
            },
          },
        }),
      {
        signal: options?.signal,
        onText: emitPartial,
      },
    );
  }

  const parsed = parseJsonResponse<Partial<BackstoryContent>>(
    rawText,
    tryParsePartialJson<Partial<BackstoryContent>>(rawText) || {},
  );
  return normalizeBackstory(parsed, item, validPaperIds);
}

export async function solveBackstoryQuestion(params: {
  title: string;
  oneLine?: string;
  concepts?: string[];
  paper?: string;
  question: string;
  signal?: AbortSignal;
  onDelta?: (text: string) => void;
}): Promise<string> {
  const paperInfo = params.paper ? paperById(params.paper) : undefined;
  const paperLabel = paperInfo
    ? `${paperInfo.short} (${paperInfo.name})`
    : params.paper || 'IBS / Finance';

  const systemInstruction =
    'You are a sharp, authoritative CA Final examiner and corporate finance mentor. Give concise, accurate model solutions directly answering the asked question.';

  const prompt = `Provide a crisp, high-scoring model solution directly answering this Backstory Quiz Angle question.

Track / Paper: ${paperLabel}
Headline / Story: ${params.title}
Context: ${params.oneLine || 'Use the headline context above.'}
Concepts Tagged: ${params.concepts?.length ? params.concepts.join(', ') : 'General finance & regulatory analysis'}

Question:
${params.question}

Rules:
- Give the direct answer first in 3–4 crisp, well-structured sentences (90–140 words total).
- Cite relevant standards/law where applicable (Ind AS, SA, SEBI/RBI/IBC, or the Income-tax Act, 2025 w.e.f. 1 April 2026 for Direct Tax).
- Output plain readable text without markdown headings or bullet clutter.`;

  if (getOpenRouterApiKey()) {
    const fullText = await runOpenRouterCascade({
      systemInstruction,
      prompt,
      maxTokens: 340,
      temperature: 0.3,
      signal: params.signal,
      onText: (delta) => params.onDelta?.(delta),
    });
    return fullText.trim();
  }

  const ai = getGeminiClient();
  const fullText = await consumeGeminiStreamFallback(
    (model, isPrimary) =>
      ai.models.generateContentStream({
        model,
        contents: prompt,
        config: {
          systemInstruction,
          ...(isPrimary ? { thinkingConfig: { thinkingLevel: ThinkingLevel.LOW } } : {}),
        },
      }),
    {
      signal: params.signal,
      onText: (delta) => params.onDelta?.(delta),
    },
  );
  return fullText.trim();
}

function normalizeDoubtResolution(
  parsed: Partial<DoubtResolution>,
  validPaperIds: string[],
  fallbackPaper: string,
): DoubtResolution {
  const safePaper =
    parsed.followUpAngle?.paper && validPaperIds.includes(parsed.followUpAngle.paper)
      ? parsed.followUpAngle.paper
      : fallbackPaper;

  return {
    title: parsed.title || 'Resolving your doubt…',
    directAnswer: parsed.directAnswer || '',
    conceptExplainer:
      parsed.conceptExplainer &&
      (parsed.conceptExplainer.plainExplanation || parsed.conceptExplainer.simpleExample)
        ? {
            conceptName: parsed.conceptExplainer.conceptName || 'Core Concept',
            plainExplanation: parsed.conceptExplainer.plainExplanation || '',
            simpleExample: parsed.conceptExplainer.simpleExample || '',
          }
        : undefined,
    coreIssue: parsed.coreIssue || '',
    sections: Array.isArray(parsed.sections)
      ? parsed.sections.filter((s) => s && s.heading && Array.isArray(s.points) && s.points.length)
      : [],
    applicableRules: Array.isArray(parsed.applicableRules)
      ? parsed.applicableRules.filter((r) => Boolean(r && (r.reference || r.rule)))
      : [],
    howToAddress: Array.isArray(parsed.howToAddress)
      ? parsed.howToAddress.filter((h) => Boolean(h && (h.step || h.action)))
      : [],
    structuredAnswerFramework: parsed.structuredAnswerFramework || '',
    pitfallsToAvoid: Array.isArray(parsed.pitfallsToAvoid)
      ? parsed.pitfallsToAvoid.filter(Boolean)
      : [],
    followUpAngle: {
      paper: safePaper,
      question: parsed.followUpAngle?.question || '',
    },
  };
}

export async function resolveDoubt(params: {
  mode: DoubtMode;
  paper: string;
  chapterName?: string;
  newsItem?: NewsItem;
  prompt: string;
  onPartial?: (partial: DoubtResolution) => void;
  signal?: AbortSignal;
}): Promise<DoubtResolution> {
  const paperInfo = paperById(params.paper);
  const validPaperIds = [
    'fr',
    'afm',
    'audit',
    'dt',
    'idt',
    'ibs',
    'ib',
    'pe',
    'hf',
    'ai',
    'geo',
    'mc',
  ];

  const paperContext = paperInfo
    ? `${paperInfo.short} — ${paperInfo.name} (${paperInfo.description})`
    : params.paper;
  const chapterContext = params.chapterName ? `\nChapter / Topic: ${params.chapterName}` : '';
  const newsContext =
    params.mode === 'news' && params.newsItem
      ? `\nSelected News Headline: "${params.newsItem.title}" (Source: ${params.newsItem.source}, Category: ${params.newsItem.category})\nNews Summary: ${params.newsItem.summary || 'Use headline context.'}`
      : '';

  const systemInstruction =
    'You are a sharp, concise Chartered Accountant mentor. Output ONLY raw valid JSON matching the exact schema with crisp, high-signal explanations totaling 350–450 words.';

  const prompt = `Mode: ${params.mode === 'news' ? 'Live News / Practical Business Situation' : 'CA Final Concept / Syllabus Situation'}
Paper / Track: ${paperContext}${chapterContext}${newsContext}

Student's Doubt / Question:
"""
${params.prompt}
"""

PEDAGOGICAL & SPEED RULES (follow strictly, keep total output ~350–450 words):
1. DIRECT ANSWER FIRST (\`directAnswer\`): Answer the user's exact question head-on in 2–3 crisp sentences BEFORE background or checklists. No generic filler.
2. CONCEPT FIRST + SIMPLE EXAMPLE (\`conceptExplainer\`): Explain the underlying concept in 2 plain-English sentences (\`plainExplanation\`) AND give one tiny numerical/everyday example (\`simpleExample\`) using simple round numbers (e.g., ₹100 or ₹10 crore).
3. WHY AT STAKE (\`coreIssue\`): 2 concise sentences on the financial/tax/audit/regulatory stake.
4. BESPOKE SECTIONS (\`sections\`): 2–3 targeted sections with 2–3 crisp bullets tailored to the exact question (numbers/entries for math doubts, comparisons for tax/law, procedures for audit, stakeholder impact for news).
5. STATUTORY LAW (2026): Cite exact Ind AS, SA, **Income-tax Act, 2025 (w.e.f. 1 April 2026 / Tax Year 2026-27)**—with legacy 1961 sections only in brackets if useful—GST (s.74A, ISD, Rule 28(2)), or SEBI/RBI/IBC rules inside \`applicableRules\`.
6. Crisp \`howToAddress\` (3 actionable steps), \`structuredAnswerFramework\` (3-4 line exam/boardroom structure), 2–3 \`pitfallsToAvoid\`, and 1 \`followUpAngle\` (${validPaperIds.join(', ')}).

Return ONLY raw valid JSON (no markdown fences, no commentary) matching this exact structure:
{"title":"string","directAnswer":"string","conceptExplainer":{"conceptName":"string","plainExplanation":"string","simpleExample":"string"},"coreIssue":"string","sections":[{"heading":"string","points":["string"]}],"applicableRules":[{"reference":"string","rule":"string"}],"howToAddress":[{"step":"string","action":"string","rationale":"string"}],"structuredAnswerFramework":"string","pitfallsToAvoid":["string"],"followUpAngle":{"paper":"${paperInfo?.id || 'ibs'}","question":"string"}}`;

  let lastEmitAt = 0;
  const fallbackPaper = paperInfo?.id || 'ibs';

  const emitPartial = (_delta: string, accText: string) => {
    if (params.onPartial) {
      const now = Date.now();
      if (now - lastEmitAt >= 80) {
        const partial = tryParsePartialJson<Partial<DoubtResolution>>(accText);
        if (partial && (partial.title || partial.directAnswer || partial.conceptExplainer)) {
          lastEmitAt = now;
          params.onPartial(normalizeDoubtResolution(partial, validPaperIds, fallbackPaper));
        }
      }
    }
  };

  let rawText: string;

  if (getOpenRouterApiKey()) {
    rawText = await runOpenRouterCascade({
      systemInstruction,
      prompt,
      maxTokens: 1500,
      temperature: 0.35,
      expectJsonObject: true,
      signal: params.signal,
      onText: emitPartial,
    });
  } else {
    const ai = getGeminiClient();
    rawText = await consumeGeminiStreamFallback(
      (model, isPrimary) =>
        ai.models.generateContentStream({
          model,
          contents: prompt,
          config: {
            systemInstruction,
            ...(isPrimary ? { thinkingConfig: { thinkingLevel: ThinkingLevel.LOW } } : {}),
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              propertyOrdering: [
                'title',
                'directAnswer',
                'conceptExplainer',
                'coreIssue',
                'sections',
                'applicableRules',
                'howToAddress',
                'structuredAnswerFramework',
                'pitfallsToAvoid',
                'followUpAngle',
              ],
              properties: {
                title: { type: Type.STRING },
                directAnswer: { type: Type.STRING },
                conceptExplainer: {
                  type: Type.OBJECT,
                  properties: {
                    conceptName: { type: Type.STRING },
                    plainExplanation: { type: Type.STRING },
                    simpleExample: { type: Type.STRING },
                  },
                  required: ['conceptName', 'plainExplanation', 'simpleExample'],
                },
                coreIssue: { type: Type.STRING },
                sections: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      heading: { type: Type.STRING },
                      points: {
                        type: Type.ARRAY,
                        items: { type: Type.STRING },
                      },
                    },
                    required: ['heading', 'points'],
                  },
                },
                applicableRules: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      reference: { type: Type.STRING },
                      rule: { type: Type.STRING },
                    },
                    required: ['reference', 'rule'],
                  },
                },
                howToAddress: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      step: { type: Type.STRING },
                      action: { type: Type.STRING },
                      rationale: { type: Type.STRING },
                    },
                    required: ['step', 'action', 'rationale'],
                  },
                },
                structuredAnswerFramework: { type: Type.STRING },
                pitfallsToAvoid: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                },
                followUpAngle: {
                  type: Type.OBJECT,
                  properties: {
                    paper: { type: Type.STRING },
                    question: { type: Type.STRING },
                  },
                  required: ['paper', 'question'],
                },
              },
              required: [
                'title',
                'directAnswer',
                'conceptExplainer',
                'coreIssue',
                'sections',
                'applicableRules',
                'howToAddress',
                'structuredAnswerFramework',
                'pitfallsToAvoid',
                'followUpAngle',
              ],
            },
          },
        }),
      {
        signal: params.signal,
        onText: emitPartial,
      },
    );
  }

  const parsed = parseJsonResponse<Partial<DoubtResolution>>(
    rawText,
    tryParsePartialJson<Partial<DoubtResolution>>(rawText) || {},
  );
  return normalizeDoubtResolution(parsed, validPaperIds, fallbackPaper);
}

const PAPER_STANDARD_HINTS: Record<string, string> = {
  fr: 'Ind AS financial reporting, impairment, revenue recognition, and Ind AS 24 related-party disclosures',
  afm: 'cost of capital, valuation multiples, derivative hedging, and treasury/ALM risk controls',
  audit: 'forensic scrutiny, SA 240 fraud risk, SA 315 internal controls, and CARO 2020 reporting',
  dt: 'Income-tax Act, 2025 compliance, GAAR/DTAA exposure, and transaction tax structuring',
  idt: 'GST input tax credit eligibility, valuation rules, and customs/regulatory exposure',
  ibs: 'cross-functional governance across Ind AS, SEBI LODR, IBC, tax, and board oversight',
  ib: 'M&A deal structuring, valuation impact, accretion/dilution, and capital markets execution',
  pe: 'LBO downside protection, due diligence covenants, governance rights, and exit multiples',
  hf: 'event-driven pricing, credit/equity spread risk, liquidity stress, and NAV valuation',
  ai: 'AI capex economics, enterprise adoption margins, governance controls, and regulatory compliance',
  geo: 'sovereign policy shifts, supply-chain disruption, FX/tariff risk, and macro capital flows',
  mc: 'operating model resilience, unit economics, market-share trade-offs, and turnaround execution',
};

function buildDeterministicDailyInsight(
  item: NewsItem,
  focusPapers: string[],
): DailyInsight {
  const catLower = `${item.category} ${item.title} ${item.summary}`.toLowerCase();
  let chosenPaper = focusPapers[0] || 'fr';

  if (focusPapers.includes('fr') && /sebi|audit|ind as|accounting|forensic|diversion|financial|disclosure|impairment|restatement|nfra|profit|quarter/i.test(catLower)) {
    chosenPaper = 'fr';
  } else if (focusPapers.includes('ib') && /merger|acquisition|m&a|ipo|qip|deal|buyout|demerger|valuation|listing/i.test(catLower)) {
    chosenPaper = 'ib';
  } else if (focusPapers.includes('hf') && /hedge|bond|yield|rate|fed|rbi|liquidity|credit|currency|market|fii|volatility/i.test(catLower)) {
    chosenPaper = 'hf';
  } else if (focusPapers.includes('afm') && /rbi|rate|forex|hedg|debt|bond|capital|treasury|valuation|bank/i.test(catLower)) {
    chosenPaper = 'afm';
  } else if (focusPapers.includes('audit') && /audit|nfra|forensic|fraud|governance|control|compliance|sebi/i.test(catLower)) {
    chosenPaper = 'audit';
  } else if (focusPapers.includes('dt') && /income tax|cbdt|tax|dtaa|transfer pricing|capital gains/i.test(catLower)) {
    chosenPaper = 'dt';
  } else if (focusPapers.includes('idt') && /gst|customs|cbic|tariff|indirect tax/i.test(catLower)) {
    chosenPaper = 'idt';
  }

  const pInfo = paperById(chosenPaper);
  const lens = PAPER_STANDARD_HINTS[chosenPaper] || PAPER_STANDARD_HINTS.fr;
  const cleanSummary = (item.summary || '').replace(/\s+/g, ' ').trim();
  const headline = cleanSummary
    ? `${item.title.replace(/\.$/, '')} — ${cleanSummary.split(/(?<=[.!?])\s+/)[0]}`
    : `${item.title.replace(/\.$/, '')} signals an immediate governance and valuation checkpoint for finance practitioners.`;
  const implication = `Practitioners covering ${pInfo?.name || chosenPaper.toUpperCase()} should evaluate ${lens} to anticipate financial statement, valuation, and compliance impact.`;

  return {
    id: crypto.createHash('sha1').update(`${chosenPaper}|${item.title}`).digest('hex').slice(0, 16),
    paper: chosenPaper,
    paperShort: pInfo?.short || chosenPaper.toUpperCase(),
    source: item.source || 'Market Wire',
    publishedAt: item.publishedAt || item.firstSeenAt || new Date().toISOString(),
    headline: headline.slice(0, 260),
    implication,
    sourceTitle: item.title,
    sourceLink: item.link || '',
    category: item.category || 'Markets',
    focus: focusPapers,
    generatedAt: new Date().toISOString(),
    newsItem: item,
  };
}

export async function generateDailyInsight(params: {
  focusPapers: string[];
  headlines: NewsItem[];
  avoidTitles?: string[];
  signal?: AbortSignal;
}): Promise<DailyInsight> {
  const validFocus = params.focusPapers.filter((id) => Boolean(paperById(id)));
  const focusPapers = validFocus.length > 0 ? validFocus : ['ib', 'hf', 'fr', 'afm'];
  const avoidSet = new Set((params.avoidTitles || []).map((t) => t.trim().toLowerCase()));

  const candidates = params.headlines.filter(
    (h) => h.title && !avoidSet.has(h.title.trim().toLowerCase()),
  );
  const pool = (candidates.length > 0 ? candidates : params.headlines).slice(0, 14);
  if (pool.length === 0) {
    throw new Error('No live news headlines available right now.');
  }

  const fallbackItem = pool[0];

  if (!getOpenRouterApiKey() && !getGeminiApiKey()) {
    return buildDeterministicDailyInsight(fallbackItem, focusPapers);
  }

  const focusListText = focusPapers
    .map((id) => {
      const p = paperById(id);
      return `${id} (${p?.short || id.toUpperCase()} — ${p?.name || id})`;
    })
    .join(', ');

  const numberedHeadlines = pool
    .map(
      (h, idx) =>
        `[${idx}] Source: ${h.source} | Category: ${h.category} | Title: ${h.title}${h.summary ? ` | Summary: ${h.summary.slice(0, 220)}` : ''}`,
    )
    .join('\n');

  const systemInstruction = `You are the senior markets & CA Final editorial director for Concept × Application.
Select the SINGLE highest-impact live news headline from the provided numbered list that best fits one of the user's focus areas, and write a razor-sharp Daily Professional Insight.
Return strict JSON only with keys:
- "index": integer index of the chosen headline from the list
- "paper": exact lowercase paper id from [${focusPapers.join(', ')}]
- "headline": 1 crisp editorial takeaway sentence (22-36 words) naming the real entity/regulator/numbers from the story and explaining its systemic, accounting, valuation, or governance significance
- "implication": 1-2 direct practitioner sentences (28-48 words) citing the exact relevant standard/framework (e.g., Ind AS 24, Ind AS 36, SA 240, SEBI LODR, RBI circular, DCF/WACC, credit spreads, LBO covenants, Income-tax Act 2025) and what professionals must scrutinize.
Never invent numbers or facts not in the headline/summary.`;

  const prompt = `User focus areas: ${focusListText}

Live headlines:
${numberedHeadlines}

Return JSON only: {"index": 0, "paper": "${focusPapers[0]}", "headline": "...", "implication": "..."}`;

  try {
    let rawText = '';
    if (getOpenRouterApiKey()) {
      rawText = await runOpenRouterCascade({
        systemInstruction,
        prompt,
        maxTokens: 420,
        temperature: 0.35,
        expectJsonObject: true,
        signal: params.signal,
      });
    } else {
      const ai = getGeminiClient();
      rawText = await consumeGeminiStreamFallback(
        (model, isPrimary) =>
          ai.models.generateContentStream({
            model,
            contents: prompt,
            config: {
              systemInstruction,
              ...(isPrimary ? { thinkingConfig: { thinkingLevel: ThinkingLevel.LOW } } : {}),
              responseMimeType: 'application/json',
              responseSchema: {
                type: Type.OBJECT,
                properties: {
                  index: { type: Type.INTEGER },
                  paper: { type: Type.STRING },
                  headline: { type: Type.STRING },
                  implication: { type: Type.STRING },
                },
                required: ['index', 'paper', 'headline', 'implication'],
              },
            },
          }),
        { signal: params.signal, onText: () => {} },
      );
    }

    const parsed = parseJsonResponse<{
      index?: number;
      paper?: string;
      headline?: string;
      implication?: string;
    }>(rawText, {});

    const chosenIdx =
      typeof parsed.index === 'number' && parsed.index >= 0 && parsed.index < pool.length
        ? Math.floor(parsed.index)
        : 0;
    const chosenItem = pool[chosenIdx] || fallbackItem;
    const chosenPaper =
      typeof parsed.paper === 'string' && focusPapers.includes(parsed.paper.trim().toLowerCase())
        ? parsed.paper.trim().toLowerCase()
        : buildDeterministicDailyInsight(chosenItem, focusPapers).paper;

    const headline = (parsed.headline || '').trim();
    const implication = (parsed.implication || '').trim();

    if (headline.length < 20 || implication.length < 20) {
      return buildDeterministicDailyInsight(chosenItem, focusPapers);
    }

    const pInfo = paperById(chosenPaper);
    return {
      id: crypto.createHash('sha1').update(`${chosenPaper}|${chosenItem.title}`).digest('hex').slice(0, 16),
      paper: chosenPaper,
      paperShort: pInfo?.short || chosenPaper.toUpperCase(),
      source: chosenItem.source || 'Market Wire',
      publishedAt: chosenItem.publishedAt || chosenItem.firstSeenAt || new Date().toISOString(),
      headline,
      implication,
      sourceTitle: chosenItem.title,
      sourceLink: chosenItem.link || '',
      category: chosenItem.category || 'Markets',
      focus: focusPapers,
      generatedAt: new Date().toISOString(),
      newsItem: chosenItem,
    };
  } catch {
    return buildDeterministicDailyInsight(fallbackItem, focusPapers);
  }
}



