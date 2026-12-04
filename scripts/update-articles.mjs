#!/usr/bin/env node
// Rewrites the block between <!-- ARTICLES:START --> and <!-- ARTICLES:END --> in README.md
// with the newest posts from an RSS 2.0 or Atom feed. No dependencies; needs Node 18+.
//
//   ARTICLES_FEED_URL=https://example.com/feed.xml node scripts/update-articles.mjs
//
// Optional: ARTICLES_LIMIT (default 5).

import { readFile, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

const START = '<!-- ARTICLES:START -->';
const END = '<!-- ARTICLES:END -->';

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };

function decode(text) {
  return text
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/<[^>]+>/g, '')
    .replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (match, code) => {
      if (code[0] !== '#') return ENTITIES[code.toLowerCase()] ?? match;
      const point = code[1].toLowerCase() === 'x' ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10);
      return point > 0 && point <= 0x10ffff ? String.fromCodePoint(point) : '';
    })
    .replace(/\s+/g, ' ')
    .trim();
}

const tag = (xml, name) => xml.match(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`, 'i'))?.[1] ?? '';

function atomLink(entry) {
  const links = [...entry.matchAll(/<link\b[^>]*>/gi)].map((m) => m[0]);
  const pick = links.find((l) => /rel=["']alternate["']/i.test(l)) ?? links.find((l) => !/rel=/i.test(l)) ?? links[0];
  return pick?.match(/href=["']([^"']+)["']/i)?.[1] ?? '';
}

/** Parses RSS <item> or Atom <entry> elements into { title, url, date }, newest first. */
export function parseFeed(xml) {
  const blocks = [...xml.matchAll(/<(item|entry)(?:\s[^>]*)?>([\s\S]*?)<\/\1>/gi)];
  const posts = [];
  for (const [, kind, body] of blocks) {
    const title = decode(tag(body, 'title'));
    const rawUrl = kind.toLowerCase() === 'item' ? decode(tag(body, 'link')) : decode(atomLink(body));
    const rawDate = decode(tag(body, 'pubDate') || tag(body, 'published') || tag(body, 'updated') || tag(body, 'dc:date'));

    // Feed content is untrusted: only keep absolute http(s) links.
    let url;
    try {
      url = new URL(rawUrl);
    } catch {
      continue;
    }
    if (!title || !/^https?:$/.test(url.protocol)) continue;

    const time = Date.parse(rawDate);
    posts.push({ title, url: url.href, date: Number.isNaN(time) ? null : new Date(time) });
  }
  return posts.sort((a, b) => (b.date?.getTime() ?? 0) - (a.date?.getTime() ?? 0));
}

const escapeMarkdown = (s) => s.replace(/[\\`*_{}[\]<>|#]/g, '\\$&');
const escapeUrl = (s) => s.replace(/[()\s]/g, (c) => encodeURIComponent(c));
const formatDate = (d) => d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC' });

export function renderList(posts) {
  return posts
    .map((p) => `- [${escapeMarkdown(p.title)}](${escapeUrl(p.url)})${p.date ? ` <sub>${formatDate(p.date)}</sub>` : ''}`)
    .join('\n');
}

export function replaceBlock(readme, list) {
  const from = readme.indexOf(START);
  const to = readme.indexOf(END);
  if (from === -1 || to === -1 || to < from) throw new Error(`README.md must contain ${START} followed by ${END}`);
  return `${readme.slice(0, from + START.length)}\n${list}\n${readme.slice(to)}`;
}

async function main() {
  const feedUrl = process.env.ARTICLES_FEED_URL?.trim();
  if (!feedUrl) {
    console.log('ARTICLES_FEED_URL is not set; nothing to do.');
    return;
  }
  if (!/^https?:\/\//i.test(feedUrl)) throw new Error('ARTICLES_FEED_URL must start with http:// or https://');

  const limit = Math.max(1, Number.parseInt(process.env.ARTICLES_LIMIT ?? '5', 10) || 5);
  const response = await fetch(feedUrl, {
    headers: { accept: 'application/rss+xml, application/atom+xml, application/xml, text/xml', 'user-agent': 'profile-readme-articles' },
    signal: AbortSignal.timeout(20_000),
  });
  if (!response.ok) throw new Error(`Feed request failed: ${response.status} ${response.statusText}`);

  const posts = parseFeed(await response.text()).slice(0, limit);
  if (posts.length === 0) {
    // Keep whatever is in the README rather than replacing it with an empty list.
    console.log('The feed has no usable entries; README.md left unchanged.');
    return;
  }

  const readmePath = new URL('../README.md', import.meta.url);
  const readme = await readFile(readmePath, 'utf8');
  const next = replaceBlock(readme, renderList(posts));
  if (next === readme) {
    console.log('Articles are already up to date.');
    return;
  }
  await writeFile(readmePath, next);
  console.log(`Wrote ${posts.length} article(s) to README.md.`);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  main().catch((error) => {
    console.error(error.message);
    process.exit(1);
  });
}
