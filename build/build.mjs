// Static site generator (no dependencies): build/content/*.json + templates below -> src/{kk,ru,en}/*.html
// Run from the repository root: npm run build    Output folder src/ is what gets uploaded to InfinityFree htdocs/.
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, existsSync, readdirSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

process.chdir(fileURLToPath(new URL('.', import.meta.url))); // paths below are relative to build/
const OUT = '../src'; // the website exactly as uploaded to InfinityFree htdocs/
// D-04: cache busting. Asset URLs carry a content hash, so a changed CSS/JS file always gets a new URL.
const ver = (f) => createHash('sha256').update(readFileSync(`assets/${f}`)).digest('hex').slice(0, 8);
const V = { css: ver('style.css'), js: ver('site.js'), redirect: ver('lang-redirect.js'), avatar: ver('avatar.svg'), favicon: ver('favicon.svg') };

const LANGS = ['kk', 'ru', 'en'];
const PAGES = ['index', 'education', 'experience', 'contact'];
const common = JSON.parse(readFileSync('content/common.json', 'utf8'));
const t = Object.fromEntries(LANGS.map((l) => [l, JSON.parse(readFileSync(`content/${l}.json`, 'utf8'))]));

// Every text value is escaped; content JSON can never inject markup.
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const file = (page) => `${page}.html`;

function header(lang, page) {
  const c = t[lang];
  const nav = PAGES.map((p) => `<li><a href="${file(p)}"${p === page ? ' aria-current="page"' : ''}>${esc(c.nav[p])}</a></li>`).join('');
  const switcher = LANGS.map((l) => l === lang
    ? `<li><a class="lang-current" href="${file(page)}" aria-current="true" data-testid="lang-${l}" hreflang="${l}" lang="${l}" title="${esc(t[l].langName)}">${l.toUpperCase()}</a></li>`
    : `<li><a href="../${l}/${file(page)}" data-testid="lang-${l}" hreflang="${l}" lang="${l}" title="${esc(t[l].langName)}">${l.toUpperCase()}</a></li>`).join('');
  return `<a class="skip" href="#main">${esc(c.ui.skip)}</a>
<header class="site-header">
  <div class="wrap header-row">
    <a class="brand" href="index.html">${esc(c.name)}</a>
    <button class="menu-btn" type="button" data-testid="menu" aria-expanded="false" aria-controls="site-nav">${esc(c.ui.menu)}</button>
    <nav id="site-nav" class="site-nav" aria-label="${esc(c.ui.mainNav)}">
      <ul class="nav-list">${nav}</ul>
      <ul class="lang-list" aria-label="${esc(c.ui.language)}">${switcher}</ul>
    </nav>
  </div>
</header>`;
}

function footer(lang) {
  const c = t[lang];
  return `<footer class="site-footer"><div class="wrap">
  <p>© 2026 ${esc(c.name)} · ${esc(c.ui.footer)}</p>
  <p><a href="contact.html#privacy">${esc(c.ui.privacyLink)}</a></p>
</div></footer>`;
}


// Section icons (inline SVG, decorative: aria-hidden). Keyed by the h2 id.
const svg = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" focusable="false">${d}</svg>`;
const ICON = {
  about: svg('<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>'),
  interests: svg('<circle cx="5" cy="12" r="2"/><circle cx="19" cy="5" r="2"/><circle cx="19" cy="19" r="2"/><path d="M7 11l10-5M7 13l10 5"/>'),
  hobbies: svg('<path d="M9 20h6M10 20l1-6h2l1 6M8 9a4 4 0 1 1 8 0c0 2-2 3-4 3s-4-1-4-3z"/>'),
  achievements: svg('<circle cx="12" cy="9" r="5"/><path d="M8.5 13.5L7 21l5-3 5 3-1.5-7.5"/>'),
  extra: svg('<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/>'),
  plans: svg('<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>'),
  kbtu: svg('<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/>'),
  school: svg('<path d="M3 21h18M5 21V9l7-5 7 5v12M10 21v-5h4v5"/>'),
  work: svg('<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5h6v2M3 12h18"/>'),
  certs: svg('<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20l4-4 4 4M7 9h10M7 12h6"/>'),
  skills: svg('<path d="M14 6l4 4-8 8H6v-4z"/><path d="M13 7l4 4"/>'),
  projects: svg('<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13 6l-2 12"/>'),
  links: svg('<path d="M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1"/>'),
  terminal: svg('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9l3 3-3 3M12 15h5"/>'),
  clock: svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
  privacy: svg('<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>'),
};
const withIcons = (html) => html.replace(/<h2 id="([a-z]+)">/g, (m, id) => (ICON[id] ? `${m}<span class="ico" aria-hidden="true">${ICON[id]}</span>` : m));

