# Agent instructions

## Scope
- Didar Bakir's personal website for TSIS #01: a static site in Kazakh, Russian and English.
- It has 4 pages per language (index, education, experience, contact), a root language chooser and a 404 page.
- It is hosted on InfinityFree at https://didarbakir.freedev.app.
- Do not add pages, features, frameworks or npm packages unless the owner asks.

## Commands
| Command | What it does |
|---|---|
| `npm run build` | `node build/build.mjs` regenerates `src/`. It must print `built 12 pages into src/`. |
| `npm run check` | `node build/tools/check.mjs` runs 19 static checks on `src/` and `build/content/`. It must end with `all checks passed`. |
| `npm start` | Builds, then serves `src/` on http://127.0.0.1:5190 for manual checks. |

- Node.js 18 or newer is required; there are no dependencies.
- **Deploy:** zip the contents of `src/`, including `.htaccess`. Then use InfinityFree File Manager → `htdocs/` →
  Upload & Unzip. Only the owner uploads.

## Conventions
- **Text:** all visible text lives in `build/content/{kk,ru,en}.json`; shared data lives in
  `build/content/common.json`. Never hard-code text in `build/build.mjs`.
- **Language keys:** every key must exist in all three language files with the same structure (check A-12).
- **Escaping:** every value goes through `esc()` in `build.mjs`. Never output raw HTML from content.
- **Generated files:** `src/` is generated. Edit `build/` and rebuild; never edit `src/` by hand.
- **Grader markers (keep them):**
  - `data-testid="lang-kk"`, `"lang-ru"`, `"lang-en"` on every page;
  - `data-testid="menu"` on the mobile menu button;
  - one `data-section` block per logical section (intro, education, subjects, activities, projects, plans, contact,
    privacy), checked by A-17.
- **Accessibility:**
  - a correct `<html lang>`;
  - alt text on every image;
  - a skip link and a visible focus ring;
  - no `opacity: 0` animations;
  - Escape closes the menu.
  - Terminal output uses `textContent` only.
- **Security:** no external scripts, fonts or CDNs. The CSP (meta tag and `.htaccess` header) allows `'self'` only.
  Links that open in a new tab need `rel="noopener noreferrer"` and a localized "opens in a new tab" text.
- **Commits:** small, with meaningful messages, and no `Co-Authored-By` trailers.

## Content rules
- Use only facts given by Didar (CV, subject list, his messages). Never invent achievements, grades, dates or names.
- Never publish a phone number, home address, grades, documents, the student ID or private photos.
  `d_bakir@kbtu.kz` is approved for publication.
- If data is missing, leave the item out and add it to the backlog in `docs/01_requirements.md`.

## Acceptance criteria
AC-01 to AC-08 in `docs/requirements.csv` must stay PASS in `docs/tests.csv`:
- **AC-01:** the introduction is visible on load.
- **AC-02:** KK gives `<html lang="kk">` and Kazakh UI.
- **AC-03:** a language switch keeps the same page.
- **AC-04:** all 23 subjects are listed.
- **AC-05:** experience and at least 2 project links (HTTPS) are shown.
- **AC-06:** the menu works at 375 px with no overflow.
- **AC-07:** the privacy statement is present.
- **AC-08:** the skip link comes first and focus rings are visible.

- Public repository: no secrets or private data.
- All hosting platforms, URLs and assets use HTTPS.
