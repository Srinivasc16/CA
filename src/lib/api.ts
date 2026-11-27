import type { NewsResponse } from '../types.ts';
import { isCloudSignedIn, updateCloudCity } from './cloudSync.ts';

const DEVICE_KEY = 'ipe-device-id';
const CITY_KEY = 'ipe-city';
export const BS_ITEM_KEY = 'ipe-backstory-item';
export const DOUBT_ITEM_KEY = 'ipe-doubt-item';
export const MIN_ANSWER = 20;

export function getDeviceId(): string | null {
  try {
    let id = localStorage.getItem(DEVICE_KEY);
    if (!id || !/^[A-Za-z0-9-]{16,64}$/.test(id)) {
      id = crypto.randomUUID
        ? crypto.randomUUID()
        : Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) =>
            b.toString(16).padStart(2, '0'),
          ).join('');
      localStorage.setItem(DEVICE_KEY, id);
    }
    return id;
  } catch {
    return null;
  }
}

export function getCity(): string {
  try {
    return localStorage.getItem(CITY_KEY) || '';
  } catch {
    return '';
  }
}

export function setCity(city: string): void {
  const cleaned = city.trim();
  try {
    if (cleaned) localStorage.setItem(CITY_KEY, cleaned);
    else localStorage.removeItem(CITY_KEY);
  } catch {
    // ignore storage errors
  }
  if (isCloudSignedIn()) {
    updateCloudCity(cleaned).catch(() => {});
  }
}

export function apiFetch(path: string, opts: RequestInit = {}): Promise<Response> {
  const headers = new Headers(opts.headers || {});
  const devId = getDeviceId();
  if (devId) headers.set('X-Device-Id', devId);
  if (opts.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }
  return fetch(path, { ...opts, headers });
}

export async function apiJson<T>(path: string, opts: RequestInit = {}): Promise<T> {
  const res = await apiFetch(path, opts);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json() as Promise<T>;
}

export async function* readNdjson<T = Record<string, unknown>>(
  response: Response,
  signal?: AbortSignal,
): AsyncGenerator<T> {
  if (!response.body) return;
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buf = '';
  try {
    while (true) {
      if (signal?.aborted) return;
      const { value, done } = await reader.read();
      if (done) break;
      buf += decoder.decode(value, { stream: true });
      let nl: number;
      while ((nl = buf.indexOf('\n')) !== -1) {
        const line = buf.slice(0, nl).trim();
        buf = buf.slice(nl + 1);
        if (line) {
          try {
            yield JSON.parse(line) as T;
          } catch {
            // ignore malformed chunk
          }
        }
      }
    }
    buf += decoder.decode();
    if (buf.trim()) {
      try {
        yield JSON.parse(buf.trim()) as T;
      } catch {
        // ignore trailing partial
      }
    }
  } finally {
    reader.cancel().catch(() => {});
  }
}

let newsCache: NewsResponse | null = null;
let newsPromise: Promise<NewsResponse> | null = null;
let newsCacheKey: string | null = null;

function getBrowserTimeZone(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Kolkata';
  } catch {
    return 'Asia/Kolkata';
  }
}

export function loadNews(force = false): Promise<NewsResponse> {
  const city = getCity();
  const tz = getBrowserTimeZone();
  const todayKey = new Date().toLocaleDateString('en-CA', { timeZone: tz });
  const key = `${city}::${tz}::${todayKey}`;

  if (newsCache && !force && newsCacheKey === key) {
    return Promise.resolve(newsCache);
  }
  if (!newsPromise || force || newsCacheKey !== key) {
    newsCacheKey = key;
    const params = new URLSearchParams();
    if (city) params.set('city', city);
    if (tz) params.set('tz', tz);
    if (force) params.set('t', String(Date.now()));
    const qs = params.toString();
    const p = apiFetch('/api/news' + (qs ? `?${qs}` : ''))
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${resOkCheck(r)}`);
        const ct = r.headers.get('content-type') || '';
        if (!ct.includes('application/json')) {
          throw new Error('Unexpected non-JSON response from /api/news');
        }
        return r.json() as Promise<NewsResponse>;
      })
      .then((d) => {
        if (newsPromise === p) newsCache = d;
        return d;
      })
      .finally(() => {
        if (newsPromise === p) newsPromise = null;
      });
    newsPromise = p;
  }
  return newsPromise;
}

function resOkCheck(r: Response): number {
  return r.status;
}

export function parseScore(text: string): number | null {
  const m = text.match(/SCORE:\s*(\d+(?:\.\d+)?)\s*(?:\/\s*10)?/i);
  return m ? Math.max(0, Math.min(10, Number(m[1]))) : null;
}

export function scoreTone(s: number | null | undefined): 'good' | 'mid' | 'low' | 'neutral' {
  if (s == null) return 'neutral';
  if (s >= 7) return 'good';
  if (s >= 4) return 'mid';
  return 'low';
}

export function fmt1(n: number | null | undefined): string {
  if (n == null) return '—';
  return Number.isInteger(n) ? String(n) : n.toFixed(1);
}

export function timeAgo(iso: string | null | undefined): string {
  if (!iso) return '';
  const t = new Date(iso).getTime();
  if (Number.isNaN(t)) return '';
  const s = Math.max(0, (Date.now() - t) / 1000);
  if (s < 60) return 'just now';
  if (s < 3600) return `${Math.floor(s / 60)} min ago`;
  if (s < 86400) return `${Math.floor(s / 3600)} h ago`;
  const d = Math.floor(s / 86400);
  if (d < 7) return `${d} d ago`;
  return new Date(iso).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function fmtDate(iso: string, withTime = true): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return (
    d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) +
    (withTime
      ? ` · ${d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}`
      : '')
  );
}
