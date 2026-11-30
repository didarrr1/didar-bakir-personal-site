# Reflection (400-600 words)

## From first prompt to launch
My first prompt was short: I sent my CV and screenshots of my completed subjects and asked the assistant (Claude Code
with Claude Opus 5.5) to "build the site first and fix it later". Before any code, we wrote a requirements
baseline: 10 functional requirements, 8 non-functional requirements and 8 user stories with acceptance criteria.

The first usable version was a small static site generator. All text sits in one JSON file per language, and the
generator produces four pages in Kazakh, Russian and English. The CV did not contain my school or my hobbies, so the
assistant left those blocks out instead of inventing them. I added them later: BIL Turkestan (2024), football, chess,
reading, and my second place in a republican chess tournament in Shymkent.

Deploying to InfinityFree changed the project more than I expected. I had to create the hosting account myself
because of a CAPTCHA, and the files had to go through the File Manager, because the assistant cannot pick files on my
computer. After the second upload my Education page still looked old. We found that the host cached HTML for 30
days. Later, browsers also kept old CSS and JavaScript. These two problems (D-03 and D-04) taught me that "uploaded"
does not mean "visible".

On 30 November the teacher published the Submission Guide and a repository template. I renamed the repository to
tsis01-24B031711 and moved the generator into build/, with the site in src/. I also added the data-testid and
data-section markers for the automated grader. Finally, because the site looked grey, we redesigned it with a network theme and my own SVG avatar.

## What I verified
- **Automated checks.** I ran 18 static checks on every build. They cover the markers, the page language, meta
  tags, broken links, http assets, identical keys in all three content files, Kazakh letters and the absence of a
  phone number.
- **The live site.** I tested it in a real browser, because InfinityFree blocks curl. I clicked the language
  buttons, measured the layout at 375 pixels, pressed Tab and Escape, read the response headers and requested a
  missing page.
- **Agentic review.** A second, read-only agent reviewed the code. I accepted eight findings and rejected one: the
  root page keeps redirecting by language, because that is a deliberate design decision.
- **A finding I corrected.** The reviewer suggested mentioning localStorage in the privacy statement. When I checked
  the live site I saw that the hosting itself sets a __test cookie. So our sentence "this website does not use
  cookies" was false, and the corrected statement now names both.
- **Mistakes I recorded.** Two failed tests (T-12 and T-13) and one false alarm from my own test script are in the
  documentation.

## Remaining limitations
- The manual test with another person found no problems, but I did not record the tester's device or a screenshot.
  No teacher checkpoint took place, and the documents say so.
- I tested only in Chromium; Firefox and Safari are untested.
- My LinkedIn profile cannot be checked without logging in.
- The translations were generated with AI help, and I still have to review the Kazakh text myself.
- The site has no photo, and the chess result has no year.
- Every update needs a manual zip upload.

## Next improvement
Next I would add a GitHub Action that runs
`npm run check` on every push, and a Lighthouse accessibility audit. The main lesson for me: the AI made writing the
code fast, but checking every claim on the real hosted site took most of the time and found most of the problems.