// Schematic map of Kazakhstan (iteration 5): simplified border polygon (lon, lat), equirectangular projection,
// drawn as inline SVG - no map tiles, no third-party requests.
const KZ = [[49.0,46.4],[48.6,47.5],[47.1,47.9],[46.6,48.6],[47.3,50.0],[48.7,50.6],[50.8,51.6],[53.0,51.7],[54.6,51.0],
  [57.0,51.0],[58.5,51.0],[59.6,50.6],[61.4,50.8],[61.7,51.9],[60.0,52.0],[61.0,53.0],[60.9,53.5],[62.0,53.9],[64.0,54.0],
  [65.2,54.6],[68.2,55.0],[69.2,55.3],[71.0,54.2],[73.5,54.0],[73.6,53.6],[75.4,54.0],[76.7,54.4],[77.9,53.3],[80.0,51.0],
  [81.5,50.8],[83.4,51.0],[85.2,49.6],[86.7,49.8],[87.3,49.1],[85.8,48.4],[85.5,47.1],[83.1,47.3],[82.3,45.5],[79.9,44.9],
  [80.5,42.9],[79.3,42.4],[77.0,43.0],[75.6,42.8],[74.2,43.2],[73.4,42.5],[71.8,42.8],[70.9,42.3],[69.1,41.4],[68.0,40.8],
  [66.6,41.2],[66.0,42.0],[66.0,43.0],[64.9,43.7],[62.0,43.5],[61.0,44.4],[58.6,45.6],[56.0,45.0],[55.9,41.3],[55.0,41.6],
  [53.0,42.1],[52.5,42.8],[51.3,43.2],[50.3,44.6],[51.3,45.2],[53.0,45.3],[53.2,46.2],[51.2,47.0]];
const prj = ([lon, lat]) => [((lon - 46) * 10).toFixed(1), ((55.8 - lat) * 14).toFixed(1)];
function kzMap(lang) {
  const u = t[lang].ui;
  const d = 'M' + KZ.map((pt) => prj(pt).join(' ')).join(' L') + ' Z';
  const [ax, ay] = prj([76.9, 43.25]);
  return `<svg class="kz-map" viewBox="0 0 420 215" role="img" aria-label="${esc(u.mapAlt)}" focusable="false">
  <path class="kz-land" d="${d}"/>
  <circle class="kz-pulse" cx="${ax}" cy="${ay}" r="9"/>
  <circle class="kz-dot" cx="${ax}" cy="${ay}" r="5"/>
  <text class="kz-label" x="${(+ax - 8).toFixed(1)}" y="${(+ay - 12).toFixed(1)}" text-anchor="end">${esc(u.mapCity)}</text>
</svg>`;
}

// Interactive terminal (iteration 4). Output lines are built from the same content JSON, escaped,
// and shipped as <template> elements; site.js only copies them with textContent (no innerHTML of user input).
function terminal(lang) {
  const c = t[lang], h = c.pages.index, ed = c.pages.education, ex = c.pages.experience, u = c.ui;
  const out = {
    whoami: [c.name, h.eyebrow, h.status],
    education: [ed.uni, ed.major, ed.years, common.school ? common.school[lang] : ''].filter(Boolean),
    skills: c.skills.map((s) => `${s.area}: ${s.items}`),
    experience: [`${ex.jobTitle} (${ex.jobMeta})`, ...ex.certs],
    hobbies: [h.hobbies.join(', '), ...h.achievements],
    contact: [common.email, ...common.links.map((l) => `${l.label}: ${l.url}`)],
    help: [u.termHelp, ...Object.entries(u.termCommands).map(([k, v]) => `  ${k.padEnd(11)} ${v}`)],
  };
  const lines = (cmd) => out[cmd].map((x) => `<p>${esc(x)}</p>`).join('');
  const cmds = Object.keys(u.termCommands);
  return `<div class="bento">
<section class="card terminal-card reveal" aria-labelledby="terminal"><h2 id="terminal">${esc(u.termTitle)}</h2>
  <p class="muted term-hint">${esc(u.termHint)}</p>
  <div class="terminal">
    <div class="term-bar" aria-hidden="true"><span></span><span></span><span></span><b>didar@kbtu:~</b></div>
    <div class="term-buttons">${cmds.filter((k) => k !== 'clear').map((k) => `<button type="button" class="term-cmd" data-cmd="${k}">${k}</button>`).join('')}</div>
    <div class="term-screen" id="term-out" role="log" aria-live="polite" aria-label="${esc(u.termSent)}" tabindex="0">
      <div class="term-block"><p class="term-prompt">$ whoami</p>${lines('whoami')}</div>
    </div>
    <form class="term-form" id="term-form" data-unknown="${esc(u.termUnknown)}">
      <label class="sr-only" for="term-in">${esc(u.termInput)}</label>
      <span class="term-ps" aria-hidden="true">$</span>
      <input id="term-in" name="cmd" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="40" placeholder="help">
      <button type="submit" class="term-run">${esc(u.termRun)}</button>
    </form>
  </div>
  ${Object.keys(out).map((k) => `<template data-cmd="${k}">${lines(k)}</template>`).join('')}
</section>
<section class="card clock-card reveal" aria-labelledby="clock"><h2 id="clock">${esc(u.clockTitle)}</h2>
  <p class="clock-time"><time id="clock-time" data-offset-minutes="300">UTC+5</time></p>
  <p class="clock-city">${esc(u.clockCity)} · ${esc(u.clockTz)}</p>
  ${kzMap(lang)}
</section>
</div>`;
}
const list = (items) => `<ul class="bullets">${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`;
const extLink = (href, text, lang) => `<a href="${esc(href)}" rel="noopener noreferrer" target="_blank">${esc(text)} <span aria-hidden="true">↗</span><span class="sr-only"> (${esc(t[lang].ui.newTab)})</span></a>`;

