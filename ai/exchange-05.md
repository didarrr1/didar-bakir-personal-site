---
id: 5
date: 2026-11-30
tool: Claude Code (Claude desktop app, Code tab)
model: Claude Opus 5.5 (claude-opus-5-5), effort medium
stage: refactoring
---
## Prompt summary
After the course published the Submission Guide and the repository template, restructure the project to the
required layout and produce everything the guide requires.

## Exact prompt
```
давай сделай все что требуется
```
English translation: "Go ahead, do everything that is required."

Context given with it (the previous messages of this session): the Submission Guide (4 pages), the template zip
listing and the gap list the assistant had produced ("what is missing by the criteria").

## Complete response
The assistant's visible messages for this request, copied word for word from the session transcript (tool calls and their raw output are not shown):

Делаю всё по порядку. Два пункта остаются за тобой: ручной тест и контрольные точки. Их места в документах подготовлю и честно отмечу, что они ещё не заполнены.

Обновляю генератор: он теперь лежит в `build/`, собирает сайт в `src/` и ставит метки для автопроверки.

Все 16 автопроверок прошли. Собираю новый архив и делаю коммит перестройки.

Пишу T1: `01_requirements.md` по шаблону и `requirements.csv`. 8 AC остаются, добавляю пункты второй итерации.

T1 готов: 11 FR, 9 NFR, 8 US, 8 AC, две итерации. Пишу T2, контент и приватность.

Пишу T3: диаграммы в редактируемом исходнике Mermaid и наброски экранов в SVG.

Теперь доступность (R-03, R-07, R-10), заголовки безопасности (R-01) и отдельная страница 404 с абсолютными путями (R-02).

Расширяю автопроверку по замечанию R-08: каждая метка `data-section` должна стоять на своей странице ровно один раз.

Все 17 проверок прошли. Переписываю `AGENTS.md` (R-09), `README.md` и `LICENSES.md` по разделам шаблона.

Исправления в коммите `53a798a`, архив пересобран. Пока продолжаю документы: наброски экранов и `03_design.md`.

Наброски экранов готовы. Для отчёта нужны картинки диаграмм, поэтому рендерю Mermaid в браузере.

На диаграмме компонентов устаревшие цифры (16 проверок, 13 HTML). Исправляю исходник и рендерю заново.

Наброски экранов выглядят нормально. Пишу `03_design.md`.

Пишу `05_ai_review.md` и `ai/exchange-06.md`. В них дословный промпт рецензенту, его полный ответ и мои решения.

Ревью задокументировано. Коммичу и перехожу к шагам, где нужен ты.

## Output used
- **Refactoring (commit 7c05394):** the generator moved to `build/`, the generated site now lives in `src/` (as
  uploaded to htdocs), and the documents were renamed to the template names.
- **Grader markers:** `data-testid` and `data-section`.
- **New `build/tools/check.mjs`:** 16 checks, later 18.

## Problems found
- **Locked folder.** The old `dist/` folder was locked by the shell, which caused EBUSY (D-02, fixed earlier).
- **Duplicate markers.** Markers were duplicated inside pages; the review (R-08) found this and check A-17 now
  prevents it.
- **Lost GitHub session.** The repository could not be renamed until the student signed in to GitHub again in the
  browser pane.

## Changes made
- **Files moved:**

  | From | To |
  |---|---|
  | `build.mjs` | `build/build.mjs` |
  | `content/` | `build/content/` |
  | `src/assets` | `build/assets` |
  | `src/root` | `build/root` |
  | `tools/` | `build/tools/` |
  | the generated `dist/` | the committed `src/` |

- **npm scripts:** `build`, `check`, `start`.
- **Repository renamed** to `tsis01-24B031711`.
- **New docs and evidence:** `docs/01..08`, the CSV files, the diagrams and `ai/exchange-01..06`.

## Verification sources
- `npm run check`: all checks PASS (`docs/evidence/automated_checks.txt`).
- The `git log` renames show the move history.
- Live checks after the upload (`docs/tests.csv`).
- https://github.com/didarrr1/tsis01-24B031711 returns 200.
