# Requirements baseline

The baseline was written on 2026-11-27, before any code was generated (iteration 1), and extended on 2026-11-28 and
2026-11-30 (iteration 2). The full list of requirements with stable IDs is in [`requirements.csv`](requirements.csv):
14 FR, 9 NFR, 8 US and 8 AC.

## Target audience
- KBTU teachers (Software Engineering course, TSIS #01 grading).
- Internship recruiters in networking and IT infrastructure.
- Classmates and other students.

## User goals
- Understand in about 10 seconds who Didar is: Information Systems student at KBTU, interested in networks and
  network security.
- See his education: KBTU, the major, completed subjects and the previous school.
- See proof of skills: work experience, certificates, projects with public source code.
- Read everything in Kazakh, Russian or English, on a phone or a computer.
- Contact him professionally without the site exposing private data.

## Scope
- A static personal website with 4 pages per language (Home, Education, Experience & Projects, Contact), 12 pages in
  total, plus a language chooser at the root.
- The site is generated from one content file per language by `build/build.mjs`.
- It is hosted on InfinityFree at https://didarbakir.freedev.app over HTTPS.

## Constraints
- **Cost:** free tools only. No paid hosting, domain or AI subscription.
- **Hosting:** the InfinityFree free plan. Upload is through the File Manager; bot protection blocks non-browser
  clients; no PHP mail.
- **Deadline:** 2026-12-06 23:59 (UTC+5). Grading is done through MS Forms with `submission.json` and the v1.0 commit.
- **Repository:** public. It must follow the course structure (`src/` as uploaded to htdocs, `docs/`, `ai/`,
  `submission/`).
- **Content:** truthful information only, from Didar's CV, his subject list and his messages.

## Risks
| ID | Risk | Mitigation |
|---|---|---|
| RK-01 | Mistranslation, especially in Kazakh | short, simple sentences; review by Didar (a native speaker); identical keys across languages (check A-12) |
| RK-02 | Oversharing personal data | classification in `02_content_privacy.md`; no phone, address or grades (check A-14) |
| RK-03 | AI-invented facts | every fact comes from the CV or a message from Didar; missing data stays out (e.g. the school until 2026-11-28) |
| RK-04 | Hosting downtime, caching or DNS delay | browser-based live checks after every upload; cache headers fixed (D-03) |
| RK-05 | Losing the source | public GitHub repository and local copies; the build is reproducible with one command |

## Exclusions
- No login area, contact form, database, analytics, cookies or trackers.
- No grades, documents, home address, phone number, student ID or private photos.
- Didar's own portrait photo is shown on Home (sent by him for publication on 2026-12-01); no other photos.

## Backlog and iterations
| Priority | Item | Iteration | Status |
|---|---|---|---|
| Must | FR-01 to FR-10, NFR-01 to NFR-08, three languages | 1 | done 2026-11-27 (commit 20c5ed8) |
| Must | Previous school (FR-03): BIL Turkestan, 2024 | 2 | done 2026-11-28 (5adef31) |
| Should | Hobbies (football, chess, reading), chess 2nd place in Shymkent, university email | 2 | done 2026-11-27/28 (c2eef21, 5adef31) |
| Must | Grader markers (FR-11), template repository structure | 2 | done 2026-11-30 (7c05394) |
| Must | HTML caching fix (NFR-09, defect D-03) | 2 | done 2026-11-28 (5a6c162) |
| Should | Translation review by Didar (Kazakh) | 2 | open |
| Should | Visual design: the site looked too plain and grey (student feedback 2026-11-30); network theme, avatar, icons, stats, chips, timeline | 3 | done 2026-11-30 (a3603cf) |
| Should | Interactive terminal (FR-12), live clock (FR-13); karate, football and chess-class achievements | 4 | done 2026-11-30 (f0e81d8, 6b21e1f) |
| Should | Clock city changed to Almaty and a schematic SVG map of Kazakhstan (FR-13); site icon (FR-14); school honours and English olympiads | 5 | done 2026-11-30 (bcf15cc, 1f79b25, ba659ee) |
| Should | Real photo of Didar instead of the SVG avatar (he sent his own portrait on 2026-12-01) | 6 | done 2026-12-01 |
| Could | Dark/light theme switch | - | not planned for v1.0 |
| Won't | Login area, contact form | - | excluded |

**What changed after each iteration**
- **Iteration 1, 2026-11-27:** the baseline above and the first generated version. Data missing from the CV (school,
  hobbies) was left out, not invented.
- **Iteration 2, 2026-11-27 to 2026-11-30:** Didar's extra data was added (hobbies, chess result, email, school).
  Defects D-01 to D-03 found in testing were fixed. After the course Submission Guide was published on 2026-11-30,
  the repository was restructured to the course template and the automated-check markers were added (FR-11).
- **Iteration 3, 2026-11-30:** after the first v1.0 tag Didar said the site looked "grey, with nothing". The visual design was redone: a network-themed hero, an own SVG avatar (the stock silhouette he sent was not used because of the placeholder rule and its unknown licence), stats, section icons, coloured cards, skill chips and an experience timeline. Contrast was re-checked and the tests re-run (T-22).
- **Iteration 4, 2026-11-30:** Didar asked for the interactive terminal and a live clock for Shymkent, and gave new facts: chess classes 2017-2018, karate classes 2016-2017 with 2nd place at a tournament in Saryagash, and 3rd place at the 2017 city football tournament in Shymkent. Defects D-05 (terminal overflow at 375 px) and D-06 (CSP console error) were found and fixed; regression test T-23.
- **Iteration 5, 2026-11-30:** at Didar's request the clock now shows Almaty, with a schematic map of Kazakhstan under it. A site icon (favicon) replaced the browser's default globe. New facts from Didar: he graduated from school in 2024 with honours, and he took part in English language olympiads at school. No level or result was given, so none is shown. Regression test T-24.
- **Iteration 6, 2026-12-01:** Didar sent his own portrait photo and asked to put it in place of the SVG avatar. It was cropped to a square, resized to 320 px and saved as a JPEG without metadata (`build/assets/avatar.jpg`, 13 KB); the alt text now says "Photo of Didar Bakir" in all three languages. On the same day, at his request, the status line under the introduction ("looking for an internship...") was replaced by his favourite quote ("Only those who never try anything new never make mistakes"), in all three languages; it is also printed by the terminal command whoami. Regression test T-25.
- **Teacher checkpoints:** none took place (see `08_checkpoints.md`). The Submission Guide of 2026-11-30 was the only external input that changed the plan.
