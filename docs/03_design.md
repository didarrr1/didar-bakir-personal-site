# Design

## Sitemap and wireframes
- **Sitemap:** [`diagrams/sitemap.mmd`](diagrams/sitemap.mmd) (Mermaid). The root `index.html` chooses a language
  and leads to `/kk/`, `/ru/` and `/en/`. Each language folder has the same 4 pages: `index.html` (Home),
  `education.html`, `experience.html` and `contact.html`. External links go only to GitHub and LinkedIn over HTTPS.
  There is also a root `404.html`.
- **Low-fidelity wireframes (editable SVG):**
  - [`wireframe-desktop-home.svg`](diagrams/wireframe-desktop-home.svg): desktop, 960 px. Header with menu and
    KK/RU/EN, the intro hero, the About card, activity cards in a 2-column grid, the plans card, the footer.
  - [`wireframe-desktop-education.svg`](diagrams/wireframe-desktop-education.svg): desktop. University and school
    cards, then 4 semester cards with code, name and description.
  - [`wireframe-mobile-home.svg`](diagrams/wireframe-mobile-home.svg): mobile, 375 px. The header collapses into a
    "Menu" button (`data-testid="menu"`); the open menu shows the page links and the language buttons; all cards
    are in one column.
- PNG renders for the report are in `diagrams/rendered/`.

## UML diagrams
| Diagram | Source | Shows |
|---|---|---|
| Sequence diagram | [`diagrams/sequence-language-switch.mmd`](diagrams/sequence-language-switch.mmd) | A visitor opens the root, is redirected to the browser language, opens Education and switches to KK, then lands on the same page in Kazakh with `html lang="kk"` (US-03, AC-03). |
| Component diagram | [`diagrams/component-build.mmd`](diagrams/component-build.mmd) | Content JSON → `build.mjs` (templates + `esc()`) → generated `src/` → `check.mjs`. Then zip → InfinityFree `htdocs/` → the visitor's browser. |

## Architecture and page structure
- **Static site.** There is no server code, database or framework; the visitor's browser only loads HTML, CSS and
  two small scripts.
- **Build-time generation.** `build/build.mjs` (Node.js, no dependencies) reads `build/content/{kk,ru,en}.json`
  (all visible text) and `build/content/common.json` (subject codes, project and profile links, email, school). It
  renders 4 page templates in 3 languages into `src/`, which is the folder that gets uploaded.
- **Shared layout on every page:**
  - a skip link;
  - a sticky header with the name, the menu (4 links, the current page marked with `aria-current`) and the
    language list;
  - `<main id="main">` with the page sections;
  - a footer with a link to the privacy statement.
- **Sections and grader markers (`data-section`):**

  | Page | Markers |
  |---|---|
  | Home | `intro`, `activities`, `plans` |
  | Education | `education`, `subjects` |
  | Experience | `activities`, `projects` |
  | Contact | `contact`, `privacy` |

  Check A-17 verifies that each page has exactly its own markers.
- **Hosting files:**
  - `.htaccess`: HTTPS redirect, UTF-8, security headers (CSP, HSTS, X-Frame-Options, nosniff,
    Referrer-Policy, Permissions-Policy), cache rules;
  - `404.html`: a 404 page with root-absolute links.

## Navigation
- **Menu:** the same 4-item menu on every page, so any section is at most 2 clicks away (NFR-02).
- **Mobile:** below 760 px the menu collapses behind a button (`aria-expanded`, `aria-controls`). Escape closes it.
  Without JavaScript the menu simply stays open, using the `no-js` class.
- **Buttons on Home:** "See my experience" and "Contact me".
- **Links out:** external links open in a new tab with `rel="noopener noreferrer"` and a localized "opens in a new
  tab" text for screen readers.

## Language switching
- **One folder per language.** Each language is its own folder of real HTML files with the right `<html lang>`,
  `<title>` and `<meta description>`, plus `hreflang` alternates. A language switch is a normal link to the same
  file name in another folder, so the visitor stays on the same page (AC-03) and the page language really changes.
- **Language buttons:** `data-testid="lang-kk"`, `"lang-ru"`, `"lang-en"` on every page. The current language is
  marked with `aria-current`.
- **Root page:** `lang-redirect.js` sends the visitor to the saved language (`localStorage.lang`) or the browser
  language, with English as the default. Without JavaScript the root shows three language buttons.

## Storage
- **Content:** JSON files in the repository. Escaping happens at build time, and there is no runtime data source.
- **Browser:** the only browser storage is `localStorage.lang`, the last language chosen. No cookies are set by the
  site. The hosting provider sets its own technical `__test` cookie, which the privacy statement now mentions.
- **No user input:** there are no forms and no server-side storage.

