# Requirements baseline (iteration 1, written before code generation)

Date: 2026-11-27. Author: Bakir Didar (24B031711). Status: draft for Checkpoint #01.

## Audience, goals, scope
- **Audience:** KBTU teachers, internship recruiters (networking and IT infrastructure), classmates.
- **Visitor goals:** quickly understand who Didar is, what he studies, what he can do, and how to contact him
  professionally.
- **Scope:** a static personal website in Kazakh, Russian and English. It has 4 main pages: Home, Education,
  Experience & Projects, Contact. It is hosted on InfinityFree (free subdomain, HTTPS).
- **Constraints:**
  - free tools only;
  - no paid hosting or domain;
  - the InfinityFree free plan (PHP available, outgoing mail limited);
  - deadline 2026-12-06.
- **Exclusions:**
  - no login;
  - no database;
  - no grades, documents, home address or phone number;
  - no analytics or trackers.
- **Risks:**
  - mistranslation (mostly Kazakh);
  - oversharing personal data;
  - AI-invented facts;
  - InfinityFree downtime or HTTPS delay.

## Functional requirements
| ID | Requirement |
|---|---|
| FR-01 | Home page shows name, short introduction, current status and a clear language selector. |
| FR-02 | Every main page offers a language switch (KK / RU / EN) that opens the same page in the other language. |
| FR-03 | Education page shows KBTU, the major (Information Systems), the study years and the previous school. |
| FR-04 | Education page lists completed subjects by semester, each with a short accurate description. |
| FR-05 | Experience page shows work experience, certificates/courses, skills and course projects with safe public links. |
| FR-06 | Home page shows interests, achievements and extracurricular learning. |
| FR-07 | Home page shows future study and career plans. |
| FR-08 | Contact page gives professional links (LinkedIn, GitHub) and a short privacy statement. |
| FR-09 | Navigation menu works on every page, collapses into a menu button on small screens and marks the current page. |
| FR-10 | The site root sends the visitor to a language version (browser language, default English) and also lists all three. |

## Non-functional requirements
| ID | Category | Requirement |
|---|---|---|
| NFR-01 | Responsiveness | Usable from 320 px to 1920 px wide, with no horizontal scrolling. |
| NFR-02 | Usability | Any section is reachable in 2 clicks or fewer; terms are the same across the three languages. |
| NFR-03 | Accessibility | Semantic HTML, correct `lang`, alt text, keyboard navigation, visible focus, WCAG AA contrast, respects reduced motion. |
| NFR-04 | Privacy | No phone, address, grades, documents or IDs; every personal detail is classified (public / private / omitted). |
| NFR-05 | Security | HTTPS only; no secrets in the repo; no third-party scripts; Content-Security-Policy; no user input stored. |
| NFR-06 | Performance | Each page under 200 KB without photos; no framework; Lighthouse performance score of 90 or more on mobile. |
| NFR-07 | Maintainability | Content lives in one JSON file per language, separate from templates and CSS; the build is one command. |
| NFR-08 | Compatibility | Works in current Chrome, Firefox, Edge and mobile Safari/Chrome; UTF-8 renders Kazakh letters (ә, ғ, қ, ң, ө, ұ, ү, һ, і). |

## User stories (Given / When / Then)
| ID | Story | Acceptance criteria |
|---|---|---|
| US-01 | As a recruiter, I want a short introduction so that I know in 10 seconds who Didar is. | AC-01: Given the home page in any language, when it loads, then name, role and university are visible without scrolling on desktop and mobile. |
| US-02 | As a Kazakh-speaking teacher, I want to read the site in Kazakh. | AC-02: Given any page, when I choose "KK", then the same page opens in Kazakh, `<html lang="kk">`, and the menu, buttons, title and description are in Kazakh. |
| US-03 | As a visitor, I want to switch language without getting lost. | AC-03: Given page X in language A, when I switch to B, then I land on page X in B (not on the home page). |
| US-04 | As a teacher, I want to see completed subjects. | AC-04: Given the Education page, then all completed subjects are listed by semester with their course codes. |
| US-05 | As a recruiter, I want evidence of skills. | AC-05: Given the Experience page, then work experience, certificates and at least 2 projects with working public links are shown. |
| US-06 | As a mobile user, I want to navigate on a phone. | AC-06: Given a 375 px screen, when I open the menu button, then every page link is reachable and nothing overflows. |
| US-07 | As a privacy-aware visitor, I want to know what data the site collects. | AC-07: Given the Contact page, then a privacy statement says that no cookies, trackers or forms collect data. |
| US-08 | As a keyboard user, I want to use the site without a mouse. | AC-08: Given any page, when I press Tab, then a "skip to content" link appears first and every link shows a visible focus ring. |

## Backlog (prioritized)
| Priority | Item | Iteration |
|---|---|---|
| Must | FR-01-FR-10, NFR-01-NFR-08, three languages | 1 |
| Must | Previous school (FR-03): BIL Turkestan, 2024 - **done 2026-11-28** | 2 |
| Should | Hobbies (football, chess, reading), chess achievement, university email: **done 2026-11-27**; photo still open | 2 |
| Should | Translation review by the student (especially Kazakh) | 2 |
| Could | Dark/light theme switch, subtle scroll animations | 2 |
| Won't (this release) | Login area, contact form (mail is limited on the InfinityFree free plan) | - |

## Iteration log
- **Iteration 1 (2026-11-27):** baseline above, first AI-generated version of the site.
- **Iteration 2:** changes after Checkpoint #01/#02 feedback and the student's extra data (to be recorded).
