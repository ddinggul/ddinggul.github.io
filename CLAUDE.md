# CLAUDE.md — ddinggul.github.io

Personal academic site of Junseo Choi (M.A. student, English Linguistics / Phonetics, Hanyang University).
Concept: **Academic homepage — a quiet researcher's page (al-folio-style) for an academic & research engineering portfolio.**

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

- Academic personal-homepage register: one readable column (`--shell` 920px), profile block with name/role/bio/links + photo on About, then News, Selected publications, interests, projects, education.
- Typography: Source Serif 4 for headings, Source Sans 3 for body, Source Code Pro only for BibTeX. Korean falls back to Pretendard. Name in h1 as `<strong>First</strong> Last`.
- Palette: black & gold. Dark (default) = warm black paper + gold `--accent`; light = ivory paper + darker antique gold (kept ≥ 4.5:1). Gold is the only accent. Hairline section rules (`.section-head` border-bottom with a short gold segment), `--line-soft` between items, 6px radius on boxes, no shadows except the mobile menu.
- Identity: phonetics × speech AI. About has a "Phonetics × Speech AI" line above the name and a `.signal-figure` (waveform + TextGrid tier → frame embeddings for /spiːtʃ/). It is a hand-made schematic and its caption must keep saying "illustrative — not measured data".
- Publications: year/venue chip (first span of `.pub-line`, or `.pub-venue-tag`), bold title, own name `.pub-self` bold + underlined, links as small outlined uppercase buttons.
- Status badges: `.status` (outline), `.status--active` (filled tint), `.status--proposed` (dashed).
- Avoid: neon, decorative gradients, glassmorphism, heavy animation, progress bars. No entrance animations; transitions respect `prefers-reduced-motion`.
- Name IPA is `/dʒun.sʌ tʃʰwe/` (ㅈ = dʒ, ㅊ = tʃʰ). Favicon: gold "JC" on black with a gold rim.

## CSS conventions

- All colors via tokens at the top of `styles.css`; light in `:root`, dark in `[data-theme="dark"]`. Text tokens must keep ≥ 4.5:1 contrast on `--paper` and `--surface` (`--faint` is the floor).
- Reuse components before adding new ones: `.section-head`, `.timeline-item` (`.news-list` variant), `.research-item`, `.interest-index`, `.cards`, `.project`, `.meta-list`, `.inline-list`, `.tg-row`, `.pub-group`, `.pub-entry`, `.empty-state`, `.status`, `.text-link`.
- `[hidden]` is forced to `display:none !important` — use the attribute for unfilled sections.
- Breakpoints: 1180 (brand IPA hides), 960 (nav collapses to menu), 900 (card grids → 1 col), 760 (label|content grids stack, photo above name), 600.
- Print styles at the end of the file (white paper, no nav/decoration, URLs after external links) — check `cv.html` print preview after layout changes.

## Verifying changes

No test suite. Before reporting done: serve `site/` locally (`python3 -m http.server`), check every page in both themes and both languages, mobile menu (open, Escape, outside click), no console errors, no horizontal overflow at 360px, internal links/anchors resolve. Don't claim checks you didn't run.
