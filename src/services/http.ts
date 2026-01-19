import { loadSession } from './session';

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE';

export class ApiError extends Error {
  status: number;
  details?: unknown;

  constructor(message: string, status: number, details?: unknown) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.details = details;
  }
}

const DEFAULT_BASE_URL = 'http://localhost:8080';

export function getApiBaseUrl(): string {
  const fromEnv = (import.meta as any)?.env?.VITE_API_BASE_URL as string | undefined;
  if (fromEnv && fromEnv.trim().length > 0) {
    const normalized = fromEnv.trim().replace(/\/$/, '');
    // If you're running the frontend via Vite (dev/preview) and point to localhost:8080,
    // you'll hit CORS. Prefer same-origin so Vite proxy can kick in.
    if ((import.meta as any)?.env?.DEV && /^https?:\/\/(localhost|127\.0\.0\.1):8080$/.test(normalized)) {
      return '';
    }
    return normalized;
  }

  // Default to same-origin. In dev/preview this works with Vite proxy; in production you can
  // set VITE_API_BASE_URL to your backend origin if you aren't serving behind a reverse-proxy.
  return '';
}

export async function httpJson<T>(
  path: string,
  {
    method = 'GET',
    body,
    userId,
    headers,
    signal,
  }: {
    method?: HttpMethod;
    body?: unknown;
    userId?: number | null;
    headers?: Record<string, string>;
    signal?: AbortSignal;
  } = {},
): Promise<T> {
  const url = `${getApiBaseUrl()}${path.startsWith('/') ? '' : '/'}${path}`;
  const sessionUserId = userId === undefined ? loadSession()?.id : userId;
  const res = await fetch(url, {
    method,
    headers: {
      Accept: 'application/json',
      ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
      ...(sessionUserId != null ? { 'X-user-id': String(sessionUserId) } : {}),
      ...(headers ?? {}),
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
    signal,
  });

  const contentType = res.headers.get('content-type') ?? '';
  const isJson = contentType.includes('application/json');

  if (!res.ok) {
    let details: unknown = undefined;
    let message = `Request failed (${res.status})`;
    try {
      if (isJson) {
        details = await res.json();
        if (typeof (details as any)?.message === 'string') message = (details as any).message;
      } else {
        const text = await res.text();
        if (text) message = text;
      }
    } catch {
      // ignore
    }
    throw new ApiError(message, res.status, details);
  }

  if (res.status === 204) return undefined as T;
  return (isJson ? await res.json() : (await res.text() as unknown)) as T;
}

