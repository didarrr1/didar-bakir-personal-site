// Static site generator (no dependencies): build/content/*.json + templates below -> src/{kk,ru,en}/*.html
// Run from the repository root: npm run build    Output folder src/ is what gets uploaded to InfinityFree htdocs/.
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, existsSync, readdirSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

process.chdir(fileURLToPath(new URL('.', import.meta.url))); // paths below are relative to build/
const OUT = '../src'; // the website exactly as uploaded to InfinityFree htdocs/
// D-04: cache busting. Asset URLs carry a content hash, so a changed CSS/JS file always gets a new URL.
const ver = (f) => createHash('sha256').update(readFileSync(`assets/${f}`)).digest('hex').slice(0, 8);
const V = { css: ver('style.css'), js: ver('site.js'), redirect: ver('lang-redirect.js') };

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

const list = (items) => `<ul class="bullets">${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`;
const extLink = (href, text, lang) => `<a href="${esc(href)}" rel="noopener noreferrer" target="_blank">${esc(text)} <span aria-hidden="true">↗</span><span class="sr-only"> (${esc(t[lang].ui.newTab)})</span></a>`;

function body(lang, page) {
  const c = t[lang];
  const p = c.pages[page];
  if (page === 'index') {
    return `<div data-section="intro">
<section class="hero reveal">
  <p class="eyebrow">${esc(p.eyebrow)}</p>
  <h1>${esc(c.name)}</h1>
  <p class="lead">${esc(p.lead)}</p>
  <p class="status">${esc(p.status)}</p>
  <p class="cta"><a class="btn" href="experience.html">${esc(p.ctaWork)}</a> <a class="btn btn-ghost" href="contact.html">${esc(p.ctaContact)}</a></p>
</section>
<section class="card reveal" aria-labelledby="about"><h2 id="about">${esc(p.aboutTitle)}</h2><p>${esc(p.about)}</p></section>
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
    const skills = c.skills.map((s) => `<div><dt>${esc(s.area)}</dt><dd>${esc(s.items)}</dd></div>`).join('');
    return `<h1 class="reveal">${esc(p.h1)}</h1>
<section class="card reveal" aria-labelledby="work" data-section="activities"><h2 id="work">${esc(p.workTitle)}</h2>
  <h3>${esc(p.jobTitle)}</h3><p class="muted">${esc(p.jobMeta)}</p>${list(p.jobItems)}</section>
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
  <meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; object-src 'none'; base-uri 'self'; form-action 'none'; frame-ancestors 'none'">
  <meta name="referrer" content="strict-origin-when-cross-origin">
  <title>${esc(p.title)} · ${esc(c.name)}</title>
  <meta name="description" content="${esc(p.description)}">
  ${alternates}
  <link rel="stylesheet" href="../assets/style.css?v=${V.css}">
  <script src="../assets/site.js?v=${V.js}" defer></script>
</head>
<body>
${header(lang, page)}
<main id="main" class="wrap" tabindex="-1">
${body(lang, page)}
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
  writeFileSync(p, readFileSync(p, 'utf8').replace('assets/style.css"', `assets/style.css?v=${V.css}"`).replace('assets/lang-redirect.js"', `assets/lang-redirect.js?v=${V.redirect}"`), 'utf8');
}
console.log(`built ${LANGS.length * PAGES.length} pages into src/`);
