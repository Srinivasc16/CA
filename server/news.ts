import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import type { NewsItem, NewsResponse } from '../src/types.ts';
import { classifyMarketSentiment } from '../src/lib/sentiment.ts';

interface FeedSource {
  url: string;
  source: string;
  category: string;
}

const BASE_FEEDS: FeedSource[] = [
  // Regulators & Indian Law / Tax
  {
    url: 'https://rbi.org.in/pressreleases_rss.xml',
    source: 'Reserve Bank of India',
    category: 'Regulators',
  },
  {
    url: 'https://www.sebi.gov.in/sebirss.xml',
    source: 'SEBI',
    category: 'Regulators',
  },
  {
    url: 'https://news.google.com/rss/search?q=SEBI+OR+RBI+OR+NFRA+OR+IBBI+OR+CCI+circular+OR+order+when:7d&hl=en-IN&gl=IN&ceid=IN:en',
    source: 'Regulatory Desk',
    category: 'Regulators',
  },
  {
    url: 'https://www.livelaw.in/rss-feed',
    source: 'Live Law',
    category: 'Regulators',
  },
  {
    url: 'https://news.google.com/rss/search?q=site:barandbench.com+OR+site:livelaw.in+OR+site:scconline.com+OR+site:etlegalworld.com+NCLT+OR+SEBI+OR+corporate+when:7d&hl=en-IN&gl=IN&ceid=IN:en',
    source: 'Legal & Courts Desk',
    category: 'Regulators',
  },
  {
    url: 'https://taxguru.in/feed',
    source: 'TaxGuru',
    category: 'Tax',
  },
  {
    url: 'https://news.google.com/rss/search?q=GST+Council+OR+CBIC+OR+CBDT+OR+Income+Tax+India+OR+transfer+pricing+when:7d&hl=en-IN&gl=IN&ceid=IN:en',
    source: 'Tax & Regulatory Desk',
    category: 'Tax',
  },

  // Indian Financial Press: ET, BS, Mint, Hindu BusinessLine, Moneycontrol, CNBC TV18, FE
  {
    url: 'https://economictimes.indiatimes.com/markets/rssfeeds/1977021501.cms',
    source: 'The Economic Times',
    category: 'Markets',
  },
  {
    url: 'https://economictimes.indiatimes.com/news/economy/policy/rssfeeds/1052732854.cms',
    source: 'The Economic Times',
    category: 'Policy & Economy',
  },
  {
    url: 'https://economictimes.indiatimes.com/industry/rssfeeds/13352306.cms',
    source: 'The Economic Times',
    category: 'Corporate',
  },
  {
    url: 'https://economictimes.indiatimes.com/industry/banking/finance/rssfeeds/13358259.cms',
    source: 'The Economic Times',
    category: 'Banking & Finance',
  },
  {
    url: 'https://www.business-standard.com/rss/finance-103.rss',
    source: 'Business Standard',
    category: 'Banking & Finance',
  },
  {
    url: 'https://www.business-standard.com/rss/companies-101.rss',
    source: 'Business Standard',
    category: 'Corporate',
  },
  {
    url: 'https://www.business-standard.com/rss/markets-106.rss',
    source: 'Business Standard',
    category: 'Markets',
  },
  {
    url: 'https://www.business-standard.com/rss/economy-policy-102.rss',
    source: 'Business Standard',
    category: 'Policy & Economy',
  },
  {
    url: 'https://www.livemint.com/rss/companies',
    source: 'Mint',
    category: 'Corporate',
  },
  {
    url: 'https://www.livemint.com/rss/markets',
    source: 'Mint',
    category: 'Markets',
  },
  {
    url: 'https://www.livemint.com/rss/economy',
    source: 'Mint',
    category: 'Policy & Economy',
  },
  {
    url: 'https://www.thehindubusinessline.com/news/feeder/default.rss',
    source: 'The Hindu BusinessLine',
    category: 'Policy & Economy',
  },
  {
    url: 'https://www.thehindubusinessline.com/markets/feeder/default.rss',
    source: 'The Hindu BusinessLine',
    category: 'Markets',
  },
  {
    url: 'https://www.thehindubusinessline.com/companies/feeder/default.rss',
    source: 'The Hindu BusinessLine',
    category: 'Corporate',
  },
  {
    url: 'https://www.moneycontrol.com/rss/business.xml',
    source: 'Moneycontrol.com',
    category: 'Corporate',
  },
  {
    url: 'https://www.moneycontrol.com/rss/marketreports.xml',
    source: 'Moneycontrol.com',
    category: 'Markets',
  },
  {
    url: 'https://www.cnbctv18.com/commonfeeds/v1/cne/rss/business.xml',
    source: 'CNBC TV18',
    category: 'Banking & Finance',
  },
  {
    url: 'https://www.cnbctv18.com/commonfeeds/v1/cne/rss/market.xml',
    source: 'CNBC TV18',
    category: 'Markets',
  },
  {
    url: 'https://www.financialexpress.com/feed/',
    source: 'Financial Express',
    category: 'Policy & Economy',
  },
  {
    url: 'https://www.fortuneindia.com/rss',
    source: 'Fortune India',
    category: 'Corporate',
  },

  // M&A India, M&A Global, Demergers & Restructuring
  {
    url: 'https://news.google.com/rss/search?q=India+acquisition+OR+merger+OR+takeover+OR+open+offer+OR+stake+sale+when:7d&hl=en-IN&gl=IN&ceid=IN:en',
    source: 'Deal Street India',
    category: 'M&A India',
  },
  {
    url: 'https://news.google.com/rss/search?q=(Reuters+OR+Bloomberg+OR+Financial+Times+OR+WSJ)+acquisition+OR+merger+OR+buyout+billion+when:7d&hl=en-US&gl=US&ceid=US:en',
    source: 'Global Deal Desk',
    category: 'M&A Global',
  },
  {
    url: 'https://news.google.com/rss/search?q=demerger+OR+spin-off+OR+spinoff+OR+carve-out+OR+NCLT+restructuring+OR+IBC+resolution+when:14d&hl=en-IN&gl=IN&ceid=IN:en',
    source: 'Restructuring Desk',
    category: 'Demergers & Restructuring',
  },

  // Deals, Funds & Strategy: IB, PE, Hedge Funds, Consulting
  {
    url: 'https://finance.yahoo.com/news/rssindex',
    source: 'Yahoo Finance',
    category: 'Investment Banking',
  },
  {
    url: 'https://search.cnbc.com/rs/search/combinedcms/view.xml?partnerId=wrss01&id=10000664',
    source: 'CNBC',
    category: 'Markets',
  },
  {
    url: 'https://search.cnbc.com/rs/search/combinedcms/view.xml?partnerId=wrss01&id=15839069',
    source: 'CNBC',
    category: 'Investment Banking',
  },
  {
    url: 'https://news.google.com/rss/search?q=investment+banking+IPO+OR+ECM+OR+QIP+OR+debt+capital+markets+when:7d&hl=en-US&gl=US&ceid=US:en',
    source: 'IB Desk',
    category: 'Investment Banking',
  },
  {
    url: 'https://news.google.com/rss/search?q=private+equity+buyout+OR+LBO+OR+KKR+OR+Blackstone+OR+Carlyle+OR+TPG+when:7d&hl=en-US&gl=US&ceid=US:en',
    source: 'PE Desk',
    category: 'Private Equity',
  },
  {
    url: 'https://news.google.com/rss/search?q=hedge+fund+returns+OR+activist+investor+OR+merger+arbitrage+OR+short+seller+when:7d&hl=en-US&gl=US&ceid=US:en',
    source: 'Hedge Fund Desk',
    category: 'Hedge Funds',
  },
  {
    url: 'https://news.google.com/rss/search?q=(McKinsey+OR+BCG+OR+Bain+OR+EY+OR+Deloitte+OR+KPMG)+consulting+OR+strategy+OR+audit+when:14d&hl=en-US&gl=US&ceid=US:en',
    source: 'Advisory & Strategy Desk',
    category: 'Consulting & Strategy',
  },

  // AI & Tech
  {
    url: 'https://techcrunch.com/category/artificial-intelligence/feed/',
    source: 'TechCrunch',
    category: 'AI & Tech',
  },
  {
    url: 'https://news.google.com/rss/search?q=OpenAI+OR+Anthropic+OR+enterprise+AI+OR+AI+regulation+when:7d&hl=en-US&gl=US&ceid=US:en',
    source: 'AI & Tech Desk',
    category: 'AI & Tech',
  },

  // Geopolitics & Global Macro
  {
    url: 'https://feeds.bbci.co.uk/news/world/rss.xml',
    source: 'BBC News',
    category: 'Geopolitics',
  },
  {
    url: 'https://feeds.bbci.co.uk/news/business/rss.xml',
    source: 'BBC News',
    category: 'Policy & Economy',
  },
  {
    url: 'https://www.aljazeera.com/xml/rss/all.xml',
    source: 'Al Jazeera',
    category: 'Geopolitics',
  },
  {
    url: 'https://www.theguardian.com/uk/business/rss',
    source: 'The Guardian',
    category: 'M&A Global',
  },
  {
    url: 'https://www.theguardian.com/world/rss',
    source: 'The Guardian',
    category: 'Geopolitics',
  },
  {
    url: 'https://www.scmp.com/rss/91/feed',
    source: 'South China Morning Post',
    category: 'Geopolitics',
  },
  {
    url: 'https://adamtooze.substack.com/feed',
    source: 'Adam Tooze | Substack',
    category: 'Policy & Economy',
  },
];

