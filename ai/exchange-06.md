---
id: 6
date: 2026-11-30
tool: Claude Code (Claude desktop app) - read-only Explore sub-agent
model: Claude Opus 5.5 (claude-opus-5-5)
stage: review
---
## Prompt summary
Independent agentic code review of the whole repository against the requirements, security, accessibility and
maintainability, with a repository map and constraints as context (context engineering).

## Exact prompt
```
You are an independent code reviewer with read-only access. Review the personal website repository at C:\Users\USER\Desktop\SoftwareAI\TSIS01\site against its requirements, security, accessibility and maintainability. Do not modify files.

Context (repository map):
- build/build.mjs: static site generator (Node, no deps). Templates for 4 pages x 3 languages (kk, ru, en). esc() HTML-escapes all content.
- build/content/{kk,ru,en}.json: all visible text; build/content/common.json: subject codes, project links, email, school.
- build/assets/style.css, site.js (mobile menu toggle, remembers language in localStorage), lang-redirect.js (root page redirect by saved/browser language).
- build/root/index.html (language chooser) and .htaccess (HTTPS redirect, UTF-8, security headers, cache rules) for InfinityFree hosting.
- src/: the generated website exactly as uploaded to htdocs (read these generated HTML files too).
- build/tools/check.mjs: automated static checks; docs/01_requirements.md: FR-01..FR-10, NFR-01..NFR-08, US-01..US-08 with AC-01..AC-08.
- Live site: https://didarbakir.freedev.app (static, no login, no forms).
Constraints: public repo, no secrets or private data (no phone, address, grades), HTTPS only, no third-party scripts; automated grader requires data-testid="lang-kk|lang-ru|lang-en" on every page, data-testid="menu" on the mobile menu button, data-section markers (intro, education, subjects, activities, projects, plans, contact, privacy), <html lang> per language, charset utf-8, viewport, title, alt on images, no horizontal scroll at 375px.

Task: give 6-10 concrete, numbered findings (R-01, R-02, ...). For each: file and line, the problem, why it matters (which FR/NFR/AC or security/accessibility principle), and a specific suggested change (code-level). Include a mix: correctness vs requirements, security (CSP, headers, link safety), accessibility (ARIA, focus, contrast, keyboard, screen readers), maintainability. Rank by severity. Be precise: verify each claim by reading the files; say "verified" or "assumed". Keep under 900 words.
```

## Complete response
Review of C:\Users\USER\Desktop\SoftwareAI\TSIS01\site (read-only, no files changed). build/assets, build/root and src/ are byte-identical (verified with diff), so each line below holds for both copies. Ranked by severity.

**R-01 (High, security, NFR-05) — the CSP exists only as a meta tag, and there is no HSTS.**
- Where: build/build.mjs:110, build/root/index.html:6, build/root/.htaccess:11-16.
- Problem: browsers ignore `frame-ancestors` in a `<meta>` CSP, so that directive does nothing. X-Frame-Options DENY covers framing for now. The .htaccess sends no `Content-Security-Policy` header and no `Strict-Transport-Security`, so "HTTPS only" relies on the 301 redirect alone, and the first request can still be downgraded. Verified.
- Fix: add to the mod_headers block: `Header always set Content-Security-Policy "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; object-src 'none'; base-uri 'self'; form-action 'none'; frame-ancestors 'none'"` and `Header always set Strict-Transport-Security "max-age=31536000" env=HTTPS`. Keep the meta tag as a fallback. Whether InfinityFree applies these headers is assumed; confirm with DevTools on the live site.

**R-02 (High, correctness/robustness) — the 404 page loses its CSS and links on nested paths.**
- Where: build/root/.htaccess:35, `ErrorDocument 404 /en/index.html`.
- Problem: that page uses relative URLs (`../assets/style.css`, `../assets/site.js`, `education.html`, `../kk/...`). Apache serves the error page at the requested URL, so for a request like `/foo/bar/x` these resolve to `/foo/assets/...` and break: an unstyled page with dead navigation. Root-level paths like `/x` still work by luck. Verified by reasoning over the paths.
- Fix: either have build.mjs emit root-absolute URLs (`/assets/style.css`, `/${lang}/${file}`), or generate a dedicated `src/404.html` with absolute URLs and point ErrorDocument at it.

**R-03 (High, accessibility, NFR-03 / AC-08, WCAG 1.4.11) — the focus ring is too faint on light surfaces.**
- Where: build/assets/style.css:4 (`--focus: #f0a202`) and line 17.
- Problem: amber #f0a202 on #ffffff or #f6f7f9 is about 2.1:1, below the 3:1 minimum for non-text contrast. That is where most links sit (white header, cards). Verified by computing relative luminance; in dark mode the ring is fine.
- Fix: in light mode use a dark ring, e.g. `--focus: #1b1f24`, or a two-tone ring: `outline: 3px solid var(--focus); box-shadow: 0 0 0 5px #1b1f24;`. Keep #f0a202 inside the dark-mode `:root`.

