# Deployment and launch

## Hosting platforms (all must use HTTPS)
| Platform | Use | URL | HTTPS |
|---|---|---|---|
| InfinityFree (free plan, account created 2026-11-27) | website hosting, free subdomain | https://didarbakir.freedev.app | yes; http is redirected with a 301 and HSTS is sent (T-11, T-15) |
| GitHub | public source repository | https://github.com/didarrr1/tsis01-24B031711 | yes |

No other platform is used. Claude Code runs locally and has no hosted project page.

## Public URL
https://didarbakir.freedev.app. The root redirects to `/kk/`, `/ru/` or `/en/` (saved or browser language), and
each language has 4 pages.

## Release tag
- `v1.0` is created on the final commit after the last test round: `git tag v1.0` and `git push origin v1.0`.
- The full 40-character SHA (`git rev-parse v1.0`) goes into the MS Form and into `submission/04_Demo.txt`.

## Launch date
- **First public deployment:** 2026-11-27.
- **Releases since then:**

| Date | Release | Upload method |
|---|---|---|
| 2026-11-27 | first release | part typed in the File Manager editor, the rest via Upload & Unzip |
| 2026-11-28 | school data | zip |
| 2026-11-28 | `.htaccess` cache fix | edited in the File Manager |
| 2026-11-30 | template markers and review fixes | zip |
| 2026-11-30 | cache-busting fix D-04 | zip |
| 2026-11-30 | iteration-3 visual redesign | zip |
| 2026-11-30 | iteration-4 terminal and clock; console-error fix D-06 | zip (two uploads) |
| 2026-11-30 | iteration-5 Almaty clock and map, site icon, school honours and olympiads | zip (two uploads) |
| 2026-12-01 | iteration-6 photo of Didar instead of the SVG avatar | zip |

- **Final release `v1.0`:** the date of the tag.

## Screenshots
| File | Shows |
|---|---|
| `evidence/deploy_01_live_https_ru_home.jpg` | first live page over HTTPS |
| `evidence/deploy_02_live_kk_education_mobile.jpg` | Kazakh page at 375 px |
| `evidence/deploy_03_live_kk_education_school.jpg` | school added, after the cache fix |
| `evidence/v3_05_live_en_home_dark.jpg`, `v3_06_live_ru_experience_375.jpg` | the live site after the iteration-3 redesign |
| `evidence/t01_*.jpg` to `t08_*.jpg` | the test screenshots from 2026-11-30 (desktop, 375 px, KK/RU/EN, keyboard, mobile menu) |

## Checks on hosted site
- **Deployment procedure:** build, then `npm run check` (19/19), then zip `src/`, then File Manager **Upload &
  Unzip** into `htdocs/`. After that, the live checks run in a real browser.
- **What was checked on the live site** (results in `tests.csv`):
  - all 12 pages return 200 with the right `lang` and Kazakh, Russian or English titles;
  - the language switch keeps the page;
  - all 23 subjects are shown in each language;
  - internal and external links work;
  - the 375 px layout has no horizontal scroll and the menu works;
  - the skip link and focus work;
  - the headers are present (CSP, HSTS, X-Frame-Options, nosniff, Cache-Control);
  - a nested missing path returns 404 with styles;
  - UTF-8 and Kazakh letters render correctly.
- **Served files match the build:** `/en/index.html` is the same length as the local build (T-20).

## Hosting limitations
- **Bot protection:** InfinityFree blocks non-browser clients (`curl` gets an empty reply). The first visit adds
  `?i=1` and sets a technical `__test` cookie, which the privacy statement discloses. Automated checks therefore
  have to run in a real browser.
- **Caching:** by default HTML was cached for 30 days (D-03). The cache rules in `.htaccess` fixed it. Browsers that
  had already cached old CSS/JS needed content-hashed URLs (D-04).
- **Upload:** there is no Git deploy on the free plan. Uploads go through the File Manager (Upload & Unzip). FTP
  would need the hosting password, which is deliberately not given to any tool.
- **Platform limits:** no PHP `mail()` on the free plan (one reason for having no contact form). The banner ads are
  shown only in the InfinityFree dashboard, not on the site.
- **DNS delay:** a new subdomain resolves only some minutes after the account is created.
- **LinkedIn:** it shows a login wall to logged-out visitors, so the profile link cannot be fully checked
  automatically.