const CATEGORY_ORDER = [
  'Regulators',
  'Policy & Economy',
  'Banking & Finance',
  'Corporate',
  'Markets',
  'Tax',
  'M&A India',
  'M&A Global',
  'Demergers & Restructuring',
  'Investment Banking',
  'Private Equity',
  'Hedge Funds',
  'Consulting & Strategy',
  'AI & Tech',
  'Local',
  'Geopolitics',
];

function getFallbackItems(): NewsItem[] {
  const now = Date.now();
  return [
    {
      title: 'RBI Monetary Policy Committee keeps policy repo rate steady while watching food inflation and liquidity',
      link: 'https://rbi.org.in',
      summary: 'MPC underscores transmission of prior liquidity measures, bank credit discipline and external stability.',
      source: 'Reserve Bank of India',
      category: 'Regulators',
      publishedAt: new Date(now - 2 * 3600 * 1000).toISOString(),
    },
    {
      title: 'SEBI tightens related-party transaction disclosures and audit committee review thresholds for listed entities',
      link: 'https://www.sebi.gov.in',
      summary: 'Updated LODR norms clarify materiality triggers, omnibus approvals and statutory auditor reporting obligations.',
      source: 'The Economic Times',
      category: 'Regulators',
      publishedAt: new Date(now - 4 * 3600 * 1000).toISOString(),
    },
    {
      title: 'GST Council clarifies input tax credit reversal mechanics on corporate guarantees and cross-charges',
      link: 'https://www.business-standard.com',
      summary: 'Circular addresses valuation under Rule 28 for related-party guarantees between parent and operating subsidiaries.',
      source: 'Business Standard',
      category: 'Tax',
      publishedAt: new Date(now - 5 * 3600 * 1000).toISOString(),
    },
    {
      title: 'Tata Motors completes commercial and passenger vehicle demerger roadmap following NCLT sanction',
      link: 'https://www.livemint.com',
      summary: 'Shareholders receive 1:1 mirror shareholding across the two listed entities as SOTP multiples re-rate.',
      source: 'Mint',
      category: 'Demergers & Restructuring',
      publishedAt: new Date(now - 6 * 3600 * 1000).toISOString(),
    },
    {
      title: 'Indian banks step up infrastructure bond issuances as deposit growth trails credit demand',
      link: 'https://www.thehindubusinessline.com',
      summary: 'Treasury desks balance ALM mismatches and SLR/CRR buffers amid tighter systemic liquidity.',
      source: 'The Hindu BusinessLine',
      category: 'Banking & Finance',
      publishedAt: new Date(now - 7 * 3600 * 1000).toISOString(),
    },
    {
      title: 'Private equity buyouts in healthcare and precision manufacturing accelerate with structured earn-outs',
      link: 'https://www.livemint.com',
      summary: 'Sponsors deploy deferred consideration and put-call options to bridge promoter valuation gaps.',
      source: 'PE Desk',
      category: 'Private Equity',
      publishedAt: new Date(now - 8 * 3600 * 1000).toISOString(),
    },
  ];
}

