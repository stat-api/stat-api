// =============================================================================
// client — HTTP runtime for the stat-api SDK
// =============================================================================
//
// Hand-written, zero-dependency core the generated per-table resources call.
// The generated barrel (`../generated/_index`) extends `StatApiBase`; each
// generated resource issues requests through `fetchJson`.
//
// Contract (frozen — the runtime package literals below are not derived from
// the codegen naming authority; they are the published API's stable facts):
//   - base URL          https://api.stat-api.com   (override: STAT_API_BASE_URL)
//   - auth              Authorization: Bearer <STAT_API_KEY>
//   - list envelope     { "<table>": [...], limit, next_from_id }
//   - quota headers     X-Quota-Limit / X-Quota-Used / X-Quota-Remaining
//   - typed errors      401/402/404/400/429 → error.ts subclasses
//   - 202 Accepted      → NotReadyError (the data is queued; a 202 holds no data)
//
// Retries: GETs retry twice on network/timeout failures and 5xx, with jittered
// 250ms then 1s backoff. 4xx are NEVER retried — including 429, which is a
// monthly quota and cannot succeed on retry, so it fails loud. A 202 is never
// retried either: it is not a failure, the caller decides when to ask again.
// =============================================================================

import { errorForStatus, StatApiError } from './error.js';

/** Public constructor options. All optional — apiKey and baseUrl fall back to
 *  the environment, then to the frozen defaults. */
export interface StatApiOptions {
  /** API key. Defaults to `process.env.STAT_API_KEY`. */
  apiKey?: string;
  /** Optional dynamic bearer token getter (e.g. browser JWT login session with refresh). */
  getAccessToken?: () => string | null;
  /** API base URL, no trailing slash. Defaults to `process.env.STAT_API_BASE_URL`
   *  then `https://api.stat-api.com`. */
  baseUrl?: string;
  /** Per-request timeout in milliseconds. Defaults to 30000. */
  timeoutMs?: number;
  /** Fetch implementation override (inject a mock in tests). Defaults to the
   *  global `fetch`. */
  fetch?: typeof globalThis.fetch;
}

/** Options after defaulting/validation — what resources actually run against. */
export interface ResolvedStatApiOptions {
  readonly apiKey: string;
  readonly getAccessToken?: () => string | null;
  readonly baseUrl: string;
  readonly timeoutMs: number;
  readonly fetch: typeof globalThis.fetch;
}

/** Per-period record quota, parsed from the `X-Quota-*` response headers. A
 *  field is null when its header was absent or non-numeric. */
export interface Quota {
  readonly limit: number | null;
  readonly used: number | null;
  readonly remaining: number | null;
  /** Records charged by this specific request (0 during 60-day contest grace or 304). */
  readonly charged?: number | null;
  /** Contest access grace state (`granted`, `active`, or `renewed`) when applicable. */
  readonly grace?: string | null;
  /** RFC 3339 expiry timestamp of the active 60-day contest access grace window. */
  readonly graceExpiresAt?: string | null;
}

/** Internal fetchJson result: the parsed body plus the request's quota snapshot
 *  (null when the response carried no quota headers). Resources unwrap `.data`. */
export interface FetchResult<T> {
  readonly data: T;
  readonly quota: Quota | null;
}

/** Live polling metadata parsed from `X-Live-*` and `ETag` response headers. */
export interface LiveHeaders {
  readonly status: string | null;
  readonly revision: number | null;
  readonly pollAfterMs: number | null;
  readonly updatedAt: string | null;
  readonly etag: string | null;
}

/** Options for conditional ETag (`If-None-Match` -> `304 Not Modified`) polling. */
export interface ConditionalRequestOptions {
  readonly params?: Record<string, unknown>;
  readonly ifNoneMatch?: string | null;
  readonly signal?: AbortSignal;
}

/** Result of a conditional GET request supporting `304 Not Modified`. */
export interface ConditionalFetchResult<T> {
  readonly status: 200 | 304;
  readonly notModified: boolean;
  readonly data: T | null;
  readonly etag: string | null;
  readonly live: LiveHeaders;
  readonly quota: Quota | null;
  readonly latencyMs: number;
}

const DEFAULT_BASE_URL = 'https://api.stat-api.com';
const DEFAULT_TIMEOUT_MS = 30_000;
const GET_RETRIES = 2; // total GET attempts = 1 + GET_RETRIES

/**
 * Resolve options once, failing loud if no API key is available. The generated
 * `StatApi` barrel extends this and passes `this.opts` to every resource.
 */
export class StatApiBase {
  protected readonly opts: ResolvedStatApiOptions;

