import assert from 'node:assert/strict';
import test from 'node:test';
import {
  createSlug,
  formatBookmark,
  loadBookmarks,
  normalizeUrl,
} from '../src/lib/bookmarks.ts';

test('normalizes a URL with or without https to the same value', () => {
  assert.equal(normalizeUrl('example.com/path'), normalizeUrl('https://example.com/path'));
});

test('recovers from empty, corrupted, legacy, and non-array storage', () => {
  for (const value of [null, '', '{broken json', JSON.stringify(['https://example.com']), '{}']) {
    assert.deepEqual(loadBookmarks(value), []);
  }
});

test('drops malformed entries and normalizes valid stored bookmarks', () => {
  const stored = JSON.stringify([
    { url: 'example.com', slug: 'mona-7fk2' },
    { url: 'javascript://example.com', slug: 'mona-evil' },
    { url: 'https://example.com', slug: 'invalid slug' },
  ]);
  assert.deepEqual(loadBookmarks(stored), [
    { url: 'https://example.com/', slug: 'mona-7fk2' },
  ]);
});

test('formats a bookmark with the exact visible separator', () => {
  assert.equal(
    formatBookmark({ url: 'https://example.com/', slug: 'mona-7fk2' }),
    'https://example.com/ :: mona-7fk2',
  );
});

test('generates a base62 slug and avoids collisions', () => {
  assert.equal(createSlug(['mona-10'], 62), 'mona-11');
});