function body(lang, page) {
  const c = t[lang];
  const p = c.pages[page];
  if (page === 'index') {
    return `<div data-section="intro">
<section class="hero reveal">
  <div class="hero-row">
    <img class="avatar" src="../assets/avatar.svg?v=${V.avatar}" width="120" height="120" alt="${esc(c.ui.avatarAlt)}">
    <div>
      <p class="eyebrow">${esc(p.eyebrow)}</p>
      <h1>${esc(c.name)}</h1>
      <p class="lead">${esc(p.lead)}</p>
      <p class="status">${esc(p.status)}</p>
    </div>
  </div>
  <p class="cta"><a class="btn" href="experience.html">${esc(p.ctaWork)}</a> <a class="btn btn-ghost" href="contact.html">${esc(p.ctaContact)}</a></p>
  <ul class="stats">${p.stats.map(([n, label]) => `<li><strong>${esc(n)}</strong>${esc(label)}</li>`).join('')}</ul>
</section>
<section class="card reveal" aria-labelledby="about"><h2 id="about">${esc(p.aboutTitle)}</h2><p>${esc(p.about)}</p></section>
${terminal(lang)}
</div>
<div class="grid" data-section="activities">
  <section class="card reveal" aria-labelledby="interests"><h2 id="interests">${esc(p.interestsTitle)}</h2>${list(p.interests)}</section>
  <section class="card reveal" aria-labelledby="hobbies"><h2 id="hobbies">${esc(p.hobbiesTitle)}</h2>${list(p.hobbies)}</section>
  <section class="card reveal" aria-labelledby="achievements"><h2 id="achievements">${esc(p.achievementsTitle)}</h2>${list(p.achievements)}</section>
  <section class="card reveal" aria-labelledby="extra"><h2 id="extra">${esc(p.extraTitle)}</h2>${list(p.extra)}</section>
</div>
<section class="card reveal" aria-labelledby="plans" data-section="plans"><h2 id="plans">${esc(p.plansTitle)}</h2>${list(p.plans)}</section>`;
  }
  if (page === 'education') {
    const school = common.school
      ? `<section class="card reveal" aria-labelledby="school"><h2 id="school">${esc(p.schoolTitle)}</h2><p>${esc(common.school[lang])}</p></section>` : '';
    const sems = common.semesters.map((s) => `<section class="card reveal" aria-labelledby="sem-${s.id}">
  <h3 id="sem-${s.id}">${esc(c.semesters[s.id])}</h3>
  <ul class="subjects">${s.subjects.map((code) => `<li><span class="code">${esc(code.replace(/b$/, ''))}</span><span><strong>${esc(c.subjects[code].name)}</strong><br><span class="muted">${esc(c.subjects[code].desc)}</span></span></li>`).join('')}</ul>
</section>`).join('');
    return `<h1 class="reveal">${esc(p.h1)}</h1>
<div data-section="education">
<section class="card reveal" aria-labelledby="kbtu"><h2 id="kbtu">${esc(p.uniTitle)}</h2>
  <p><strong>${esc(p.uni)}</strong></p><p>${esc(p.major)}</p><p class="muted">${esc(p.years)}</p></section>
${school}
</div>
<section data-section="subjects" aria-labelledby="subjects-title"><h2 class="reveal" id="subjects-title">${esc(p.subjectsTitle)}</h2>
<p class="muted reveal">${esc(p.subjectsNote)}</p>
<div class="grid">${sems}</div></section>`;
  }
  if (page === 'experience') {
    const projects = common.projects.map((pr) => `<li><strong>${esc(c.projects[pr.id].name)}</strong><br>${esc(c.projects[pr.id].desc)}<br>${extLink(pr.url, p.repoLink, lang)}</li>`).join('');
    const skills = c.skills.map((s) => `<div><dt>${esc(s.area)}</dt><dd>${s.items.split(', ').map((x) => `<span class="chip">${esc(x)}</span>`).join('')}</dd></div>`).join('');
    return `<h1 class="reveal">${esc(p.h1)}</h1>
<section class="card reveal" aria-labelledby="work" data-section="activities"><h2 id="work">${esc(p.workTitle)}</h2>
  <div class="timeline"><h3>${esc(p.jobTitle)}</h3><p class="muted">${esc(p.jobMeta)}</p>${list(p.jobItems)}</div></section>
<section class="card reveal" aria-labelledby="certs"><h2 id="certs">${esc(p.certsTitle)}</h2>${list(p.certs)}</section>
<section class="card reveal" aria-labelledby="skills"><h2 id="skills">${esc(p.skillsTitle)}</h2><dl class="skills">${skills}</dl></section>
<section class="card reveal" aria-labelledby="projects" data-section="projects"><h2 id="projects">${esc(p.projectsTitle)}</h2><ul class="bullets">${projects}</ul></section>`;
  }
  // contact
  const mail = common.email ? `<li>${esc(c.ui.email)}: <a href="mailto:${esc(common.email)}">${esc(common.email)}</a></li>` : '';
  const links = mail + common.links.map((l) => `<li>${extLink(l.url, l.label, lang)}</li>`).join('');
  return `<h1 class="reveal">${esc(p.h1)}</h1>
<section class="card reveal" aria-labelledby="links" data-section="contact"><h2 id="links">${esc(p.linksTitle)}</h2><p>${esc(p.linksText)}</p><ul class="bullets">${links}</ul></section>
<section class="card reveal" aria-labelledby="privacy" data-section="privacy"><h2 id="privacy">${esc(p.privacyTitle)}</h2>${list(p.privacy)}</section>`;
}