  constructor(options: StatApiOptions = {}) {
    const apiKey = options.apiKey ?? envVar('STAT_API_KEY') ?? '';
    if (!apiKey && !options.getAccessToken) {
      throw new Error(
        'stat-api: no API key. Pass `new StatApi({ apiKey })` or set the ' +
          'STAT_API_KEY environment variable. Get a key at https://stat-api.com.',
      );
    }
    const baseUrl = (options.baseUrl ?? envVar('STAT_API_BASE_URL') ?? DEFAULT_BASE_URL).replace(
      /\/+$/,
      '',
    );
    this.opts = {
      apiKey,
      getAccessToken: options.getAccessToken,
      baseUrl,
      timeoutMs: options.timeoutMs ?? DEFAULT_TIMEOUT_MS,
      // Not the bare `globalThis.fetch`: the SDK calls `opts.fetch(...)`, so a bare fetch would run with the
      // options object as `this`, and a browser throws "Illegal invocation" for that.
      fetch: options.fetch ?? ((input, init) => globalThis.fetch(input, init)),
    };
  }

  /**
   * Conditional GET with `If-None-Match` support for 1-second live endpoints.
   * Returns `{ status: 304, notModified: true, data: null, etag, live }` when unchanged,
   * costing zero body bytes and zero metered records.
   */
  async pollJson<T>(
    path: string,
    options: ConditionalRequestOptions = {},
  ): Promise<ConditionalFetchResult<T>> {
    const qs = toQueryString(options.params);
    return fetchConditionalJson<T>(this.opts, `${path}${qs}`, options);
  }
}

/**
 * Issue a JSON request and return the parsed body plus quota. Throws a typed
 * `StatApiError` subclass on non-2xx and `NotReadyError` on 202 (a 202 holds no
 * data, so it is never returned as data). Retries GETs on transient failures.
 */
export async function fetchJson<T>(
  opts: ResolvedStatApiOptions,
  path: string,
  init: RequestInit = {},
): Promise<FetchResult<T>> {
  const url = `${opts.baseUrl}${path}`;
  const method = (init.method ?? 'GET').toUpperCase();
  const maxAttempts = method === 'GET' ? 1 + GET_RETRIES : 1;
  let lastError: StatApiError | null = null;

  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    if (attempt > 0) await sleep(backoffMs(attempt));

    let resp: Response;
    try {
      resp = await withTimeout(opts, url, init, method);
    } catch (err) {
      // Network failure or timeout (AbortError). Retry GETs; otherwise fail.
      lastError = new StatApiError(
        0,
        null,
        path,
        `stat-api network error on ${path}: ${errMessage(err)}`,
      );
      if (attempt < maxAttempts - 1) continue;
      throw lastError;
    }

    const text = await resp.text();
    const body: unknown = text.length === 0 ? null : safeJsonParse(text);
    const quota = parseQuota(resp.headers);

    // 202 Accepted: the work is queued and the body holds NO data. Surface it as
    // NotReadyError (never as `data`), and never retry it.
    if (resp.status === 202) {
      throw errorForStatus(resp.status, body, path, quota, resp.headers.get('Retry-After'));
    }

    if (resp.ok) return { data: body as T, quota };

    // 5xx is retryable on a GET; every 4xx (429 included) fails immediately.
    if (resp.status >= 500 && attempt < maxAttempts - 1) {
      lastError = new StatApiError(resp.status, body, path);
      continue;
    }
    throw errorForStatus(resp.status, body, path, quota);
  }

  // Unreachable in practice: the loop either returns or throws. Guard anyway.
  throw lastError ?? new StatApiError(0, null, path, `stat-api request failed on ${path}`);
}

/** A file answer (`<id>File` methods, e.g. the contest download's CSV or ZIP): the bytes, the file name the answer gives
 *  (null when it names none, or a browser cannot read the header across origins), every header, and the quota. */
export interface FileResult {
  readonly data: ArrayBuffer;
  readonly fileName: string | null;
  readonly headers: Headers;
  readonly quota: Quota | null;
}

/** The file name of a `Content-Disposition: attachment; filename="..."` header; null when there is none. */
export function attachmentFileName(disposition: string | null): string | null {
  const m = disposition?.match(/filename="([^"]+)"/);
  return m?.[1] ?? null;
}

/**
 * Issue a GET whose answer is a file and return its bytes and headers. The same errors as fetchJson: a typed
 * `StatApiError` subclass on non-2xx and `NotReadyError` on 202 (its JSON body holds no file). Retries on transient
 * failures. The timeout covers the wait for the headers, not the read of a large body.
 */