// Persistent, lossless news store (.data/news-archive.json locally, /tmp/cxa-data on serverless)
const IS_SERVERLESS = Boolean(process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME);
const DATA_DIR = IS_SERVERLESS
  ? path.join(os.tmpdir(), 'cxa-data')
  : path.resolve(process.cwd(), '.data');
const ARCHIVE_PATH = path.join(DATA_DIR, 'news-archive.json');
const DEFAULT_TIME_ZONE = 'Asia/Kolkata';

interface ArchiveFileShape {
  items: NewsItem[];
}

const newsRepo = new Map<string, NewsItem>();
let repoLoaded = false;

function safeCodePoint(num: number): string {
  if (!Number.isFinite(num) || num <= 0 || num > 0x10ffff) return '';
  try {
    return String.fromCodePoint(num);
  } catch {
    return '';
  }
}

function decodeHtmlNamedAndNumeric(str: string): string {
  return str
    .replace(/&amp;/gi, '&')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;|&rsquo;|&lsquo;/gi, "'")
    .replace(/&ldquo;|&rdquo;/gi, '"')
    .replace(/&mdash;/gi, '—')
    .replace(/&ndash;/gi, '–')
    .replace(/&hellip;/gi, '…')
    .replace(/&middot;|&bull;/gi, '·')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => safeCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, num) => safeCodePoint(Number(num)));
}

