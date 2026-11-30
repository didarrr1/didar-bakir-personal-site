# Content, privacy and ethics

## Content inventory (kk, ru, en)
All visible text lives in `build/content/{kk,ru,en}.json`. Check A-12 verifies that the three files have identical
keys and list lengths, so every item exists in all three languages.

| Block (data-section) | Page | Items | Source | Owner | kk | ru | en |
|---|---|---|---|---|---|---|---|
| intro | Home | name, role line, lead, favourite quote (replaced the status line on 2026-12-01), "About me" | CV (summary); the quote is a well-known saying chosen by Didar, shown without attribution | Didar Bakir | ✓ | ✓ | ✓ |
| activities | Home | interests (3), hobbies (3), achievements (4), extracurricular (2) | CV and Didar's messages (2026-11-27/28) | Didar Bakir | ✓ | ✓ | ✓ |
| plans | Home | future plans (3) | CV (career goal, expected graduation 2028) | Didar Bakir | ✓ | ✓ | ✓ |
| education | Education | KBTU, major, years; school: BIL Turkestan, 2024 | CV, Didar's message 2026-11-28 | Didar Bakir | ✓ | ✓ | ✓ |
| subjects | Education | 23 completed subjects in 4 semesters, course code + one-line description | Didar's screenshots of the KBTU transcript (course names only) | Didar Bakir; KBTU course names | ✓ | ✓ | ✓ |
| activities | Experience | job at ALEMLINE LLP (2021-2023), 4 duties | CV | Didar Bakir | ✓ | ✓ | ✓ |
| (certificates, skills) | Experience | 3 courses/certificates, 6 skill groups | CV | Didar Bakir | ✓ | ✓ | ✓ |
| projects | Experience | 3 course projects with GitHub links | Didar's public repositories (github.com/didarrr1) | Didar Bakir | ✓ | ✓ | ✓ |
| contact | Contact | university email, LinkedIn, GitHub | CV; email approved 2026-11-27 | Didar Bakir | ✓ | ✓ | ✓ |
| privacy | Contact | 3 privacy statements | written for this site | Didar Bakir | ✓ | ✓ | ✓ |
| UI | all | menu, buttons, skip link, footer, page titles, meta descriptions | written for this site | Didar Bakir | ✓ | ✓ | ✓ |

**Photographs, icons, certificates, external items:**
- One photograph: Didar's own portrait on Home (`build/assets/avatar.jpg`), sent by him for publication on
  2026-12-01, cropped and saved without EXIF metadata. Its alt text is localized (check A-09).
- No logos, certificate images, web fonts or third-party code are used. The site uses system fonts only; the icons
  are drawn for this site.
- The only external items are links to Didar's own LinkedIn and GitHub pages and to his three public repositories
  (see `LICENSES.md`).

## Public / private / omitted
| Personal detail | Class | Reason |
|---|---|---|
| Full name (Didar Bakir / Дидар Бакир / Дидар Бәкір) | public | needed for a personal website |
| University, major, study years, current year | public | required content |
| Previous school (BIL Turkestan) and graduation year 2024 | public | required content; given by Didar |
| Completed subject names and codes | public | required content; names only |
| Grades / GPA | omitted | forbidden by the brief; the subject list explicitly says grades are not published |
| Work experience (company, town, years, duties) | public | evidence of skills; given in the CV |
| Certificates (names, issuers, month) | public | achievements |
| Chess: 2nd place, republican tournament, Shymkent; chess classes 2017-2018 | public | achievements given by Didar; the tournament year is not stated because Didar did not give it |
| Karate classes 2016-2017; 2nd place at a tournament in Saryagash | public | given by Didar on 2026-11-30 |
| Football 2017; 3rd place at the city tournament in Shymkent | public | given by Didar on 2026-11-30 |
| City shown in the clock widget and on the map (Almaty) | public | chosen by Didar for the clock; city level only, no address |
| School graduated with honours (2024) | public | given by Didar on 2026-11-30; it is an achievement, and no individual grades are published |
| Took part in English language olympiads at school | public | given by Didar on 2026-11-30; no level or result was given, so none is shown |
| Hobbies (football, chess, reading) | public | required content |
| University email d_bakir@kbtu.kz | public | contact method approved by Didar on 2026-11-27 |
| LinkedIn and GitHub profiles | public | professional links |
| Personal Gmail address | omitted | not needed; the university email is enough |
| Phone number (in the CV) | omitted | forbidden by the brief (check A-14) |
| Home address, city of residence beyond "Almaty" | omitted | not needed |
| Student ID 24B031711 | private | used only in the repository name and the submission form, not on the website |
| Portrait photo of Didar | public | sent by Didar for the Home page on 2026-12-01; metadata removed |
| Other photos of Didar or of other people | omitted | not needed; no login area for private photos |
| Hosting and GitHub account credentials | private | never stored in the repository |

## Permissions
- **Other people:** no information or photographs about other people are published. The company ALEMLINE LLP
  appears only as Didar's former employer, a fact from his CV.
- **KBTU course names:** used to describe Didar's own studies. No KBTU logos or materials are copied.
- **Didar's own data:** every item was supplied by Didar (CV, screenshots, chat messages of 2026-11-27 and
  2026-11-28). He chose to publish the university email instead of the personal one.

## Risk assessment: oversharing, copyright, false claims, bias, account security
| Risk | Assessment | Control |
|---|---|---|
| Oversharing | The CV contains a phone number and a personal email, and the transcript screenshots contain grades. | None of these were copied into the content. Check A-14 searches all files for phone patterns. Grades are never part of the data model. |
| Copyright | Low: all text was written for this site, with no images, icons or fonts. | `LICENSES.md` lists the code licence (MIT) and states that no third-party assets are used. |
| False claims | AI assistants tend to fill gaps with plausible details, e.g. a tournament year or a school name. | The AI was told to use only supplied facts. Missing facts were left out until Didar gave them, e.g. the school until 2026-11-28. The tournament year is still not stated. |
| Bias in generated text | AI text can exaggerate ("expert", "passionate"). | Neutral wording: "basics", "assisting with", "in progress". The subject descriptions are short and factual. Didar reviews the text. |
| Account security | The InfinityFree and GitHub accounts control the live site and the code. | Didar logged in himself, and the AI agent never handled passwords. The generated hosting password was not copied anywhere. No credentials are in the repository (secret scan in `04_testing.md`). |

## Contact method
- **Email:** the university address `d_bakir@kbtu.kz` (a `mailto:` link) and a LinkedIn message. No contact form.
- **No data collected:** the site stores no messages, collects no data and sets no cookies. The only browser storage
  is the language choice in `localStorage`, which never leaves the browser.
- **Nothing exposed:** neither the phone number nor the personal email is published.
