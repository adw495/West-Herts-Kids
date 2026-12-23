// Which guides are due a re-check, oldest first, plus prices in guides that don't match our own listings.
// Listings have their own schedule (due-report.mjs); without this, guides quietly go out of date.
//
//   npm run check:guides              → markdown report
//   npm run check:guides -- --json    → JSON (for the weekly scheduled task, which re-checks the top two)
//
// "Last checked" is `checked`, else `updated`, else `date` in the guide's front matter. Weekly round-ups and
// guides for a season that has finished are left out. Read-only: it never edits anything.
import fs from 'node:fs';

const posts = new URL('../src/content/posts/', import.meta.url);
const listings = new URL('../src/content/listings/', import.meta.url);
const read = (dir) => fs.readdirSync(dir).filter((f) => f.endsWith('.md')).map((f) => ({ id: f.slice(0, -3), text: fs.readFileSync(new URL(f, dir), 'utf8') }));
const front = (t) => t.split(/^---$/m)[1] || '';
const get = (t, k) => front(t).match(new RegExp(`^${k}:\\s*['"]?([^'"\\n#]+)`, 'm'))?.[1].trim();
const prices = (t) => new Set([...t.matchAll(/£(\d+(?:\.\d+)?)/g)].map((m) => Number(m[1])));
const today = new Date();

const byId = new Map(read(listings).map((l) => [l.id, l.text]));
const guides = read(posts)
  .filter((p) => get(p.text, 'draft') !== 'true' && !/^\d{4}-\d{2}-\d{2}-whats-on$/.test(p.id) && (!/-20\d\d/.test(p.id) || p.id.includes('term-dates')))
  .map((p) => {
    const last = get(p.text, 'checked') ?? get(p.text, 'updated') ?? get(p.text, 'date');
    const mismatches = [];
    p.text.split('\n').forEach((line, i) => {
      const ids = [...new Set([...line.matchAll(/\/activities\/([a-z0-9-]+)\//g)].map((m) => m[1]))].filter((id) => byId.has(id));
      if (ids.length !== 1) return; // only lines about a single listing can be compared
      const own = prices(byId.get(ids[0]));
      const odd = [...prices(line)].filter((x) => !own.has(x));
      if (own.size && odd.length) mismatches.push({ line: i + 1, listing: ids[0], notInListing: odd.map((x) => `£${x}`) });
    });
    return { id: p.id, lastChecked: last, ageDays: Math.floor((today - new Date(last)) / 864e5), mismatches };
  })
  .sort((a, b) => b.ageDays - a.ageDays);

if (process.argv.includes('--json')) {
  console.log(JSON.stringify({ today: today.toISOString().slice(0, 10), guides }, null, 2));
} else {
  console.log(`# Guides, longest since a check first\n\n| Guide | Last checked | Days ago | Prices not in our listing |\n| --- | --- | --- | --- |`);
  for (const g of guides) console.log(`| ${g.id} | ${g.lastChecked} | ${g.ageDays} | ${g.mismatches.map((m) => `line ${m.line} ${m.listing}: ${m.notInListing.join(', ')}`).join('; ') || '–'} |`);
  console.log('\nA price that isn’t in our listing may still be right (a party package, say). It means: look at the provider’s page.');
}