export async function fetchFile(opts: ResolvedStatApiOptions, path: string): Promise<FileResult> {
  const url = `${opts.baseUrl}${path}`;
  let lastError: StatApiError | null = null;
  for (let attempt = 0; attempt < 1 + GET_RETRIES; attempt++) {
    if (attempt > 0) await sleep(backoffMs(attempt));
    let resp: Response;
    try {
      resp = await withTimeout(opts, url, {}, 'GET');
    } catch (err) {
      lastError = new StatApiError(
        0,
        null,
        path,
        `stat-api network error on ${path}: ${errMessage(err)}`,
      );
      continue;
    }
    const quota = parseQuota(resp.headers);
    if (resp.ok && resp.status !== 202) {
      return {
        data: await resp.arrayBuffer(),
        fileName: attachmentFileName(resp.headers.get('Content-Disposition')),
        headers: resp.headers,
        quota,
      };
    }
    const text = await resp.text();
    const body: unknown = text.length === 0 ? null : safeJsonParse(text);
    if (resp.status === 202) {
      throw errorForStatus(resp.status, body, path, quota, resp.headers.get('Retry-After'));
    }
    if (resp.status >= 500 && attempt < GET_RETRIES) {
      lastError = new StatApiError(resp.status, body, path);
      continue;
    }
    throw errorForStatus(resp.status, body, path, quota);
  }
  throw lastError ?? new StatApiError(0, null, path, `stat-api request failed on ${path}`);
}

/** Raw HTTP response for endpoints supporting `202 Accepted` async jobs or non-JSON (`text/csv`) payloads. */
export interface RawFetchResult {
  readonly status: number;
  readonly text: string;
  readonly headers: Headers;
  readonly quota: Quota | null;
}

/**
 * Issue an authenticated request returning `{ status, text, headers, quota }` for any `2xx`
 * status including `202 Accepted` (without throwing `NotReadyError`), while mapping `>= 400`
 * responses onto typed `StatApiError` subclasses. Retries `GET` on transient network/`5xx` errors.
 */
export async function fetchRaw(
  opts: ResolvedStatApiOptions,
  path: string,
  init: RequestInit = {},
): Promise<RawFetchResult> {
  const url = `${opts.baseUrl}${path}`;
  const method = (init.method ?? 'GET').toUpperCase();
  const maxAttempts = method === 'GET' ? 1 + GET_RETRIES : 1;
  let lastError: StatApiError | null = null;

  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    if (attempt > 0) await sleep(backoffMs(attempt));

    let resp: Response;
    try {
      resp = await withTimeout(opts, url, init, method);
    } catch (err) {
      lastError = new StatApiError(
        0,
        null,
        path,
        `stat-api network error on ${path}: ${errMessage(err)}`,
      );
      if (attempt < maxAttempts - 1) continue;
      throw lastError;
    }

    const text = await resp.text();
    const quota = parseQuota(resp.headers);
    if (resp.status >= 200 && resp.status < 300) {
      return { status: resp.status, text, headers: resp.headers, quota };
    }

    const body: unknown = text.length === 0 ? null : safeJsonParse(text);
    if (resp.status >= 500 && attempt < maxAttempts - 1) {
      lastError = new StatApiError(resp.status, body, path);
      continue;
    }
    throw errorForStatus(resp.status, body, path, quota);
  }
  throw lastError ?? new StatApiError(0, null, path, `stat-api request failed on ${path}`);
}

async function withTimeout(
  opts: ResolvedStatApiOptions,
  url: string,
  init: RequestInit,
  method: string,
): Promise<Response> {
  const controller = new AbortController();
  const externalSignal = init.signal;
  const onExternalAbort = () => controller.abort();
  if (externalSignal) {
    if (externalSignal.aborted) controller.abort();
    else externalSignal.addEventListener('abort', onExternalAbort, { once: true });
  }
  const timer = setTimeout(() => controller.abort(), opts.timeoutMs);
  try {
    const headers = new Headers(init.headers);
    const token = opts.getAccessToken?.() || opts.apiKey;
    if (token) headers.set('Authorization', `Bearer ${token}`);
    if (init.body && !headers.has('Content-Type')) {
      headers.set('Content-Type', 'application/json');
    }
    return await opts.fetch(url, { ...init, method, headers, signal: controller.signal });
  } finally {
    clearTimeout(timer);
    if (externalSignal) externalSignal.removeEventListener('abort', onExternalAbort);
  }
}

/**
 * Issue a conditional GET request with optional `If-None-Match` for efficient live polling.
 * On HTTP 304 Not Modified, returns `{ status: 304, notModified: true, data: null }` along with
 * parsed `X-Live-*` headers so callers can skip re-rendering and follow `X-Live-Poll-After`.
 */
