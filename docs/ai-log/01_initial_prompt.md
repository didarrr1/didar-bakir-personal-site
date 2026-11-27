# AI exchange 01 - initial implementation prompt (2026-11-27)

- **Tool:** Claude Code (Claude desktop app, Code tab)
- **Model:** Claude Opus 5.5 (`claude-opus-5-5`), effort "medium"

## Exact prompt (student, original Russian)
> вот что я прошел
> нужно сперва сделать сайт потом уже будем исправлять и данные постепенно будут добавлятся

## Attached context
- The TSIS #01 slides (Lesson 14).
- The student's CV (`Didar_Bakir_CV.pdf`).
- Two screenshots of completed subjects (2024-2025 autumn/spring, 2025-2026 autumn/spring).
- The requirements baseline in `docs/requirements.md`.

## How the assistant interpreted the prompt
- Build a first usable version: a static, trilingual (kk/ru/en) site generated from one content file per language.
- Use only facts from the CV and the subject list.
- Hide data that is still missing (the previous school) instead of inventing it.
- Do not publish the phone number or the email.

## First usable output
- Commit `v0` (see `git log`): `build.mjs`, `content/*.json`, `src/`, generated `dist/`.
- Screenshots: `docs/evidence/` (first build, desktop and mobile).
