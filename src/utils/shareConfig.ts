import type { PlaygroundToolSlug } from '../playground/toolsMeta';

const MAX_ENCODED_LENGTH = 2400;

interface EncodedPayload<T> {
  v: 1;
  t: PlaygroundToolSlug;
  d: T;
}

export type DecodeResult<T> =
  | { ok: true; tool: PlaygroundToolSlug; data: Partial<T> }
  | { ok: false; error: string };

function toBase64Url(input: string): string {
  const bytes = new TextEncoder().encode(input);
  let binary = '';
  for (const b of bytes) binary += String.fromCharCode(b);
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(input: string): string {
  const padded = input.replace(/-/g, '+').replace(/_/g, '/');
  const padLen = (4 - (padded.length % 4)) % 4;
  const binary = atob(padded + '='.repeat(padLen));
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

/**
 * Encodes a Playground tool configuration into a compact, URL-safe token.
 */
export function encodeShareConfig<T>(tool: PlaygroundToolSlug, data: T): string {
  const payload: EncodedPayload<T> = { v: 1, t: tool, d: data };
  return toBase64Url(JSON.stringify(payload));
}

/**
 * Builds a complete shareable URL targeting `/playground/:tool?cfg=...`.
 */
export function buildShareUrl<T>(tool: PlaygroundToolSlug, data: T): string {
  const token = encodeShareConfig(tool, data);
  const origin = typeof window !== 'undefined' ? window.location.origin : '';
  return `${origin}/playground/${tool}?cfg=${token}`;
}

/**
 * Safely decodes and validates a shared configuration token against expected tool.
 */
export function decodeShareConfig<T extends Record<string, unknown>>(
  token: string,
  expectedTool: PlaygroundToolSlug
): DecodeResult<T> {
  if (!token || token.length > MAX_ENCODED_LENGTH) {
    return { ok: false, error: 'Share link is invalid or too long.' };
  }

  try {
    const parsed = JSON.parse(fromBase64Url(token)) as Partial<EncodedPayload<T>>;
    if (!parsed || typeof parsed !== 'object') {
      return { ok: false, error: 'Shared configuration data is corrupted.' };
    }
    if (parsed.v !== 1 || typeof parsed.t !== 'string') {
      return { ok: false, error: 'Unsupported shared configuration format.' };
    }
    if (parsed.t !== expectedTool) {
      return { ok: false, error: 'This link belongs to a different Playground tool.' };
    }
    if (!parsed.d || typeof parsed.d !== 'object' || Array.isArray(parsed.d)) {
      return { ok: false, error: 'Shared configuration settings are incomplete.' };
    }
    return { ok: true, tool: parsed.t, data: parsed.d };
  } catch {
    return { ok: false, error: 'Unable to decode the shared configuration link.' };
  }
}

/**
 * Filters an imported partial config so only keys that exist in `defaults`
 * with matching primitive/array types are accepted.
 */
export function sanitizeImportedConfig<T extends object>(
  defaults: T,
  incoming: Partial<Record<string, unknown>>
): T {
  const result = { ...defaults } as Record<string, unknown>;
  const base = defaults as Record<string, unknown>;
  for (const key of Object.keys(base)) {
    if (!(key in incoming)) continue;
    const expected = base[key];
    const candidate = incoming[key];
    if (Array.isArray(expected)) {
      if (Array.isArray(candidate) && candidate.length > 0 && candidate.length <= 10) {
        result[key] = candidate;
      }
    } else if (typeof candidate === typeof expected) {
      if (typeof candidate === 'number' && !Number.isFinite(candidate)) continue;
      result[key] = candidate;
    }
  }
  return result as T;
}