export async function fetchConditionalJson<T>(
  opts: ResolvedStatApiOptions,
  path: string,
  options: Pick<ConditionalRequestOptions, 'ifNoneMatch' | 'signal'> = {},
): Promise<ConditionalFetchResult<T>> {
  const url = `${opts.baseUrl}${path}`;
  const initHeaders = new Headers();
  if (options.ifNoneMatch) {
    initHeaders.set('If-None-Match', options.ifNoneMatch);
  }
  const init: RequestInit = { headers: initHeaders, signal: options.signal };
  const startedAt = Date.now();
  let lastError: StatApiError | null = null;

  for (let attempt = 0; attempt < 1 + GET_RETRIES; attempt++) {
    if (attempt > 0) await sleep(backoffMs(attempt));

    let resp: Response;
    try {
      resp = await withTimeout(opts, url, init, 'GET');
    } catch (err) {
      if (options.signal?.aborted) {
        throw err;
      }
      lastError = new StatApiError(
        0,
        null,
        path,
        `stat-api network error on ${path}: ${errMessage(err)}`,
      );
      if (attempt < GET_RETRIES) continue;
      throw lastError;
    }

    const latencyMs = Math.max(0, Date.now() - startedAt);
    const quota = parseQuota(resp.headers);
    const live = parseLiveHeaders(resp.headers);
    const etag = live.etag ?? options.ifNoneMatch ?? null;

    if (resp.status === 304) {
      return {
        status: 304,
        notModified: true,
        data: null,
        etag,
        live,
        quota,
        latencyMs,
      };
    }

    const text = await resp.text();
    const body: unknown = text.length === 0 ? null : safeJsonParse(text);

    if (resp.status === 202) {
      throw errorForStatus(resp.status, body, path, quota, resp.headers.get('Retry-After'));
    }

    if (resp.ok) {
      return {
        status: 200,
        notModified: false,
        data: body as T,
        etag,
        live,
        quota,
        latencyMs,
      };
    }

    if (resp.status >= 500 && attempt < GET_RETRIES) {
      lastError = new StatApiError(resp.status, body, path);
      continue;
    }
    throw errorForStatus(resp.status, body, path, quota);
  }

  throw lastError ?? new StatApiError(0, null, path, `stat-api request failed on ${path}`);
}

/** Parse `X-Live-*` and `ETag` headers returned by live-capable endpoints. */
export function parseLiveHeaders(headers: Headers): LiveHeaders {
  return {
    status: headers.get('X-Live-Status'),
    revision: headerInt(headers.get('X-Live-Revision')),
    pollAfterMs: headerInt(headers.get('X-Live-Poll-After')),
    updatedAt: headers.get('X-Live-Updated-At'),
    etag: headers.get('ETag'),
  };
}

/** Parse the `X-Quota-*` headers. Returns null when none are present. */
export function parseQuota(headers: Headers): Quota | null {
  const limit = headers.get('X-Quota-Limit');
  const used = headers.get('X-Quota-Used');
  const remaining = headers.get('X-Quota-Remaining');
  const charged = headers.get('X-Quota-Charged');
  const grace = headers.get('X-Quota-Grace');
  const graceExpiresAt = headers.get('X-Quota-Grace-Expires-At');
  if (
    limit === null &&
    used === null &&
    remaining === null &&
    charged === null &&
    grace === null &&
    graceExpiresAt === null
  ) {
    return null;
  }
  const base: {
    limit: number | null;
    used: number | null;
    remaining: number | null;
    charged?: number | null;
    grace?: string | null;
    graceExpiresAt?: string | null;
  } = {
    limit: headerInt(limit),
    used: headerInt(used),
    remaining: headerInt(remaining),
  };
  if (charged !== null) base.charged = headerInt(charged);
  if (grace !== null) base.grace = grace;
  if (graceExpiresAt !== null) base.graceExpiresAt = graceExpiresAt;
  return base;
}

/**
 * Serialize a flat params object into a URL query string.
 * - undefined / null values are omitted.
 * - Numbers, booleans, strings are stringified via `String()`.
 * - Returns '' when nothing survives, so callers concatenate unconditionally.
 */
export function toQueryString(params: Record<string, unknown> | undefined): string {
  if (!params) return '';
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null) continue;
    search.append(key, String(value));
  }
  const s = search.toString();
  return s.length === 0 ? '' : `?${s}`;
}

// ---------- internals ----------

function backoffMs(attempt: number): number {
  const base = attempt === 1 ? 250 : 1000;
  return base + Math.floor(Math.random() * base * 0.25);
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function safeJsonParse(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

function headerInt(value: string | null): number | null {
  if (value === null) return null;
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
}

function errMessage(err: unknown): string {
  return err instanceof Error ? err.message : String(err);
}

/** Read an env var without assuming a Node global type is in scope (the SDK
 *  runs under Node, Bun, Deno, and edge runtimes). */
function envVar(name: string): string | undefined {
  const env = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process
    ?.env;
  return env?.[name];
}
