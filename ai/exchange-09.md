---
id: 9
date: 2026-11-30
tool: Claude Code (Claude desktop app, Code tab)
model: Claude Opus 5.5 (claude-opus-5-5), effort medium
stage: implementation (iteration 5, map, icon, new facts)
---
## Prompt summary
Add a map under the clock and switch the clock to Almaty. Later in the same iteration: give the site an icon for the browser tab, and add the school honours and the English olympiads.

## Exact prompt
```
а ты можешь добавить карту под local time и лучше да измени на алмату
```
English translation: "Can you add a map under the local time, and better change it to Almaty." Follow-up messages in the same iteration: a screenshot of the browser tab with "add something to the avatar" (the site had no favicon) and "at school I was an olympiad participant in English, can you add it, and I graduated from school with a red certificate (honours)".

Context given with it: the previous messages of this session (the live site after iteration 4 and the rule of no third-party requests).

## Complete response
The assistant's visible messages for this request, copied word for word from the session transcript (tool calls and their raw output are not shown):

Сделаю. Часы переключу на **Алматы**, а под ними поставлю схематичную карту Казахстана с отмеченным Алматы. Карту нарисую сам как SVG, без внешних карт вроде Google или OSM: они нарушили бы CSP и правило «без сторонних сервисов».

Сборка и проверки прошли. Смотрю карту в браузере.

Форма Казахстана узнаётся, Алматы отмечен точкой с пульсацией. Проверяю на телефоне.

## Output used
- **Commit bcf15cc:** an Almaty clock and a schematic SVG map of Kazakhstan (`kzMap()` in `build.mjs`), with localized `aria-label` and labels.
- **Commit 1f79b25:** the site icon (`favicon.svg`, `favicon.ico`, `apple-touch-icon.png`).
- **Commit ba659ee:** the school honours and the English olympiad participation in kk/ru/en.

## Problems found
- **Map:** an embedded Google or OpenStreetMap map was not used, because it would load third-party content and break the CSP `'self'` policy. A self-drawn SVG was used instead.
- **Olympiad:** the olympiad level and result were not given, so the site only says "took part"; nothing was invented.
- **Console output:** a Unicode print error in the helper script. It affected the console output only; the content files were written correctly and checked with grep.

## Changes made
- **Code:** `build/build.mjs` (`KZ` polygon, `kzMap()`, icon links on all pages); `build/assets/favicon.svg`; `build/root/favicon.ico` and `apple-touch-icon.png`; CSS for `.kz-map`.
- **Content:** `common.json` school line; achievements in 3 languages.
- **Licences:** `LICENSES.md` rows for the icon.

## Verification sources
- `npm run check`: 19/19 PASS.
- Local tests on desktop and at 375 px.
- Live test T-24: 12 pages, the new facts in 3 languages, the clock city, the map, the icons, a clean console.
- Screenshots `docs/evidence/v5_*.jpg`.
