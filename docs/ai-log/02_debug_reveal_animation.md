# AI exchange 02 - debugging: page sections invisible (2026-11-27)

- **Tool:** Claude Code
- **Model:** Claude Opus 5.5

## Problem
In the first build, sections faded in with an IntersectionObserver (`opacity: 0` → `1`). In the Claude browser pane
at 375 px they stayed almost invisible (screenshot `docs/evidence/v0_03_defect_reveal_invisible_mobile.jpg`).

## Diagnosis
A second attempt with a pure CSS animation still gave `opacity` = `0` after 1 s. `document.getAnimations()` showed
`currentTime: 0`: this browser was not advancing animations at all. Any visitor whose browser pauses or blocks
animations (power saving, some embedded views) would see empty pages. That is a dependability defect, not only a
problem of the test tool.

## Fix (accepted)
The animation now only moves blocks (`translateY`) and never sets `opacity: 0`. If the animation is paused, the text
is still readable. `prefers-reduced-motion` turns the animation off completely. The IntersectionObserver code was
removed (less JavaScript).

## Verification
After the rebuild, the mobile screenshot `v0_04_en_experience_mobile_menu.jpg` shows readable text and a working
menu, with `scrollWidth` = `innerWidth` = 375 (no horizontal scroll).
