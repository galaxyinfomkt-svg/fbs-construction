/**
 * Gate for written town pages (data/local/<service>/<city>.json).
 * Usage: node scripts/check-written.mjs three-season-rooms/burlington [...]
 *        node scripts/check-written.mjs three-season-rooms        (every town of the service)
 *
 * Fails when a page shares more than 10% of its 5-word runs with any other
 * written page, repeats a meta description, or misses a field the page needs.
 * Town and service names are masked, so swapping the name does not help.
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.join(process.cwd(), 'data', 'local');
const files = fs
  .readdirSync(ROOT, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .flatMap((d) => fs.readdirSync(path.join(ROOT, d.name)).map((f) => `${d.name}/${f.replace(/\.json$/, '')}`));

const text = (d) =>
  [d.answer, ...d.sections.flatMap((s) => [s.heading, ...s.paragraphs]), ...(d.faqs ?? []).flatMap((f) => [f.question, f.answer])]
    .join(' ')
    .replace(/\]\([^)]*\)/g, ' ');

function load(key) {
  const doc = JSON.parse(fs.readFileSync(path.join(ROOT, `${key}.json`), 'utf8'));
  let t = text(doc).toLowerCase();
  for (const name of key.split('/')) t = t.split(name.replace(/^_/, '').replace(/-/g, ' ')).join(' x ');
  const w = t.match(/[a-z0-9']+/g) ?? [];
  const runs = new Set();
  for (let i = 0; i + 5 <= w.length; i++) runs.add(w.slice(i, i + 5).join(' '));
  return { key, doc, runs, words: text(doc).split(/\s+/).length };
}

const wanted = process.argv.slice(2).flatMap((a) => (a.includes('/') ? [a] : files.filter((f) => f.startsWith(`${a}/`))));
if (!wanted.length) {
  console.error('nothing to check: pass <service> or <service>/<city>');
  process.exit(1);
}
const all = files.map(load);
let bad = 0;
for (const key of wanted) {
  const page = all.find((p) => p.key === key);
  const errors = [];
  if (!page) errors.push('file not found');
  else {
    if (!page.doc.meta || page.doc.meta.length > 155) errors.push(`meta missing or over 155 characters (${page.doc.meta?.length})`);
    if (page.words < 450) errors.push(`only ${page.words} words`);
    if ((page.doc.faqs ?? []).length < 3) errors.push('needs 3+ faqs');
    if (/\$\s?\d/.test(text(page.doc))) errors.push('contains a price');
    let worst = { share: 0, key: '' };
    for (const other of all) {
      if (other.key === key) continue;
      let n = 0;
      for (const r of page.runs) if (other.runs.has(r)) n++;
      if (n / page.runs.size > worst.share) worst = { share: n / page.runs.size, key: other.key };
      if (other.doc.meta === page.doc.meta) errors.push(`meta repeated from ${other.key}`);
    }
    if (worst.share > 0.1) errors.push(`${Math.round(worst.share * 100)}% in common with ${worst.key}`);
    console.log(`${key}: ${page.words} words, closest page ${worst.key} (${(worst.share * 100).toFixed(1)}%)`);
  }
  for (const e of errors) console.log(`  PROBLEM: ${e}`);
  bad += errors.length;
}
process.exit(bad ? 1 : 0);