function render(lang, page) {
  const c = t[lang];
  const p = c.pages[page];
  const alternates = LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="../${l}/${file(page)}">`).join('\n  ');
  return `<!doctype html>
<html lang="${lang}" class="no-js">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; object-src 'none'; base-uri 'self'; form-action 'none'">
  <meta name="referrer" content="strict-origin-when-cross-origin">
  <title>${esc(p.title)} · ${esc(c.name)}</title>
  <meta name="description" content="${esc(p.description)}">
  ${alternates}
  <link rel="icon" href="../assets/favicon.svg?v=${V.favicon}" type="image/svg+xml">
  <link rel="icon" href="/favicon.ico" sizes="any">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png">
  <link rel="stylesheet" href="../assets/style.css?v=${V.css}">
  <script src="../assets/site.js?v=${V.js}" defer></script>
</head>
<body>
${header(lang, page)}
<main id="main" class="wrap" tabindex="-1">
${withIcons(body(lang, page))}
</main>
${footer(lang)}
</body>
</html>
`;
}

// Empty src/ file by file (keeps folders, so an open folder in Explorer/terminal cannot block the build)
function clean(dir) {
  if (!existsSync(dir)) return;
  for (const name of readdirSync(dir)) {
    const p = `${dir}/${name}`;
    if (statSync(p).isDirectory()) clean(p); else rmSync(p);
  }
}
clean(OUT);
for (const lang of LANGS) {
  mkdirSync(`${OUT}/${lang}`, { recursive: true });
  for (const page of PAGES) writeFileSync(`${OUT}/${lang}/${file(page)}`, render(lang, page), 'utf8');
}
cpSync('assets', `${OUT}/assets`, { recursive: true });
cpSync('root', OUT, { recursive: true });
for (const f of ['index.html', '404.html']) {
  const p = `${OUT}/${f}`;
  writeFileSync(p, readFileSync(p, 'utf8').replace('<link rel="stylesheet"', `<link rel="icon" href="/assets/favicon.svg?v=${V.favicon}" type="image/svg+xml">
  <link rel="icon" href="/favicon.ico" sizes="any">
  <link rel="stylesheet"`).replace('assets/style.css"', `assets/style.css?v=${V.css}"`).replace('assets/lang-redirect.js"', `assets/lang-redirect.js?v=${V.redirect}"`), 'utf8');
}
console.log(`built ${LANGS.length * PAGES.length} pages into src/`);
