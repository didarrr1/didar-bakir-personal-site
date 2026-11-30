// Automated static checks on src/ (the uploaded website) and on build/content. Run: npm run check
// Exit code 1 if any check fails. Prints one line per check, so the output can be pasted as evidence.
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const SRC = join(ROOT, 'src');
const LANGS = ['kk', 'ru', 'en'];
const SECTIONS = ['intro', 'education', 'subjects', 'activities', 'projects', 'plans', 'contact', 'privacy'];
let failed = 0;
const check = (id, name, ok, detail = '') => {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${id}  ${name}${detail ? '  - ' + detail : ''}`);
  if (!ok) failed++;
};

const walk = (d) => readdirSync(d).flatMap((n) => (statSync(join(d, n)).isDirectory() ? walk(join(d, n)) : [join(d, n)]));
const files = walk(SRC);
const html = files.filter((f) => f.endsWith('.html'));
const rel = (f) => f.slice(SRC.length + 1).replace(/\\/g, '/');
const read = (f) => readFileSync(f, 'utf8');

check('A-01', 'site has 14 HTML files (root, 404, 4 pages x 3 languages)', html.length === 14, `${html.length} found`);

const bad = { charset: [], viewport: [], title: [], lang: [], testid: [], menu: [], alt: [], http: [], links: [] };
const sectionsSeen = new Set();
for (const f of html) {
  const s = read(f);
  const r = rel(f);
  const folder = r.split('/')[0];
  if (!/<meta charset="utf-8">/i.test(s)) bad.charset.push(r);
  if (!/<meta name="viewport" content="width=device-width, initial-scale=1">/.test(s)) bad.viewport.push(r);
  const title = (s.match(/<title>([^<]*)<\/title>/) || [])[1] || '';
  if (title.trim().length < 5) bad.title.push(r);
  const lang = (s.match(/<html lang="([a-z]+)"/) || [])[1];
  if (LANGS.includes(folder) ? lang !== folder : lang !== 'en') bad.lang.push(`${r}=${lang}`);
  for (const l of LANGS) if (!s.includes(`data-testid="lang-${l}"`)) bad.testid.push(`${r}:lang-${l}`);
  if (LANGS.includes(folder) && !s.includes('data-testid="menu"')) bad.menu.push(r);
  for (const img of s.match(/<img\b[^>]*>/g) || []) if (!/\balt="[^"]+"/.test(img)) bad.alt.push(r);
  if (/(src|href)="http:\/\//.test(s)) bad.http.push(r);
  for (const m of s.matchAll(/data-section="([a-z]+)"/g)) sectionsSeen.add(m[1]);
  for (const m of s.matchAll(/(?:href|src)="([^"#?]+)(?:[?#][^"]*)?"/g)) {
    const u = m[1];
    if (/^(https:|mailto:)/.test(u)) continue;
    if (!existsSync(u.startsWith("/") ? join(SRC, u) : resolve(dirname(f), u))) bad.links.push(`${r} -> ${u}`);
  }
}
check('A-02', 'every page declares <meta charset="utf-8">', !bad.charset.length, bad.charset.join(', '));
check('A-03', 'every page has the viewport meta tag', !bad.viewport.length, bad.viewport.join(', '));
check('A-04', 'every page has a meaningful <title>', !bad.title.length, bad.title.join(', '));
check('A-05', '<html lang> matches the language folder (kk/ru/en)', !bad.lang.length, bad.lang.join(', '));
check('A-06', 'language buttons data-testid lang-kk/ru/en on every page', !bad.testid.length, bad.testid.join(', '));
check('A-07', 'mobile menu button data-testid="menu" on every language page', !bad.menu.length, bad.menu.join(', '));
check('A-08', `all data-section markers present (${SECTIONS.join(', ')})`, SECTIONS.every((x) => sectionsSeen.has(x)), SECTIONS.filter((x) => !sectionsSeen.has(x)).join(', '));
check('A-09', 'every <img> has non-empty alt text', !bad.alt.length, bad.alt.join(', ') || 'no images on the site');
check('A-10', 'no insecure http:// assets or links', !bad.http.length, bad.http.join(', '));
check('A-11', 'all internal links and assets resolve to existing files', !bad.links.length, bad.links.slice(0, 5).join(', '));

// R-08 (agentic review): each page carries its own markers exactly once
const expected = { index: ['intro', 'activities', 'plans'], education: ['education', 'subjects'], experience: ['activities', 'projects'], contact: ['contact', 'privacy'] };
const markerErr = [];
for (const f of html) {
  const [folder, name] = rel(f).split('/');
  if (!LANGS.includes(folder)) continue;
  const found = [...read(f).matchAll(/data-section="([a-z]+)"/g)].map((m) => m[1]);
  const want = expected[name.replace('.html', '')];
  if (found.slice().sort().join() !== want.slice().sort().join()) markerErr.push(`${rel(f)}: ${found.join('/')}`);
}
check('A-18', 'CSS/JS links carry a content-hash version (?v=) to defeat stale caches (D-04)', html.every((f) => !/(href|src)="[^"]*assets\/[a-z-]+\.(css|js)"/.test(read(f))));
check('A-19', 'meta CSP has no frame-ancestors (ignored in <meta>, causes a console error; sent as HTTP header instead)', html.every((f) => !/http-equiv="Content-Security-Policy" content="[^"]*frame-ancestors/.test(read(f))));
check('A-17', 'each page has its expected data-section markers, each exactly once', !markerErr.length, markerErr.slice(0, 3).join('; '));

// content files: same structure in all three languages
const content = Object.fromEntries(LANGS.map((l) => [l, JSON.parse(readFileSync(join(ROOT, 'build/content', `${l}.json`), 'utf8'))]));
const shape = (o, p = '') => (o && typeof o === 'object' ? Object.entries(o).flatMap(([k, v]) => (Array.isArray(v) ? [`${p}${k}[${v.length}]`] : shape(v, `${p}${k}.`))) : [p.slice(0, -1)]);
const ref = shape(content.en).sort().join('\n');
const diff = LANGS.filter((l) => shape(content[l]).sort().join('\n') !== ref);
check('A-12', 'kk/ru/en content files have identical keys and list lengths', !diff.length, diff.join(', '));

const kk = html.filter((f) => rel(f).startsWith('kk/')).map(read).join('');
check('A-13', 'Kazakh pages contain Kazakh-specific letters (UTF-8 intact)', /[әғқңөұүһі]/.test(kk));

const all = files.filter((f) => /\.(html|js|css|json)$/.test(f)).map(read).join('\n');
check('A-14', 'no phone number pattern published (+7 / 8 7xx)', !/(\+7|\b8)[\s(-]*7\d{2}[\s)-]*\d{3}/.test(all));
check('A-15', 'Content-Security-Policy meta on every language page', html.filter((f) => !read(f).includes('Content-Security-Policy')).length === 0);
check('A-16', 'no external scripts (script src is local only)', !/<script[^>]+src="https?:/.test(all));

console.log(`\n${failed ? failed + ' check(s) FAILED' : 'all checks passed'} (${new Date().toISOString().slice(0, 10)}, ${html.length} HTML files)`);
process.exit(failed ? 1 : 0);