## Design decisions and trade-offs
| ID | Decision | Alternatives considered | Trade-off |
|---|---|---|---|
| DD-01 | Separate static HTML per language, generated at build time | (a) one page with JS that swaps the text from a dictionary; (b) PHP templates on InfinityFree | **Pro:** the correct `<html lang>`, title and description for each language without JavaScript; each page can be bookmarked and shared; nothing runs on the server, so there is less attack surface and nothing breaks if the PHP version changes. **Con:** 12 files to upload instead of 4, and a build step is needed before each deploy. |
| DD-02 | All text in `build/content/{kk,ru,en}.json`, kept apart from the templates | Text written directly into the HTML templates | **Pro:** translations stay consistent (check A-12 compares the structure); the student can edit the text without touching code; `esc()` makes injection through the content impossible. **Con:** an extra layer of indirection; a new field needs a template change and an entry in 3 JSON files. |
| DD-03 | No framework, CDN or web fonts; system fonts and plain CSS | Bootstrap or Tailwind from a CDN (allowed by the brief) | **Pro:** CSP `'self'` only, no third-party supply-chain risk, pages under 10 KB, nothing to license. **Con:** more hand-written CSS; the visual style depends on the visitor's system font. |
| DD-04 | Manual deployment via zip + File Manager | FTP client; Git-based deploy (not available on the free plan) | **Pro:** no FTP password is stored by any tool, and the student keeps control of every upload. **Con:** a manual step that can be forgotten, which is why live checks are run after every upload. |

## Visual design (iteration 3)
- **Theme:** "networks and security", matching Didar's profile.
  - **Hero:** a dark navy gradient with a repeating SVG pattern of network nodes (a CSS data URI, allowed by CSP
    `img-src 'self' data:`).
  - **Accents:** teal on blue.
  - **Cards:** a coloured top border (blue, teal, violet, amber).
  - **Headings:** an inline SVG icon in each card heading (`aria-hidden`).
- **Avatar:** since iteration 6, Didar's own photo `build/assets/avatar.jpg` (320 x 320 px, shown at 120 px, 88 px on
  phones, in a teal ring with `object-fit: cover`). It has alt text in all three languages. Iterations 3-5 used an SVG
  silhouette drawn for this site; an earlier stock placeholder was never used (placeholder rule, unknown licence).
- **New content blocks:**
  - stats on Home: 23 subjects, 3 summers of network installation, 2 certificates, 3 languages (all from the CV and
    the subject list);
  - skills as chips;
  - the work experience as a timeline.
- **Contrast:** every text/background pair is 4.5:1 or higher in both colour schemes. The teal was darkened to
  #0f766e, and the current language uses dark text on teal in dark mode.
- **Trade-off (DD-05):** the richer look adds about 7 KB of CSS and SVG but no external fonts, images or scripts,
  so the CSP and performance budget stay the same.

## Interactive terminal and clock (iteration 4)
- **Terminal (FR-12):**
  - Buttons for `whoami`, `education`, `skills`, `experience`, `hobbies` and `contact`, plus a text input that also
    accepts `help` and `clear`.
  - The output lines are built at build time from the same content JSON. They are HTML-escaped and shipped as
    `<template data-cmd>` elements.
  - `site.js` copies them with `textContent` only. Typed input is lower-cased, cut to 40 characters and shown only
    as text; unknown commands print a localized "command not found".
  - **Accessibility:** the screen is `role="log"` with `aria-live="polite"`, there is a visible label for screen
    readers, and every control is keyboard reachable. The typing effect is skipped with `prefers-reduced-motion`.
  - **Without JavaScript:** the `whoami` output is shown and the controls are hidden.
- **Clock and map (FR-13, iteration 5):**
  - Under the clock there is a schematic map of Kazakhstan. It is an inline SVG drawn from a simplified border polygon (68 lon/lat points, equirectangular projection) with a pulsing marker at Almaty and a localized `aria-label`. There are no map tiles and no third-party requests; the pulse is off with `prefers-reduced-motion`.
  - It shows Almaty time from the device clock plus a fixed UTC+5 offset (Kazakhstan has used one time zone,
    UTC+5, since 2024). It makes no network request and needs no time-zone database.
- **DD-06 trade-off:** a real text input would normally need server-side handling. Here it is a client-side command
  lookup with no eval, no innerHTML and no network request, so it adds interactivity without attack surface. The
  cost is about 3 KB of JS and CSS.

## Site icon (FR-14, iteration 5)
- `build/assets/favicon.svg` is a DB monogram on the hero gradient with network nodes. `favicon.ico` and `apple-touch-icon.png` (180 px) are rendered from the same design with Pillow, for browsers without SVG icon support.

## Reused components
- **None from third parties.** The code was generated with Claude Code for this project and reviewed by the author:
  the generator, CSS and the two scripts.
- **Patterns from earlier course work:** the local static server (`build/tools/serve.js`) and the zip packer are
  small adaptations of the author's own Practice #13 tooling.
- **Licences:** listed in `LICENSES.md`.
