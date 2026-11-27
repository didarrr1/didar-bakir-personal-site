# AGENTS.md - instructions for AI coding agents

## Scope
- This repository is Didar Bakir's personal website (TSIS #01): a static site in Kazakh, Russian and English with
  4 pages per language (index, education, experience, contact).
- Do not add pages, features, frameworks or packages unless asked.

## Commands
- `npm run build`: generate `dist/`. It must print `built 12 pages into dist/`.
- `npm start`: build and serve on http://127.0.0.1:5190 for manual checks.
- There are no tests to install. Checks are described in `docs/` (traceability table) and run in a browser.

## Conventions
- **Text:** all visible text lives in `content/*.json`. Never hard-code text in `build.mjs` or HTML.
- **Keys:** every key must exist in all three language files with the same structure.
- **Escaping:** every value is HTML-escaped by `esc()` in `build.mjs`. Do not output raw HTML from content.
- **Dependencies:** no external scripts, fonts or CDNs. The CSP in `build.mjs` allows `'self'` only.
- **HTML:** semantic HTML, a correct `lang` on every page, alt text for any image, visible focus, and no
  `opacity: 0` animations.
- **Commits:** small and meaningful. No `Co-Authored-By` trailers.

## Content rules (privacy, truthfulness)
- Use only facts given by Didar (CV, subject list, his messages). Never invent achievements, grades, dates or names.
- Never publish a phone number, home address, grades, documents, student ID or other private identifiers. The
  university email `d_bakir@kbtu.kz` is approved for publication.
- If data is missing, leave the item out and add it to the backlog in `docs/requirements.md`.

## Acceptance criteria to keep green
- AC-01 to AC-08 in `docs/requirements.md`. In short:
  - the introduction is visible on load;
  - the language switch keeps the same page;
  - all subjects are listed;
  - experience and projects are shown with working links;
  - the mobile menu works at 375 px;
  - the privacy statement is present;
  - the skip link and focus rings work.

## Forbidden
- No secrets, passwords or tokens in the repository.
- No force-push to `main`.
- No uploading to hosting without the owner's approval.
