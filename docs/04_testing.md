# Testing, security and quality

All results are in [`tests.csv`](tests.csv): 20 tests, 2 re-tests (T-12b, T-13b) the manual user test T-21 and the regression tests T-22 (redesign) , T-23 (terminal, clock) and T-24 (map, icon, new facts), and every AC from `requirements.csv` appears
at least once.

## Requirements traceability
| AC | Requirement / story | Tests | Result |
|---|---|---|---|
| AC-01 | FR-01, US-01: introduction visible on load | T-01 | PASS |
| AC-02 | FR-02, US-02: Kazakh version with `lang="kk"` | T-02, T-14 | PASS |
| AC-03 | FR-02, US-03: language switch keeps the page | T-03 | PASS |
| AC-04 | FR-04, US-04: 23 subjects listed | T-04 | PASS |
| AC-05 | FR-05, US-05: experience + at least 2 HTTPS project links | T-05 | PASS |
| AC-06 | FR-09, US-06: menu at 375 px, no overflow | T-06 PASS; T-13 FAIL → D-04 fix → T-13b PASS | PASS |
| AC-07 | FR-08, US-07: privacy statement | T-07 | PASS |
| AC-08 | NFR-03, US-08: skip link first, visible focus ring | T-08 PASS; T-12 FAIL → D-04 fix → T-12b PASS | PASS |

Extra tests without an AC:
- T-09: navigation;
- T-10: external links;
- T-11, T-15, T-19: security;
- T-16: error handling;
- T-17: automated checks;
- T-18: browser compatibility;
- T-20: deployed files equal the build.

## Automated checks
`npm run check` runs `build/tools/check.mjs`, 19 static checks on the uploaded files in `src/`. Latest log:
[`evidence/automated_checks.txt`](evidence/automated_checks.txt), 19/19 PASS.

| Check | What it verifies |
|---|---|
| A-01 | 14 HTML files |
| A-02, A-03, A-04 | charset, viewport and a meaningful title on every page |
| A-05 | `<html lang>` matches the language folder |
| A-06, A-07 | `data-testid` lang-kk, lang-ru, lang-en and `menu` |
| A-08, A-17 | all `data-section` markers, exactly once per block on each page |
| A-09 | alt text on images (the site has no images) |
| A-10 | no `http://` assets or links |
| A-11 | every internal link and asset exists |
| A-12 | kk/ru/en content files have identical keys |
| A-13 | Kazakh letters present (UTF-8 intact) |
| A-14 | no phone-number pattern anywhere |
| A-15 | CSP meta tag on every page |
| A-16 | no external scripts |
| A-18 | content-hash `?v=` on CSS/JS URLs |
| A-19 | no `frame-ancestors` in the meta CSP (it is ignored there and causes a console error, D-06) |

**Live checks in the browser:**
- **Why a browser:** InfinityFree blocks `curl`, so the deployed site was tested with `fetch()` and DOMParser from
  the same origin and with real clicks and key presses in the Claude browser pane (Chromium).
- **What was checked:** all 12 pages for status, `lang`, markers, subject count, links, headers and the 404, at
  1601 px and 375 px, in dark and light colour schemes.
- **Test-script defect:** the first link check reported 12 false failures, because `#main` was resolved against a
  URL without `.html`. The script was fixed and re-run: 0 broken links (T-09).

## Manual user testing
- **What was done:** another person tested the live site on 2026-11-30, using the 10-task checklist the student
  was given on 2026-11-28:
  1. Identify who the person is within 10 s.
  2. Switch to Kazakh and confirm it is the same page.
  3. Find the spring 2025-2026 subjects.
  4. Find the job and the town.
  5. Open a GitHub project.
  6. Find the email.
  7. Use the menu on a phone.
  8. Switch to English and back.
  9. Report anything broken or untranslated.
  10. Say what was inconvenient.
- **Result (test T-21):** the student reported the tester's verdict: everything works well, and no problems were
  found. No defects came out of this test, so no corrections were needed.
- **Limitation of the evidence:** the result is the student's report. The tester's initials, device and browser
  were not recorded, and there is no screenshot of the session.

## Defects and corrections
The full log is in [`evidence/defects.md`](evidence/defects.md).

| ID | Defect | Correction | Status |
|---|---|---|---|
| D-01 | Sections invisible when animations are paused (`opacity: 0` start) | animation uses `transform` only | fixed 2026-11-27 |
| D-02 | Build failed with EBUSY when `dist/` was open | output folder is emptied file by file | fixed 2026-11-28 |
| D-03 | InfinityFree cached HTML for 30 days, so updates stayed invisible | `.htaccess`: HTML `no-cache`, CSS/JS 1 h | fixed 2026-11-28 |
| D-04 | Browsers kept the old 30-day cached CSS/JS after the review fixes (T-12, T-13 FAIL) | content-hash `?v=` cache busting, check A-18 | fixed in 0dd35b0; re-tested T-12b, T-13b PASS |
| D-05 | Terminal card wider than the screen at 375 px | `min-width: 0` on the grid item and the terminal | fixed 2026-11-30 |
| D-06 | CSP console error: `frame-ancestors` in the meta tag | removed from the meta tag (still sent as a header), check A-19 | fixed 2026-11-30; console clean (T-23) |
| R-01 to R-10 | findings of the agentic review | see `05_ai_review.md` | 9 acted on, 1 rejected |

## HTTPS, input validation, secrets, authentication, failure handling, backup
- **HTTPS:** `.htaccess` sends a 301 from http to https (T-11) and an HSTS header (`max-age=31536000`, T-15).
  - Every asset is local or uses https (check A-10).
  - External links: GitHub, LinkedIn and `mailto:` only.
  - Both hosting platforms use HTTPS: InfinityFree for the site and GitHub for the code.
- **Input validation:** the site has no forms and accepts no input. The only "input" is the content JSON; every value
  is HTML-escaped at build time by `esc()`, so content cannot inject markup. CSP `'self'` only is sent as a meta tag
  and as an HTTP header.
- **Secrets:**
  - No passwords, tokens or keys exist in the project.
  - The full history scan found none ([`evidence/secret_scan.txt`](evidence/secret_scan.txt), T-19).
  - The student logged in to InfinityFree and GitHub himself. The generated hosting password was never copied into
    any file or prompt.
- **Authentication:** none (`has_auth: false`). There is no login area and no private content, so there is nothing
  to protect behind a login.
- **Graceful failure:**
  - **Without JavaScript:** the menu stays open (`no-js`) and the root shows three language buttons.
  - **If animations are paused:** the text stays readable (D-01).
  - **Missing pages:** they return a styled 404 page with absolute links (T-16).
  - **If `localStorage` is blocked:** the error is caught and ignored.
- **Backup of the source:**
  - The full source lives in two places: the public GitHub repository `tsis01-24B031711` and the local working copy.
  - `src/` can always be rebuilt with `npm run build`.
  - Each uploaded release zip is reproducible from a commit.
