// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import fs from 'node:fs';

// Pages marked noindex must stay out of the sitemap too, or search engines get mixed signals.
const NOINDEX_PATHS = ['/advertise/', '/newsletter/thanks/', '/list-your-activity/thanks/', '/404/'];

// Town pages with fewer than MIN_TO_INDEX_TOWN published listings are noindex (see src/lib/listings.ts).
// Work out which ones those are from the listing files, so the sitemap matches automatically.
const MIN_TO_INDEX_TOWN = 2;
function thinTownPaths() {
  const dir = new URL('./src/content/listings/', import.meta.url);
  const counts = {};
  for (const f of fs.readdirSync(dir).filter((n) => n.endsWith('.md'))) {
    const fm = fs.readFileSync(new URL(f, dir), 'utf8').split(/^---$/m)[1] || '';
    if (/^draft:\s*true\b/m.test(fm)) continue;
    const inline = fm.match(/^towns:\s*\[([^\]]*)\]/m);
    const block = fm.match(/^towns:\s*\n((?:\s*-\s*.+\n?)+)/m);
    const towns = inline
      ? inline[1].split(',')
      : block
        ? block[1].split('\n').map((l) => l.replace(/^\s*-\s*/, ''))
        : [];
    for (const t of towns.map((x) => x.trim().replace(/['"]/g, '')).filter(Boolean)) counts[t] = (counts[t] || 0) + 1;
  }
  return Object.entries(counts).filter(([, n]) => n < MIN_TO_INDEX_TOWN).map(([t]) => `/towns/${t}/`);
}
// Town x activity pages with 2 listings exist but are noindex (MIN_TO_INDEX_COMBO = 3 in src/lib/listings.ts).
const MIN_TO_INDEX_COMBO = 3;
function thinComboPaths() {
  const dir = new URL('./src/content/listings/', import.meta.url);
  const list = (fm, key) => {
    const inline = fm.match(new RegExp(`^${key}:\\s*\\[([^\\]]*)\\]`, 'm'));
    const block = fm.match(new RegExp(`^${key}:\\s*\\n((?:\\s*-\\s*.+\\n?)+)`, 'm'));
    const raw = inline ? inline[1].split(',') : block ? block[1].split('\n').map((l) => l.replace(/^\s*-\s*/, '')) : [];
    return raw.map((x) => x.trim().replace(/['"]/g, '')).filter(Boolean);
  };
  const counts = {};
  for (const f of fs.readdirSync(dir).filter((n) => n.endsWith('.md'))) {
    const fm = fs.readFileSync(new URL(f, dir), 'utf8').split(/^---$/m)[1] || '';
    if (/^draft:\s*true\b/m.test(fm)) continue;
    for (const t of list(fm, 'towns')) for (const c of list(fm, 'categories')) counts[`/towns/${t}/${c}/`] = (counts[`/towns/${t}/${c}/`] || 0) + 1;
  }
  return Object.entries(counts).filter(([, n]) => n < MIN_TO_INDEX_COMBO).map(([p]) => p);
}
// The newest weekly round-up is a copy of /whats-on/this-weekend/ (its canonical), so only that page goes in the sitemap.
function newestWeeklyPath() {
  const dir = new URL('./src/content/posts/', import.meta.url);
  const ids = fs.readdirSync(dir).filter((n) => /^\d{4}-\d{2}-\d{2}-whats-on\.md$/.test(n) && !/^draft:\s*true\b/m.test(fs.readFileSync(new URL(n, dir), 'utf8').split(/^---$/m)[1] || ''));
  const newest = ids.sort().at(-1);
  return newest ? [`/whats-on/${newest.replace(/\.md$/, '')}/`] : [];
}
const EXCLUDE = new Set([...NOINDEX_PATHS, ...thinTownPaths(), ...thinComboPaths(), ...newestWeeklyPath()]);

// <lastmod> for guides (updated ?? date) and listings (verified): real content dates, never the build time.
function lastmods() {
  const out = {};
  const read = (dir, prefix, keys) => {
    const d = new URL(dir, import.meta.url);
    for (const f of fs.readdirSync(d).filter((n) => n.endsWith('.md'))) {
      const fm = fs.readFileSync(new URL(f, d), 'utf8').split(/^---$/m)[1] || '';
      for (const k of keys) {
        const m = fm.match(new RegExp(`^${k}:\\s*['"]?(\\d{4}-\\d{2}-\\d{2})`, 'm'));
        if (m) { out[`${prefix}${f.replace(/\.md$/, '')}/`] = m[1]; break; }
      }
    }
  };
  read('./src/content/posts/', '/whats-on/', ['updated', 'date']);
  read('./src/content/listings/', '/activities/', ['verified', 'lastChanged']);
  return out;
}
const LASTMOD = lastmods();

export default defineConfig({
  site: 'https://westhertskids.co.uk', // keep in step with SITE.url in src/site.config.ts
  trailingSlash: 'always',
  integrations: [sitemap({
    filter: (page) => !EXCLUDE.has(new URL(page).pathname),
    serialize: (item) => {
      const d = LASTMOD[new URL(item.url).pathname];
      return d ? { ...item, lastmod: new Date(`${d}T12:00:00Z`).toISOString() } : item;
    },
  })],
});
