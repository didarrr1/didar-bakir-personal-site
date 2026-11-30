# AI workflow and agentic review

## Context given to the agent
- **Who reviewed:** on 2026-11-30 a separate Claude Opus 5.5 sub-agent reviewed the code. It ran in Claude Code
  with read-only tools (Explore agent: it can read and search files but cannot edit).
- **What it was given (context engineering, not a vague prompt):**
  - **Repository map:** what each file in `build/`, `src/` and `docs/` does.
  - **Requirements:** FR-01 to FR-10, NFR-01 to NFR-08, AC-01 to AC-08 in `docs/01_requirements.md`.
  - **Constraints:**
    - public repository with no private data;
    - HTTPS only;
    - no third-party scripts.
  - **Grader markers:** `data-testid`, `data-section`, `lang`, charset, viewport, title, alt text, 375 px.
  - **Live URL:** https://didarbakir.freedev.app.
  - **Task:** 6-10 ranked findings, each with file and line, the problem, why it matters and a concrete fix,
    marked "verified" or "assumed".
- **Records:** the exact prompt and the complete response are in [`../ai/exchange-06.md`](../ai/exchange-06.md).
- **How every finding was verified:** I re-read the file and, where relevant, checked the live site in a browser
  before deciding.

## Review findings

| ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |
| --- | --- | --- | --- | --- |
| R-01 | Send CSP as an HTTP header (`frame-ancestors` is ignored in a meta tag) and add HSTS | accepted | Verified: the live response had no `content-security-policy` and no `strict-transport-security` header (fetch, 2026-11-30). Supports NFR-05. | commit 53a798a, `build/root/.htaccess`; live header test T-15 |
| R-02 | Dedicated 404 page with root-absolute URLs instead of `ErrorDocument 404 /en/index.html` | accepted | The relative `../assets/style.css` breaks when the 404 is served at a nested path such as `/a/b/c`. | 53a798a, `build/root/404.html`, `.htaccess`; test T-16 |
| R-03 | Focus ring #f0a202 on white is about 2.1:1, below the 3:1 non-text contrast minimum | accepted | Verified by computing the contrast. The ring is now the accent colour #0b5cad on light backgrounds (about 6.6:1) and stays amber in dark mode. Supports NFR-03, AC-08. | 53a798a, `build/assets/style.css`; test T-12 |
| R-04 | Let the root show the language chooser instead of always redirecting with JS | **rejected** | Deliberate design (DD-01, FR-10). Sending a first-time visitor straight to their browser language saves a click. Every page already has KK/RU/EN buttons, and the chooser is still shown without JavaScript, so nothing is lost. Showing it every time would add a click for every visitor. | `build/assets/lang-redirect.js` unchanged; FR-10 in `requirements.csv` |
| R-05 | Mention `localStorage` in the privacy statement | **corrected** | The suggestion was right but incomplete. A live check showed that InfinityFree also sets a `__test` cookie (`document.cookie` = `__test=…`), so the old sentence "this website does not use cookies" was false. The privacy statement now names both the hosting cookie and the local language setting, in all 3 languages. | 53a798a, `build/content/*.json` (`contact.privacy`); test T-08 |
| R-06 | Screen readers read the new-tab marker `(↗)` as an unlocalized symbol | accepted | It is now a visible `↗` (aria-hidden) plus localized sr-only text ("Opens in a new tab", "Откроется в новой вкладке", "Жаңа қойындыда ашылады"). | 53a798a, `build/build.mjs` `extLink()`, `ui.newTab` |
| R-07 | The mobile menu cannot be closed with Escape | accepted | Added a keydown handler that closes the menu and returns focus to the button (keyboard accessibility, US-08). | 53a798a, `build/assets/site.js`; test T-13 |
| R-08 | `data-section` markers were duplicated within a page (intro ×2, education ×2) | accepted | Each logical block is now one wrapper. The new check A-17 asserts the exact markers per page. | 53a798a, `build/build.mjs`, `build/tools/check.mjs` A-17; T-01 |
| R-09 | AGENTS.md still described `dist/` and `content/` after the restructure | accepted | Rewritten for the template layout: `build/` and `src/`, `npm run check`, the markers and the acceptance criteria. | 53a798a, `AGENTS.md` |
| R-10 | Incomplete `.sr-only`, school heading without an id, possible layout shift from the `no-js` menu | accepted in part | The sr-only pattern and the school `id` were fixed. The layout-shift point was marked "assumed, not measured" by the agent and was not changed (no measurement available). | 53a798a, `build/assets/style.css`, `build/build.mjs` |

**Summary:** 8 accepted (R-01, R-02, R-03, R-06, R-07, R-08, R-09, R-10 in part), 1 corrected (R-05) and 1 rejected
(R-04). All fixes are in one reviewed commit, `53a798a`. After it, `npm run check` passed all 17 checks
(`docs/evidence/automated_checks.txt`).
