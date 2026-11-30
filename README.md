# TSIS #01 personal website

## Student
- Bakir Didar, KBTU, Information Systems, 3rd year.
- Group: Thu, 14 - 17.
- Course: Software Engineering (AI-driven), Teacher-Supervised Individual Study #01.

## Links
| Item | URL |
|---|---|
| Live website (InfinityFree, HTTPS) | https://didarbakir.freedev.app |
| Repository | https://github.com/didarrr1/tsis01-24B031711 |
| Vibe coding tool | Claude Code (Claude desktop app), model Claude Opus 5.5. It has no hosted project page; the full AI record is in `ai/` and `docs/evidence/` |

## Scope
- A trilingual personal website (Kazakh, Russian, English) with 4 pages per language.
  - **Home:** introduction, interests, hobbies, achievements, extracurricular learning, plans.
  - **Education:** KBTU, school, 23 completed subjects.
  - **Experience & Projects:** work, certificates, skills, 3 GitHub projects.
  - **Contact:** email, links, privacy statement.
- There is no login, form, database, analytics or third-party code.
- Requirements: `docs/01_requirements.md` and `docs/requirements.csv`.

## How to run
Requires Node.js 18 or newer; there are no npm dependencies.
```
npm run build    # build/content/*.json + build/build.mjs -> src/ (12 pages + root + 404)
npm run check    # 19 automated checks on src/ (markers, lang, meta, links, HTTPS, privacy)
npm start        # build and serve src/ on http://127.0.0.1:5190
```
**Deploy:**
1. Zip the contents of `src/`, including `.htaccess`.
2. In the InfinityFree File Manager, open `htdocs/` and use **Upload & Unzip**.
3. Check the live site in a browser. InfinityFree's bot protection blocks `curl`.

## Repository map
| Path | Contents |
|---|---|
| `src/` | the website exactly as uploaded to InfinityFree `htdocs/` (generated, do not edit by hand) |
| `build/build.mjs` | static site generator: templates, HTML escaping, the 4 pages × 3 languages |
| `build/content/` | `kk.json`, `ru.json`, `en.json` (all visible text) and `common.json` (subjects, links, school) |
| `build/assets/`, `build/root/` | CSS and JS; root `index.html`, `404.html` and `.htaccess` |
| `build/tools/` | `check.mjs` (automated checks) and `serve.js` (local server) |
| `docs/01..08_*.md` | requirements, privacy, design, testing, AI review, deployment, reflection, checkpoints |
| `docs/requirements.csv`, `docs/tests.csv` | requirement IDs and the test results (traceability) |
| `docs/diagrams/` | Mermaid sources (sitemap, sequence, component) and SVG wireframes |
| `docs/evidence/` | screenshots, the initial prompt and first output, check logs, the defect log |
| `ai/` | `exchange-01.md` to `exchange-08.md` (real AI exchanges) |
| `submission/` | `01_Report.pdf`, `02_Source.txt`, `03_AI_Evidence.pdf`, `04_Demo.txt`, `05_presentation.pptx` |
| `submission.json`, `LICENSES.md` | submission metadata and licences |

> This repository is public. Never commit passwords, tokens, test logins or private data.
> Every hosting platform and public URL used in this project must work over HTTPS.
