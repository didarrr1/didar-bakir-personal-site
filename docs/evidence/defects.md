# Defect log

| ID | Found | Where | Defect | Fix | Verified |
|---|---|---|---|---|---|
| D-01 | 2026-11-27 | local, 375 px | Sections stayed invisible: the reveal animation started at `opacity: 0`, and a browser that pauses animations never showed the text. | Animation uses only `translateY`; IntersectionObserver removed (`docs/ai-log/02_debug_reveal_animation.md`). | `v0_04_en_experience_mobile_menu.jpg` |
| D-02 | 2026-11-28 | build | `npm run build` failed with `EBUSY` when the `dist/assets` folder was open in another program. | `build.mjs` empties `dist/` file by file instead of deleting the folder. | rebuild succeeds while the folder is open |
| D-03 | 2026-11-28 | live site | After the second upload, the browser still showed the old Education page: InfinityFree sends `Cache-Control: max-age=2592000` (30 days) for HTML, so updates could stay invisible for a month. | `.htaccess`: HTML `no-cache, must-revalidate`, CSS/JS `max-age=3600`, plus mod_expires rules. | live headers: `/kk/education.html` `no-cache, must-revalidate`; `/assets/style.css` `public, max-age=3600`; `deploy_03_live_kk_education_school.jpg` |