**R-04 (Medium, correctness, FR-10 / NFR-09) — visitors with JavaScript never see the root language chooser.**
- Where: build/root/index.html:15 and build/assets/lang-redirect.js:10.
- Problem: the script is synchronous in `<head>` and always calls `location.replace`. With JS on, the three-language list is never shown, and the root cannot be bookmarked as a chooser, but FR-10 says the root "also lists all three". Verified.
- Fix: redirect only when a language was saved (`if (supported.indexOf(saved) >= 0) location.replace(...)`). Otherwise show the chooser and highlight the browser-language button. Alternatively, honour `?choose` to skip the redirect.

**R-05 (Medium, privacy/honesty, AC-07 / NFR-04) — the privacy statement leaves out local storage.**
- Where: build/assets/site.js:19 stores `localStorage.lang`; build/content/en.json:244 (and kk/ru) says the site collects no data.
- Problem: storing nothing personal is fine, but saying nothing about on-device storage is incomplete and contradicts "no cookies" in spirit for strict readers. Verified.
- Fix: add one privacy item to all three JSON files: "Your language choice is saved only in your browser (localStorage, key `lang`); it is never sent to a server."

**R-06 (Medium, accessibility, WCAG 2.4.4 / 3.3.2) — new-tab links don't say so to screen readers.**
- Where: build/build.mjs:46.
- Problem: the sr-only text is a literal `(↗)`. Screen readers say "north east arrow" or nothing, and the text is not localized, so users aren't warned that `target="_blank"` opens a new tab. Verified. (`rel="noopener noreferrer"` is correct.)
- Fix: add `ui.newTab` to kk/ru/en.json and use `<span class="sr-only"> (${esc(c.ui.newTab)})</span>`. Pass `lang` into `extLink`. Optionally show a visible `aria-hidden="true"` ↗ icon.

**R-07 (Medium, accessibility, keyboard) — the mobile menu can't be closed with Escape.**
- Where: build/assets/site.js:9-15.
- Problem: the toggle has no Escape handler, and the menu stays open after following an in-page link. Verified. ARIA (`aria-expanded`, `aria-controls`) is correct.
- Fix: `document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { nav.classList.remove('open'); btn.setAttribute('aria-expanded','false'); btn.focus(); } });`

**R-08 (Low-Medium, maintainability/grader risk, FR-11) — the `data-section` markers are not unique or consistent.**
- Where: build/build.mjs:52 and 59 (two `intro`), 60 and 87 (`activities` on both index and experience), 70 and 76 (two `education`).
- Problem: check.mjs:41 only tests that each marker appears somewhere on the site. If the grader expects one block per marker per page, it may pick the wrong element. Verified (src/en/*.html).
- Fix: one marker per logical block, e.g. wrap hero and about in one `<div data-section="intro">`. Make check A-08 assert, per page, an expected marker map such as `{index:['intro','activities','plans'], ...}`.

**R-09 (Low, maintainability, NFR-07) — AGENTS.md is out of date.**
- Where: AGENTS.md lines 8, 12, 15, 30.
- Problem: it says `npm run build` produces `dist/` and must print "built 12 pages into dist/". It also points to `content/*.json` and `docs/requirements.md` and says "There are no tests". The real setup is `src/`, `build/content/`, `docs/01_requirements.md` and `requirements.csv`, and `npm run check` exists. Verified against build.mjs:7 and 144 and package.json. AI agents following it will edit or verify the wrong paths.
- Fix: update the paths and the expected output string, and add `npm run check` to the commands.

**R-10 (Low, accessibility/robustness) — small CSS and structure issues.**
- style.css:18: `.sr-only` lacks `margin:-1px; padding:0; border:0`, so it can still affect layout in some browsers. Verified.
- build.mjs:70: the school section has no `aria-labelledby` or `id`, unlike all other sections. Verified.
- style.css:76 with the deferred site.js: on mobile the nav renders open (`.no-js`) and then collapses, a layout shift that hurts the Lighthouse score in NFR-06. Assumed, not measured.
- Fix: complete the sr-only pattern; give the school `<h2>` an id; move the `no-js` to `js` class swap into a tiny inline-free first script (`<script src="../assets/js-flag.js">`, not deferred) in `<head>`.

**Not verified:** the live headers, and no horizontal scroll at 375 px. The CSS looks safe (`min(100%,380px)` grid, single-column subjects/skills below 760 px), but test it in a browser.

## Output used
Nine of the ten findings led to changes, all in commit 53a798a. The decisions are in `docs/05_ai_review.md`: 8 accepted, 1 corrected and 1 rejected.

## Problems found
- **R-05 was incomplete.** A live check showed that InfinityFree sets a `__test` cookie, so the privacy text had to mention that cookie too, not only localStorage.
- **R-04 conflicts with design decision DD-01.** It was rejected, and the reason is recorded.
- **R-10's layout-shift point was only assumed,** so it was not changed.

## Changes made
- `.htaccess`: a CSP header, HSTS and `ErrorDocument /404.html`.
- New `404.html`.
- Focus colour.
- Privacy text in 3 languages.
- Localized new-tab text.
- Escape handler.
- One marker wrapper per block and check A-17.
- `AGENTS.md` rewritten.
- `.sr-only` completed and the school heading given an id.

## Verification sources
- `npm run check`: 17/17 PASS (`docs/evidence/automated_checks.txt`).
- Live checks after the upload: tests T-08, T-12, T-13, T-15 and T-16 in `docs/tests.csv`.
- `document.cookie` on the live site showed `__test=…`.