function stripHtmlAndDecode(input: string): string {
  if (!input) return '';
  // Unwrap CDATA sections, decode encoded entities (&lt;p&gt; -> <p>), strip HTML tags & truncated tags, then clean whitespace
  const unwrapped = input.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1');
  const decodedFirst = decodeHtmlNamedAndNumeric(unwrapped);
  const strippedTags = decodedFirst
    .replace(/<[^>]*>/g, ' ')
    .replace(/<[a-zA-Z!/][^>]*$/i, ' ');
  return decodeHtmlNamedAndNumeric(strippedTags)
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeHeadlineKey(title: string): string {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

const TRACKING_QUERY_PARAM_RE =
  /^(utm_|at_|fbclid$|gclid$|igshid$|mc_cid$|mc_eid$|ocid$|oc$|cmpid$|guccounter$|guce_|ved$|usg$|traffic_source$|ref$|referer$|source$)/i;

const HEADLINE_STOPWORDS = new Set([
  'the', 'a', 'an', 'is', 'are', 'was', 'were', 'be', 'been', 'being',
  'has', 'have', 'had', 'says', 'say', 'said', 'tells', 'told',
  'he', 'she', 'it', 'his', 'her', 'its', 'their',
  'to', 'of', 'in', 'on', 'for', 'at', 'by', 'with', 'over', 'from',
  'as', 'after', 'amid', 'and', 'or', 'into', 'that', 'this', 'these', 'those',
  'who', 'what', 'when', 'where', 'why', 'how', 'more', 'most', 'new', 'latest',
  'live', 'updates', 'update',
]);

function canonicalUrlKey(rawUrl: string | undefined): string {
  if (!rawUrl) return '';
  try {
    const u = new URL(rawUrl);
    u.hash = '';
    for (const k of Array.from(u.searchParams.keys())) {
      if (TRACKING_QUERY_PARAM_RE.test(k)) {
        u.searchParams.delete(k);
      }
    }
    u.searchParams.sort();
    let host = u.hostname.toLowerCase().replace(/^www\./, '');
    if (host === 'bbc.co.uk') host = 'bbc.com';
    const pathname = u.pathname.replace(/\/+$/, '') || '/';
    const search = u.searchParams.toString();
    if (pathname === '/' && !search) return '';
    return `${host}${pathname}${search ? `?${search}` : ''}`;
  } catch {
    return '';
  }
}

function isOpaqueAggregatorUrl(canonUrl: string): boolean {
  return canonUrl.startsWith('news.google.com/');
}

function stripCategoryTitlePrefix(title: string): string {
  return title
    .replace(
      /^(?:income\s+tax|goods\s+and\s+services\s+tax|corporate\s+law|company\s+law|gst|sebi|rbi)\s*\|\s*/i,
      '',
    )
    .trim();
}

function extractDigitsSignature(title: string): string {
  const nums = title.match(/\d+(?:[.,]\d+)?/g) || [];
  return nums.map((n) => n.replace(/,/g, '')).sort().join('|');
}

function extractHeadlineTokens(title: string): Set<string> {
  const cleaned = normalizeHeadlineKey(stripCategoryTitlePrefix(title));
  const words = cleaned ? cleaned.split(/\s+/) : [];
  const tokens = new Set<string>();
  for (const w of words) {
    if (w.length >= 2 && !HEADLINE_STOPWORDS.has(w)) {
      tokens.add(w);
    }
  }
  return tokens;
}

function itemScopeKey(item: NewsItem, crossLocal = false): string {
  if (!crossLocal && item.category === 'Local') {
    return `local::${(item.cityTag || '').toLowerCase()}`;
  }
  return 'global';
}

interface StoryFingerprint {
  scope: string;
  titleNorm: string;
  canonUrl: string;
  summaryNorm: string;
  digitsSig: string;
  tokens: Set<string>;
  ts: number;
  sourceNorm: string;
}

function computeFingerprint(item: NewsItem, crossLocal = false): StoryFingerprint {
  const stripped = stripCategoryTitlePrefix(item.title);
  return {
    scope: itemScopeKey(item, crossLocal),
    titleNorm: normalizeHeadlineKey(stripped) || normalizeHeadlineKey(item.title),
    canonUrl: canonicalUrlKey(item.link),
    summaryNorm: normalizeHeadlineKey(item.summary || ''),
    digitsSig: extractDigitsSignature(stripped),
    tokens: extractHeadlineTokens(item.title),
    ts: itemTimestamp(item),
    sourceNorm: (item.source || '').trim().toLowerCase(),
  };
}

function isSameStoryFp(a: StoryFingerprint, b: StoryFingerprint): boolean {
  if (a.scope !== b.scope) return false;
  if (a.titleNorm && a.titleNorm === b.titleNorm) return true;
  if (a.canonUrl && b.canonUrl && a.canonUrl === b.canonUrl) return true;

  const dt = a.ts && b.ts ? Math.abs(a.ts - b.ts) : 0;
  if (dt > 36 * 3600 * 1000) return false;
  if (a.digitsSig !== b.digitsSig) return false;
  if (!a.tokens.size || !b.tokens.size) return false;

  let common = 0;
  for (const t of a.tokens) {
    if (b.tokens.has(t)) common++;
  }
  if (common === 0) return false;

  const union = a.tokens.size + b.tokens.size - common;
  const minSize = Math.min(a.tokens.size, b.tokens.size);
  const jaccard = common / union;
  const containment = common / minSize;

  const sameNonEmptySummary =
    a.summaryNorm.length >= 45 && a.summaryNorm === b.summaryNorm;

  if (a.sourceNorm && a.sourceNorm === b.sourceNorm) {
    const distinctDirectUrls = Boolean(
      a.canonUrl &&
        b.canonUrl &&
        a.canonUrl !== b.canonUrl &&
        !isOpaqueAggregatorUrl(a.canonUrl) &&
        !isOpaqueAggregatorUrl(b.canonUrl),
    );
    if (sameNonEmptySummary && jaccard >= 0.5) return true;
    if (distinctDirectUrls) {
      // Allow collapsing headline edits even across separate direct URLs only when virtually identical word-for-word
      return minSize >= 5 && jaccard >= 0.88;
    }
    return minSize >= 5 && (containment >= 0.85 || jaccard >= 0.72);
  }

  return dt <= 24 * 3600 * 1000 && common >= 6 && jaccard >= 0.8;
}

function mergeDuplicatePair(
  existing: NewsItem,
  candidate: NewsItem,
  fallbackIso: string,
): { merged: NewsItem; changed: boolean } {
  const existingTs = itemTimestamp(existing);
  const candidateTs = itemTimestamp(candidate);

  let preferCandidate = candidateTs > existingTs;
  if (candidateTs === existingTs) {
    const candNonLocal = candidate.category !== 'Local';
    const existNonLocal = existing.category !== 'Local';
    if (candNonLocal !== existNonLocal) {
      preferCandidate = candNonLocal;
    } else {
      const candCanon = canonicalUrlKey(candidate.link);
      const existCanon = canonicalUrlKey(existing.link);
      const candDirect = Boolean(candCanon && !isOpaqueAggregatorUrl(candCanon));
      const existDirect = Boolean(existCanon && !isOpaqueAggregatorUrl(existCanon));
      if (candDirect && !existDirect) {
        preferCandidate = true;
      } else if (candDirect === existDirect) {
        preferCandidate = (candidate.summary || '').length > (existing.summary || '').length;
      }
    }
  }

  const primary = preferCandidate ? candidate : existing;
  const secondary = preferCandidate ? existing : candidate;

  const earliestFirstSeen = [existing.firstSeenAt, candidate.firstSeenAt]
    .filter((v): v is string => Boolean(v))
    .sort()[0] || fallbackIso;

  const bestSummary =
    (primary.summary || '').length >= (secondary.summary || '').length
      ? primary.summary || ''
      : secondary.summary || '';

  const primaryCanon = canonicalUrlKey(primary.link);
  const secondaryCanon = canonicalUrlKey(secondary.link);
  const bestLink =
    primary.link &&
    (!isOpaqueAggregatorUrl(primaryCanon) || !secondary.link || isOpaqueAggregatorUrl(secondaryCanon))
      ? primary.link
      : secondary.link || primary.link;

  const merged: NewsItem = {
    ...primary,
    link: bestLink,
    summary: bestSummary,
    publishedAt: primary.publishedAt || secondary.publishedAt,
    firstSeenAt: earliestFirstSeen,
    ...(primary.sentiment || secondary.sentiment
      ? { sentiment: primary.sentiment || secondary.sentiment }
      : {}),
    ...(primary.archivedAt || secondary.archivedAt
      ? { archivedAt: primary.archivedAt || secondary.archivedAt }
      : {}),
  };

  const changed =
    merged.title !== existing.title ||
    merged.link !== existing.link ||
    merged.summary !== existing.summary ||
    merged.category !== existing.category ||
    merged.publishedAt !== existing.publishedAt ||
    merged.firstSeenAt !== existing.firstSeenAt ||
    merged.archivedAt !== existing.archivedAt ||
    merged.sentiment !== existing.sentiment;

  return { merged, changed };
}

class StoryIndex {
  private entries: Array<{ key: string; item: NewsItem; fp: StoryFingerprint } | null> = [];
  private byTitle = new Map<string, number[]>();
  private byUrl = new Map<string, number[]>();
  private byToken = new Map<string, number[]>();
  private crossLocal: boolean;

  constructor(crossLocal = false) {
    this.crossLocal = crossLocal;
  }

  private addLookup(map: Map<string, number[]>, lookupKey: string, id: number): void {
    if (!lookupKey) return;
    let list = map.get(lookupKey);
    if (!list) {
      list = [id];
      map.set(lookupKey, list);
    } else {
      list.push(id);
    }
  }

  private indexEntry(id: number, fp: StoryFingerprint): void {
    if (fp.titleNorm) this.addLookup(this.byTitle, `${fp.scope}::${fp.titleNorm}`, id);
    if (fp.canonUrl) this.addLookup(this.byUrl, `${fp.scope}::${fp.canonUrl}`, id);
    for (const t of fp.tokens) {
      this.addLookup(this.byToken, `${fp.scope}::${t}`, id);
    }
  }

  findMatch(fp: StoryFingerprint): number | null {
    const candidates = new Set<number>();

    const exactIds = this.byTitle.get(`${fp.scope}::${fp.titleNorm}`);
    if (exactIds) {
      for (const id of exactIds) candidates.add(id);
    }

    if (fp.canonUrl) {
      const urlIds = this.byUrl.get(`${fp.scope}::${fp.canonUrl}`);
      if (urlIds) {
        for (const id of urlIds) candidates.add(id);
      }
    }

    if (fp.tokens.size >= 2) {
      const tokenHits = new Map<number, number>();
      for (const t of fp.tokens) {
        const list = this.byToken.get(`${fp.scope}::${t}`);
        if (!list) continue;
        for (const id of list) {
          const next = (tokenHits.get(id) || 0) + 1;
          tokenHits.set(id, next);
          if (next >= 2) candidates.add(id);
        }
      }
    }

    for (const id of candidates) {
      const entry = this.entries[id];
      if (!entry) continue;
      if (isSameStoryFp(entry.fp, fp)) return id;
    }
    return null;
  }

  addOrMerge(
    candidate: NewsItem,
    fallbackIso: string,
  ): { mode: 'added' | 'updated' | 'unchanged'; oldKey?: string; key: string; item: NewsItem } {
    const fp = computeFingerprint(candidate, this.crossLocal);
    const matchId = this.findMatch(fp);
    if (matchId === null) {
      const key = makeItemKey(candidate);
      const id = this.entries.length;
      this.entries.push({ key, item: candidate, fp });
      this.indexEntry(id, fp);
      return { mode: 'added', key, item: candidate };
    }

    const existingEntry = this.entries[matchId]!;
    const { merged, changed } = mergeDuplicatePair(existingEntry.item, candidate, fallbackIso);
    if (!changed) {
      return { mode: 'unchanged', key: existingEntry.key, item: existingEntry.item };
    }

    const oldKey = existingEntry.key;
    const newKey = makeItemKey(merged);
    const newFp = computeFingerprint(merged, this.crossLocal);
    this.entries[matchId] = { key: newKey, item: merged, fp: newFp };
    // Index any newly introduced title/URL/tokens for future checks
    this.indexEntry(matchId, newFp);
    return { mode: 'updated', oldKey, key: newKey, item: merged };
  }

  values(): NewsItem[] {
    const out: NewsItem[] = [];
    for (const e of this.entries) {
      if (e) out.push(e.item);
    }
    return out;
  }
}

export function dedupeNewsList(
  items: NewsItem[],
  fallbackIso = new Date().toISOString(),
  crossLocal = false,
): NewsItem[] {
  const index = new StoryIndex(crossLocal);
  for (const item of items) {
    if (!normalizeHeadlineKey(item.title)) continue;
    index.addOrMerge(item, fallbackIso);
  }
  return index.values();
}

function makeItemKey(item: NewsItem): string {
  const norm = normalizeHeadlineKey(item.title);
  if (item.category === 'Local' && item.cityTag) {
    return `${norm}::local::${item.cityTag.toLowerCase()}`;
  }
  return norm;
}

function loadRepoFromDisk(): void {
  if (repoLoaded) return;
  repoLoaded = true;
  let healed = false;
  const nowIso = new Date().toISOString();
  try {
    if (!fs.existsSync(ARCHIVE_PATH)) return;
    const raw = fs.readFileSync(ARCHIVE_PATH, 'utf8');
    const parsed = JSON.parse(raw) as Partial<ArchiveFileShape>;
    if (!Array.isArray(parsed.items)) return;

    const cleanedItems: NewsItem[] = [];
    for (const rawItem of parsed.items) {
      if (!rawItem || typeof rawItem.title !== 'string' || !rawItem.title.trim()) {
        healed = true;
        continue;
      }
      const cleanTitle = stripHtmlAndDecode(rawItem.title);
      if (!cleanTitle) {
        healed = true;
        continue;
      }
      const cleanSummaryRaw = stripHtmlAndDecode(rawItem.summary || '');
      const cleanSummary = cleanSummaryRaw === cleanTitle ? '' : cleanSummaryRaw.slice(0, 280);
      const cleanSource = stripHtmlAndDecode(rawItem.source || '') || rawItem.source;
      if (
        cleanTitle !== rawItem.title ||
        cleanSummary !== (rawItem.summary || '') ||
        cleanSource !== rawItem.source
      ) {
        healed = true;
      }
      cleanedItems.push({
        ...rawItem,
        title: cleanTitle,
        summary: cleanSummary,
        source: cleanSource,
      });
    }

    const deduped = dedupeNewsList(cleanedItems, nowIso);
    if (deduped.length !== cleanedItems.length) {
      healed = true;
    }

    for (const item of deduped) {
      const key = makeItemKey(item);
      if (key && !newsRepo.has(key)) {
        newsRepo.set(key, item);
      }
    }
    if (healed) persistRepoToDisk();
  } catch {
    // Fall back to empty repo if archive file is unreadable
  }
}

function persistRepoToDisk(): void {
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    const tmp = `${ARCHIVE_PATH}.${process.pid}.tmp`;
    const payload: ArchiveFileShape = {
      items: Array.from(newsRepo.values()),
    };
    fs.writeFileSync(tmp, JSON.stringify(payload), 'utf8');
    fs.renameSync(tmp, ARCHIVE_PATH);
  } catch {
    // Non-fatal in read-only environments
  }
}

function mergeIncomingItems(incoming: NewsItem[]): number {
  loadRepoFromDisk();
  const nowIso = new Date().toISOString();
  const index = new StoryIndex();
  for (const item of newsRepo.values()) {
    if (!normalizeHeadlineKey(item.title)) continue;
    index.addOrMerge(item, nowIso);
  }

  let mutations = 0;
  for (const raw of incoming) {
    const norm = normalizeHeadlineKey(raw.title);
    if (!norm) continue;
    const prepared: NewsItem = {
      ...raw,
      firstSeenAt: raw.firstSeenAt || nowIso,
    };
    const res = index.addOrMerge(prepared, nowIso);
    if (res.mode === 'added') {
      newsRepo.set(res.key, res.item);
      mutations++;
    } else if (res.mode === 'updated') {
      if (res.oldKey && res.oldKey !== res.key) {
        newsRepo.delete(res.oldKey);
      }
      newsRepo.set(res.key, res.item);
      mutations++;
    }
  }

  return mutations;
}

interface CacheEntry {
  expiresAt: number;
  data: NewsResponse;
}

const cache = new Map<string, CacheEntry>();
const CACHE_TTL_MS = 10 * 60 * 1000;

function extractTag(xml: string, tag: string): string {
  const re = new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tag}>`, 'i');
  const m = xml.match(re);
  return m ? stripHtmlAndDecode(m[1]) : '';
}

function extractLink(xml: string): string {
  const std = extractTag(xml, 'link');
  if (std && /^https?:\/\//i.test(std)) return std;

  // Prefer rel="alternate" on Atom feeds rather than rel="self" or replies
  const linkTags = xml.match(/<link\b[^>]*>/gi) || [];
  let firstHref = '';
  for (const tag of linkTags) {
    const hrefMatch = tag.match(/href=["']([^"']+)["']/i);
    if (!hrefMatch) continue;
    const href = hrefMatch[1].trim();
    if (!/^https?:\/\//i.test(href)) continue;
    if (/rel=["']alternate["']/i.test(tag)) return href;
    if (!firstHref && !/rel=["']self["']/i.test(tag)) firstHref = href;
  }
  return firstHref;
}

function parseRssXml(
  xml: string,
  defaultSource: string,
  category: string,
  cityTag?: string,
): NewsItem[] {
  const items: NewsItem[] = [];
  const blocks = xml.match(/<(item|entry)\b[\s\S]*?<\/\1>/gi) || [];
  for (const block of blocks.slice(0, 100)) {
    const rawTitle = extractTag(block, 'title');
    if (!rawTitle) continue;
    let title = rawTitle;
    let source = extractTag(block, 'source') || defaultSource;
    const dashIdx = rawTitle.lastIndexOf(' - ');
    if (defaultSource.endsWith('Desk') && dashIdx > 20 && rawTitle.length - dashIdx < 50) {
      source = rawTitle.slice(dashIdx + 3).trim() || source;
      title = rawTitle.slice(0, dashIdx).trim();
    }

    const link = extractLink(block);
    const desc =
      extractTag(block, 'description') ||
      extractTag(block, 'summary') ||
      extractTag(block, 'content');
    const summary = desc.slice(0, 280);
    const pubRaw =
      extractTag(block, 'pubDate') ||
      extractTag(block, 'published') ||
      extractTag(block, 'updated');
    let publishedAt: string | null = null;
    if (pubRaw) {
      const parsed = new Date(pubRaw);
      if (!Number.isNaN(parsed.getTime())) {
        publishedAt = parsed.toISOString();
      }
    }

    items.push({
      title,
      link,
      summary: summary === title ? '' : summary,
      source,
      category,
      publishedAt,
      ...(cityTag ? { cityTag } : {}),
    });
  }
  return items;
}

async function fetchFeed(feed: FeedSource, cityTag?: string): Promise<NewsItem[]> {
  try {
    const res = await fetch(feed.url, {
      signal: AbortSignal.timeout(IS_SERVERLESS ? 3800 : 5000),
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
        Accept: 'application/rss+xml, application/atom+xml, application/xml, text/xml;q=0.9, */*;q=0.8',
        'Accept-Language': 'en-IN,en;q=0.9',
      },
    });
    if (!res.ok) return [];
    const xml = await res.text();
    return parseRssXml(xml, feed.source, feed.category, cityTag);
  } catch {
    return [];
  }
}

async function fetchFeedsWithDeadline(
  feeds: Array<{ feed: FeedSource; cityTag?: string }>,
  deadlineMs: number,
): Promise<NewsItem[]> {
  const collected: NewsItem[] = [];
  const tasks = feeds.map(({ feed, cityTag }) =>
    fetchFeed(feed, cityTag)
      .then((items) => {
        if (items.length) collected.push(...items);
      })
      .catch(() => {}),
  );

  let timer: ReturnType<typeof setTimeout> | undefined;
  await Promise.race([
    Promise.allSettled(tasks),
    new Promise<void>((resolve) => {
      timer = setTimeout(resolve, deadlineMs);
    }),
  ]);
  if (timer) clearTimeout(timer);
  return collected;
}

function itemTimestamp(item: NewsItem): number {
  const ref = item.publishedAt || item.firstSeenAt;
  if (!ref) return 0;
  const ms = new Date(ref).getTime();
  return Number.isNaN(ms) ? 0 : ms;
}

function resolveSafeTimeZone(tzInput?: string): string {
  const candidate = (tzInput || '').trim();
  if (candidate) {
    try {
      Intl.DateTimeFormat('en-CA', { timeZone: candidate });
      return candidate;
    } catch {
      // fall through to default timezone
    }
  }
  return DEFAULT_TIME_ZONE;
}

function toCalendarDateKey(isoOrMs: string | number | null | undefined, timeZone: string): string {
  if (!isoOrMs) return '';
  const d = typeof isoOrMs === 'number' ? new Date(isoOrMs) : new Date(isoOrMs);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('en-CA', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
}

function scorePriorityItem(item: NewsItem, nowMs: number): number {
  let score = 0;
  const src = item.source.toLowerCase();
  if (src.includes('reserve bank of india') || src === 'sebi') score += 45;
  else if (src.includes('taxguru') || src.includes('live law') || src.includes('regulatory desk')) score += 34;
  else if (
    src.includes('economic times') ||
    src.includes('business standard') ||
    src === 'mint' ||
    src.includes('businessline') ||
    src.includes('cnbc')
  ) {
    score += 24;
  } else if (src.includes('desk')) {
    score += 20;
  } else {
    score += 10;
  }

  const catScores: Record<string, number> = {
    Regulators: 28,
    Tax: 26,
    'Demergers & Restructuring': 24,
    'M&A India': 22,
    'Banking & Finance': 20,
    Corporate: 18,
    'Policy & Economy': 18,
    Markets: 16,
    'M&A Global': 15,
    'Investment Banking': 15,
    'Private Equity': 14,
    'Hedge Funds': 12,
    'Consulting & Strategy': 12,
    'AI & Tech': 12,
    Geopolitics: 10,
    Local: 8,
  };
  score += catScores[item.category] || 8;

  const text = `${item.title} ${item.summary}`.toLowerCase();
  if (
    /\b(rbi|sebi|nfra|ibbi|cci|nclt|nclat|supreme court|high court|gst|cbdt|cbic|income[- ]tax|ind as|audit|demerger|merger|acquisition|buyout|open offer|ipo|qip|insolvency|ibc|mpc|repo rate|inflation|gdp)\b/i.test(
      text,
    )
  ) {
    score += 22;
  }

  // Prefer fresh stories within today
  const ts = itemTimestamp(item);
  if (ts > 0) {
    const hoursAgo = Math.max(0, (nowMs - ts) / 3600000);
    score += Math.max(0, 12 - hoursAgo * 0.5);
  }
  return score;
}

function pickPriorityHeadlines(todayItems: NewsItem[], nowMs: number, limit = 6): NewsItem[] {
  if (!todayItems.length) return [];
  const ranked = [...todayItems]
    .map((item) => ({ item, score: scorePriorityItem(item, nowMs) }))
    .sort((a, b) => b.score - a.score);

  const picked: NewsItem[] = [];
  const catCount = new Map<string, number>();
  const srcCount = new Map<string, number>();

  for (const { item } of ranked) {
    if (picked.length >= limit) break;
    const cCount = catCount.get(item.category) || 0;
    const sCount = srcCount.get(item.source) || 0;
    if (cCount >= 2 || sCount >= 2) continue;
    picked.push(item);
    catCount.set(item.category, cCount + 1);
    srcCount.set(item.source, sCount + 1);
  }

  // Fill remaining slots if diversity limits left fewer than limit
  if (picked.length < limit) {
    const used = new Set(picked.map((i) => normalizeHeadlineKey(i.title)));
    for (const { item } of ranked) {
      if (picked.length >= limit) break;
      const k = normalizeHeadlineKey(item.title);
      if (!used.has(k)) {
        picked.push(item);
        used.add(k);
      }
    }
  }

  return picked;
}

function buildNewsResponseFromRepo(
  city: string,
  timeZone: string,
  nowMs: number,
): NewsResponse {
  const nowIso = new Date(nowMs).toISOString();
  const todayDate = toCalendarDateKey(nowMs, timeZone);
  const cityKey = city.toLowerCase();

  let repoDirty = false;
  if (newsRepo.size < 10) {
    if (mergeIncomingItems(getFallbackItems()) > 0) repoDirty = true;
  }

  // Include all universal items plus Local items belonging to the active city (or untagged legacy)
  const relevantAll = Array.from(newsRepo.values()).filter(
    (item) => item.category !== 'Local' || !item.cityTag || item.cityTag === cityKey,
  );

  // Deduplicate across exact title, canonical URL, and near-duplicate headline revisions (including Local vs editorial cross-feeds)
  const newestFirst = [...relevantAll].sort((a, b) => itemTimestamp(b) - itemTimestamp(a));
  const sortedAll = dedupeNewsList(newestFirst, nowIso, true).sort(
    (a, b) => itemTimestamp(b) - itemTimestamp(a),
  );

  // Strict calendar-day split: ONLY news belonging to todayDate sits in Live Newsroom; balance sits in Archive
  const liveItems: NewsItem[] = [];
  const archiveItems: NewsItem[] = [];

  for (const item of sortedAll) {
    const taggedItem: NewsItem = item.sentiment
      ? item
      : { ...item, sentiment: classifyMarketSentiment(item) };
    const itemDateKey = toCalendarDateKey(taggedItem.publishedAt || taggedItem.firstSeenAt, timeZone);
    if (itemDateKey === todayDate) {
      liveItems.push(taggedItem);
    } else {
      if (!item.archivedAt) {
        item.archivedAt = nowIso;
        newsRepo.set(makeItemKey(item), item);
        repoDirty = true;
      }
      archiveItems.push({ ...taggedItem, archivedAt: item.archivedAt });
    }
  }

  // Early-morning / cold-start safety net: if strictly todayDate has < 6 items, include stories from the last 24h in Live
  if (liveItems.length < 6 && archiveItems.length > 0) {
    const cutoff24h = nowMs - 24 * 3600 * 1000;
    const promotedKeys = new Set(liveItems.map((i) => makeItemKey(i)));
    const remainingArchive: NewsItem[] = [];
    for (const item of archiveItems) {
      const ts = itemTimestamp(item);
      if (ts >= cutoff24h && !promotedKeys.has(makeItemKey(item))) {
        liveItems.push(item);
        promotedKeys.add(makeItemKey(item));
      } else {
        remainingArchive.push(item);
      }
    }
    archiveItems.length = 0;
    archiveItems.push(...remainingArchive);
    liveItems.sort((a, b) => itemTimestamp(b) - itemTimestamp(a));
  }

  if (repoDirty) {
    persistRepoToDisk();
  }

  const priorityItems = pickPriorityHeadlines(liveItems, nowMs, 6);

  const presentCats = new Set(sortedAll.map((i) => i.category));
  const categories = CATEGORY_ORDER.filter((c) => presentCats.has(c));
  for (const c of presentCats) {
    if (!categories.includes(c)) categories.push(c);
  }
  const sources = Array.from(new Set(sortedAll.map((i) => i.source)));

  return {
    fetchedAt: nowIso,
    city,
    todayDate,
    timeZone,
    sources,
    categories,
    items: liveItems,
    priorityItems,
    archiveItems,
    liveCount: liveItems.length,
    archiveCount: archiveItems.length,
  };
}

const refreshInFlight = new Map<string, Promise<NewsResponse>>();

function triggerBackgroundRefresh(city: string, timeZone: string, cacheKey: string): void {
  if (refreshInFlight.has(cacheKey)) return;
  const p = getNews(city, false, timeZone)
    .catch(() => undefined as unknown as NewsResponse)
    .finally(() => {
      refreshInFlight.delete(cacheKey);
    });
  refreshInFlight.set(cacheKey, p);
}

export async function getCachedHeadlines(
  cityInput?: string,
  tzInput?: string,
): Promise<NewsResponse> {
  loadRepoFromDisk();
  const city = (cityInput || '').trim() || 'Mumbai';
  const timeZone = resolveSafeTimeZone(tzInput);
  const nowMs = Date.now();
  const todayDate = toCalendarDateKey(nowMs, timeZone);
  const cacheKey = `${city.toLowerCase()}::${timeZone}::${todayDate}`;

  const cached = cache.get(cacheKey);
  if (cached) {
    if (cached.expiresAt <= nowMs) {
      triggerBackgroundRefresh(city, timeZone, cacheKey);
    }
    return cached.data;
  }

  if (newsRepo.size > 0) {
    const fastResponse = buildNewsResponseFromRepo(city, timeZone, nowMs);
    cache.set(cacheKey, {
      expiresAt: nowMs + 60_000,
      data: fastResponse,
    });
    triggerBackgroundRefresh(city, timeZone, cacheKey);
    return fastResponse;
  }

  return getNews(city, false, timeZone);
}

export async function getNews(
  cityInput?: string,
  force = false,
  tzInput?: string,
): Promise<NewsResponse> {
  loadRepoFromDisk();
  const city = (cityInput || '').trim() || 'Mumbai';
  const timeZone = resolveSafeTimeZone(tzInput);
  const nowMs = Date.now();
  const todayDate = toCalendarDateKey(nowMs, timeZone);

  const cityKey = city.toLowerCase();
  const cacheKey = `${cityKey}::${timeZone}::${todayDate}`;
  const cached = cache.get(cacheKey);
  if (!force && cached && cached.expiresAt > nowMs) {
    return cached.data;
  }

  const localFeed: FeedSource = {
    url: `https://news.google.com/rss/search?q=${encodeURIComponent(`${city} business OR economy OR infrastructure OR metro when:7d`)}&hl=en-IN&gl=IN&ceid=IN:en`,
    source: `${city} Local Desk`,
    category: 'Local',
  };

  const incoming = await fetchFeedsWithDeadline(
    [
      ...BASE_FEEDS.map((feed) => ({ feed })),
      { feed: localFeed, cityTag: cityKey },
    ],
    IS_SERVERLESS ? 5200 : 8500,
  );
  if (mergeIncomingItems(incoming) > 0) {
    persistRepoToDisk();
  }

  const response = buildNewsResponseFromRepo(city, timeZone, nowMs);

  cache.set(cacheKey, {
    expiresAt: nowMs + CACHE_TTL_MS,
    data: response,
  });

  return response;
}

