# First deployment check (2026-11-28, InfinityFree, https://didarbakir.freedev.app)

Uploaded with the InfinityFree File Manager:
- 5 files typed into the editor by the AI agent, each length verified (`index.html`, `.htaccess`, `assets/*`);
- the rest via "Upload & Unzip" of `release/didarbakir-site.zip` by the student.

Checks run in the browser on the live site (`fetch` from the same origin):
- `http://didarbakir.freedev.app/` redirects to `https://...`, then the language redirect opens `/ru/index.html`
  (the browser language).
- All 12 pages return 200, with `lang` = kk/ru/en as expected, `Content-Type: text/html; charset=UTF-8` and titles
  in the right language.
- Assets return 200: `style.css` (text/css), `site.js` and `lang-redirect.js` (application/javascript).
- Headers from `.htaccess` are active: `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`.
- `/nope.html` returns 404.
- The served `en/index.html` is identical in length to the local build (4538 characters).
- Mobile 375 px: `scrollWidth` = `innerWidth` = 375, Kazakh letters render correctly.

Hosting limitations observed:
- **Bot protection.** InfinityFree blocks non-browser clients: `curl` gets an empty reply or a TLS close, so
  automated checks must run in a real browser. The first visit adds `?i=1` (its JavaScript cookie check).
- **DNS delay.** The new subdomain resolved only some minutes after account creation.
