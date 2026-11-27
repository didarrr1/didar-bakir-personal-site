# Didar Bakir - personal website (TSIS #01)

A trilingual (Kazakh / Russian / English) personal website, built with an AI coding assistant and documented as one
engineering process: requirements, design, code, tests, review and launch.

- **Live:** https://didarbakir.freedev.app (InfinityFree, free subdomain, HTTPS)
- **Course:** Software Engineering (AI-Driven), KBTU, TSIS #01
- **Author:** Bakir Didar. The AI assistant was Claude Code (Claude Opus 5.5); see `docs/ai-log/`.

## Structure
| Path | Purpose |
|---|---|
| `content/{kk,ru,en}.json` | all visible text, one file per language (content is kept apart from presentation) |
| `content/common.json` | language-independent data: subject codes per semester, project and profile links, email, school |
| `build.mjs` | static site generator (Node.js, no dependencies), writes `dist/` |
| `src/assets/` | `style.css`, `site.js` (mobile menu, remembered language), `lang-redirect.js` (site root) |
| `src/root/` | `index.html` (language chooser) and `.htaccess` (HTTPS redirect, UTF-8, security headers) |
| `tools/serve.js` | local static server for testing `dist/` |
| `docs/` | requirements, design, AI log, test and deployment evidence |

## Commands
```
npm run build    # node build.mjs -> dist/ (12 pages: 4 pages x 3 languages)
npm start        # build + serve dist/ on http://127.0.0.1:5190
```
Node.js 18 or newer. There are no npm dependencies.

## Deployment
1. Run `npm run build`.
2. Zip the contents of `dist/`, including `.htaccess`.
3. In the InfinityFree File Manager, open `htdocs/` and use **Upload & Unzip**.
4. Check the live site in a browser. InfinityFree's bot protection blocks `curl`.

## License
- Code: MIT (see `LICENSE`).
- Text content and personal information: © Didar Bakir, all rights reserved.
- No third-party code, fonts, images or icons are used (system fonts only).
