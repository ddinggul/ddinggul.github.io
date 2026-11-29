# CLAUDE.md — ddinggul.github.io

Personal academic site of Junseo Choi (M.A. student, English Linguistics / Phonetics, Hanyang University).
Concept: **Phonetic Editorial — an academic & research engineering portfolio.**

## Hard constraints

- Plain HTML + CSS + vanilla JS only. No frameworks, no Tailwind, no npm/build step, no backend, no database.
- Everything published lives in `site/`. The GitHub Actions workflow uploads `./site` as-is — don't change that.
- Deploy URL: `https://ddinggul.github.io/` (canonical URLs, OG tags, sitemap use it).
- Never commit, push, or deploy without the owner's explicit approval.
- Don't revert or delete the owner's uncommitted changes.

## Content honesty (most important rule)

- Never invent publications, DOIs, presentations, results, experiments, awards, teaching, skills, proficiency levels, or links.
- Interests ≠ work. Proposed research is labelled *proposed*; ongoing work says *ongoing / in development* and reports no results.
- Unknown fields are omitted, not guessed. Empty sections stay as `hidden` templates or a short empty state ("None yet").
- No placeholder/fake URLs. Optional files (e.g. `files/cv.pdf`) use `data-optional-file hidden` and are revealed by JS only if the file exists.
- Do not add lab-internal data, server details, source code, or links unless the owner confirms they are public.
- Decorative speech graphics (pitch contours etc.) must be visibly labelled as illustrative, not measured data.
- Skill levels are never shown as percentages or progress bars.

## Page anatomy (every page)

Copy-pasted, keep identical across all 7 pages (`check` by diffing the `<header>` blocks):

1. `<head>`: title (+ `data-ko`), description, canonical, theme-color, OG/Twitter, fonts, `favicon.svg`, `styles.css`, then `<script src="app.js">` **in head, not deferred** (applies theme/lang before paint).
2. Skip link → `#main`.
3. `.site-header` with nav order: About, Research, Projects, Publications, Skills, CV, Contact. Current page gets `aria-current="page"`.
4. `<main id="main" tabindex="-1">`, sections, then a `.page-next` link (chain: index → research → projects → publications → skills → cv → contact).
5. `.site-footer`.

New page ⇒ update every page's nav, the `.page-next` chain, and `sitemap.xml`.

## Bilingual

- Pairs of `<span data-lang="en">…</span><span data-lang="ko">…</span>` *inside* elements (spans become `display: inline`, so don't put `data-lang` on block elements).
- `app.js` sets `html[data-language]` and `html[lang]`, swaps `document.title` from `<title data-ko>`, updates toggle labels.
- Korean wraps by word (`word-break: keep-all` on body). Tracked uppercase labels get reduced letter-spacing under `[data-language="ko"]`.

## Preferences (app.js)

- localStorage `theme`: `dark` (default) | `light`. `language`: `en` (default) | `ko` (legacy `Kor` accepted).
- Dark mode is the default regardless of system preference — intentional.
- Storage access is wrapped in try/catch; changes sync across tabs via the `storage` event.

## Design principles

- Visual language from speech-science tools: Praat, TextGrid tiers, ToBI tone labels (`.tone[data-tone]`), IPA, registration ticks (`.ticked`), measurement grids.
- Editorial typography: Newsreader serif display (light weight), IBM Plex Sans body, IBM Plex Mono tracked uppercase labels. Korean: Gowun Batang / Pretendard.
- Hairline rules, the label | content tier grid (`--label-col`), and restrained gold/bronze accents. Ink rule (`--ink`) opens a section; `--line` separates items.
- Status marks are points on a point tier: `.status` (hollow), `.status--active` (filled), `.status--proposed` (dashed, muted).
- Avoid: neon, gradients as decoration, glassmorphism, SaaS-style rounded shadow cards, heavy animation, progress bars. Motion is limited to the entrance rise and the contour draw; all respect `prefers-reduced-motion`.
- Keep the gold/bronze palette and existing IPA (`/tɕun.sʌ tɕʰwe/`) and favicon concept (gold pitch contour on near-black).

## CSS conventions

- All colors via tokens at the top of `styles.css`; light in `:root`, dark in `[data-theme="dark"]`. Text tokens must keep ≥ 4.5:1 contrast on `--paper` and `--surface` (`--faint` is the floor).
- Reuse components before adding new ones: `.section-head`, `.timeline-item`, `.research-item`, `.interest-index`, `.cards`, `.project`, `.meta-list`, `.inline-list`, `.tg-row`, `.pub-group`, `.empty-state`, `.status`, `.text-link`.
- `[hidden]` is forced to `display:none !important` — use the attribute for unfilled sections.
- Breakpoints: 1180 (brand IPA hides), 960 (nav collapses to menu), 900 (single column), 760, 600.
- Print styles at the end of the file (white paper, no nav/decoration, URLs after external links) — check `cv.html` print preview after layout changes.

## Verifying changes

No test suite. Before reporting done: serve `site/` locally (`python3 -m http.server`), check every page in both themes and both languages, mobile menu (open, Escape, outside click), no console errors, no horizontal overflow at 360px, internal links/anchors resolve. Don't claim checks you didn't run.
