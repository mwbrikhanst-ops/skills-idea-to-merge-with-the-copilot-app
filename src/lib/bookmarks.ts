export interface Bookmark {
  url: string;
  slug: string;
}

const BASE62 = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
const SLUG_PATTERN = /^mona-[0-9a-zA-Z]+$/;

export function normalizeUrl(input: string): string {
  const trimmed = input.trim();
  if (!trimmed) throw new Error('Enter a URL to save.');
  if (/^[a-z][a-z\d+.-]*:\/\//i.test(trimmed) && !/^https?:\/\//i.test(trimmed)) {
    throw new Error('Enter a valid HTTP or HTTPS URL.');
  }

  const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  const url = new URL(candidate);
  if ((url.protocol !== 'http:' && url.protocol !== 'https:') || !url.hostname) {
    throw new Error('Enter a valid HTTP or HTTPS URL.');
  }

  return url.toString();
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function loadBookmarks(serialized: string | null): Bookmark[] {
  if (!serialized) return [];

  let parsed: unknown;
  try {
    parsed = JSON.parse(serialized);
  } catch {
    return [];
  }
  if (!Array.isArray(parsed)) return [];

  const bookmarks: Bookmark[] = [];
  for (const value of parsed) {
    if (!isRecord(value) || typeof value.url !== 'string' ||
        typeof value.slug !== 'string' || !SLUG_PATTERN.test(value.slug)) {
      continue;
    }

    try {
      bookmarks.push({ url: normalizeUrl(value.url), slug: value.slug });
    } catch {
      // Invalid stored URLs are discarded instead of reaching the renderer.
    }
  }
  return bookmarks;
}

function toBase62(value: number): string {
  let remaining = Math.max(0, Math.floor(value));
  let encoded = '';
  do {
    encoded = BASE62[remaining % BASE62.length] + encoded;
    remaining = Math.floor(remaining / BASE62.length);
  } while (remaining > 0);
  return encoded;
}

export function createSlug(existingSlugs: readonly string[], seed = Date.now()): string {
  const existing = new Set(existingSlugs);
  let counter = Math.max(0, Math.floor(seed));
  let slug = `mona-${toBase62(counter)}`;
  while (existing.has(slug)) {
    slug = `mona-${toBase62(++counter)}`;
  }
  return slug;
}

export function formatBookmark(bookmark: Bookmark): string {
  return `${bookmark.url} :: ${bookmark.slug}`;
}
