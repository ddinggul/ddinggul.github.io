# ddinggul.github.io

Personal academic website of **Junseo Choi (최준서)** — M.A. student in English Linguistics (Phonetics), Hanyang University.

Live: <https://ddinggul.github.io/>

A static site — plain HTML, CSS, and vanilla JavaScript. No framework, no build step, no package manager.

## Structure

```
.github/workflows/deploy.yml   GitHub Actions → GitHub Pages (uploads ./site)
site/                          ← everything that is published
  index.html                   About (landing page)
  research.html                Research interests, ongoing work, proposed direction
  projects.html                Projects, grouped: research software / speech & language AI / previous
  publications.html            Publications by type (empty states until entries exist)
  skills.html                  Skills as TextGrid tiers
  cv.html                      Academic CV (print-friendly)
  contact.html                 Contact links
  styles.css                   The whole design system (tokens at the top)
  app.js                       Theme, language, mobile menu, small helpers
  favicon.svg
  sitemap.xml, robots.txt
CLAUDE.md                      Development rules and design principles
```

Optional folders you can create when needed (they are referenced by templates, not yet present):

- `site/images/` — `profile.jpg` (portrait), project screenshots
- `site/files/` — `cv.pdf`, paper PDFs

## Editing content

Every page is a hand-written HTML file. The header, nav, and footer are **copied into each page** — if you change one (e.g. add a nav item), change all seven.

### Bilingual text

Every visible string comes in a pair:

```html
<span data-lang="en">English text</span>
<span data-lang="ko">한국어 문장</span>
```

CSS shows one of the two based on `<html data-language>`. Korean page titles live in `<title data-ko="…">`.

### Common tasks

| Task | Where | How |
| --- | --- | --- |
| Add a portrait | `index.html` | Save `site/images/profile.jpg` (4:5), uncomment the `<img>` in `.profile-photo-wrap`. Initials hide automatically. |
| Add a news item | `index.html` → *Recent updates* | Copy the commented `timeline-item` template; newest first. |
| Add a project | `projects.html` | Copy the commented project template into the right group. Only include fields you can confirm. |
| Add a publication | `publications.html` | Copy the commented `pub-entry` into the right category's `<ol>`. The "None yet" line hides itself. |
| Add a skill | `skills.html` (+ the skills block in `cv.html`) | Add `<li>` to a tier. Tiers marked `hidden` are empty — fill, then remove `hidden`. |
| Add a CV PDF | `site/files/cv.pdf` | The download button on `cv.html` appears automatically once the file exists. |
| Fill CV sections | `cv.html` | *Research experience*, *Teaching*, *Awards* are `hidden` templates. Fill and remove `hidden`. |
| Add Scholar / ORCID | `index.html` → *Links* | See the commented example. Never add a link before the profile exists. |

After adding a page, also add it to `sitemap.xml` and to the nav of every page.

## Run locally

Any static file server works. From the repository root:

```sh
cd site
python3 -m http.server 8000
# open http://localhost:8000
```

Opening the files directly (`file://`) mostly works, but the CV-PDF auto-detection only runs over http(s).

## Deploy

Push to `main`. `.github/workflows/deploy.yml` uploads `./site` as the Pages artifact and deploys it — there is no build step. The workflow can also be started manually (*Actions → Deploy to GitHub Pages → Run workflow*).

Repository settings: *Pages → Source* must be **GitHub Actions**.
