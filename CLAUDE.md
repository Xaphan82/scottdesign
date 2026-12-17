# scottdesign.info: portfolio site

Scott Andersen's product design portfolio. Its job is to get hiring managers to interview him.
Launch target: **Dec 18, 2026**, hosted on Cloudflare Workers as a static site (the domain scottdesign.info moves from Wix).

Scott designed every page on a design canvas. This repo turns those designs into a real
React + TypeScript site. He reviews each step in VS Code and is using the code to learn how it
works, so keep it readable, typed and commented where something isn't obvious.

## Source of truth

- `src/content/`: the site's text. Since Dec 15, 2026 this is the source of truth for copy; Scott edits it here.
- `design-handoff/designs/*.html` and `design-handoff/screenshots/*.png`: the original designs, desktop (1440px)
  and mobile (390px). **Retired:** Scott no longer references them and the site's copy has moved on from them.
  Don't update them; open them only to check original layout intent.
- `public/images/<project>/`: every image the site uses, already named. Do not rename or recompress without asking.
- `public/Scott-Andersen-Resume.pdf`: the resume every "Resume" link opens.

Never change copy, metrics or project order on your own; ask Scott.

### Canvas-only markup: do not port

The design files contain markup that exists only for the design canvas. Translate the intent, not the markup:
- `<x-dc>`, `<helmet>`, `<sc-if>`, `{{ ... }}` bindings and the `DCLogic` script → React state and JSX.
- `class="m"`, `$preview`, `hoverClass`/`hover-outline`/`hover-fill`, `.tbd`, `.ph`: leftovers, drop them.
- Hidden `<span id="selected-work">` / `<span id="work-...">` anchors with negative `top`: a workaround for the
  canvas. In the real site use `scroll-margin-top` on the target instead (see Behaviors).
- Separate desktop and mobile files → **one responsive site**, not two.

## Stack

- Vite + React + TypeScript (the repo was created from the `react-ts` template), strict TS.
- `react-router-dom` for routes. No other UI or CSS libraries.
- Plain CSS: global tokens and base styles in `src/index.css`, one CSS file per component next to it.
- Tests: Vitest, React Testing Library and jsdom (dev only). Component tests sit next to the component
  (`SiteHeader.test.tsx`); site-wide checks (links, images, content, build output) are in `src/site-tests/`;
  shared helpers in `src/test/`. GitHub Actions (`.github/workflows/ci.yml`) runs lint, build and tests on every push.
- Fonts: Inter Tight (400, 500, 600) and JetBrains Mono (400, 500). Self-host with `@fontsource/inter-tight`
  and `@fontsource/jetbrains-mono` (no third-party requests).
- Deploy: a Cloudflare **Worker with static assets** (not Pages), connected to this GitHub repo through Workers Builds
  (build command `npm test && npm run build`, so a failing test stops the deploy; deploy command `npx wrangler deploy`). Every push to `main` deploys.
  `wrangler.jsonc` in the repo root tells Cloudflare to serve `./dist` and sets
  `"not_found_handling": "single-page-application"`, which serves `index.html` for any path that isn't a file, so deep links
  like `/work/playbuilder` work. Keep that file as it is (its `name` must match the Worker's name in the dashboard).
  The 404 page is a React Router route: never add `public/404.html`, `vercel.json`, `netlify.toml` or a `_redirects` file.
- Link preview images (`public/og/`) are drawn from the site's text by `npm run share-images` (`scripts/share-images.ts`,
  local only; needs Chrome or Edge). Only redraw them when preparing a production release, not during normal work.

## Routes

| Path | Page | Desktop design | Mobile design |
|---|---|---|---|
| `/` | Home | 01-home-desktop | 02-home-mobile (+ 03 menu open) |
| `/work/store-resources` | Store Resources | 04 | 05 |
| `/work/playbuilder` | Playbuilder | 06 | 07 |
| `/work/partner-hub` | Partner Hub | 08 | 09 |
| `/work/eagle-prep` | Eagle Prep | 10 | 11 |

Unknown paths: a simple 404 in the same style with a link home.
Each page sets its own `<title>` and meta description (e.g. "Store Resources case study · Scott Andersen").

Project order everywhere (home cards, numbering, "Next" links): **Store Resources → Playbuilder → Partner Hub → Eagle Prep → (back to) Store Resources.**

## Design tokens (put in `src/index.css` as CSS custom properties)

Colors
- `--bg` #F1F1EE (page, "Stone") · `--surface` #FFFFFF · `--surface-subtle` #FAFAF8
- `--text` #1A1A1A · `--text-2` #55554F (body copy) · `--text-3` #6B6B66 (labels, captions) · `--text-soft` #8A8A85 (hero highlight)
- `--line` #DADAD5 (all borders and dividers) · `--line-soft` #E6E6E1
- `--accent` #C2410C (orange) · `--accent-hover` #9A3412 · `--accent-tint` rgba(194,65,12,0.06)
- `--success` #15803D (status dot #16A34A) · `--error` #B42318

Type
- Sans: Inter Tight. Mono (labels like `// the problem`, captions, stat labels): JetBrains Mono, 13px desktop / 12px mobile, letter-spacing 0.02em.
- Read exact sizes, weights, line heights and letter spacing from the designs. Typical desktop → mobile:
  home h1 clamp(44px, 6vw, 80px) → 38px · case study h1 clamp(44px, 6vw, 76px) → 36px · h2 44px → 30–32px ·
  h3 30px → 24px · stats 56px → 40–44px · big outcome stat 96px → 64px · body 19px → 17px.
  Prefer fluid `clamp()` values between the two over a hard jump.

Layout
- Content max width 1120px, side padding 32px desktop / 24px mobile.
- Sections are separated by **space only** (no rules, dots or bars between sections). Each section starts with a mono
  orange label (`// label`) then a large h2.
- Radius 8px for images, cards and buttons; 999px only for the round copy-email button.
- Images: no frame, no white box, no padding, sit directly on the page background; screenshots that are themselves
  white UI keep a 1px `--line` border (Eagle Prep card image keeps a 20px white mat inside that border).
- One breakpoint is usually enough (around 768px). Desktop designs are 1440 wide, mobile 390.

## Components (suggested)

- `SiteHeader`: sticky, bottom border. Desktop: name left; Work, About, Resume ↗, "Get in touch" (orange) right, vertically centered.
  Mobile: name left, 48×48 hamburger right (32px icon; becomes an X when open; aria-label "Open menu"/"Close menu",
  `aria-expanded`). Visible icon lines align to the 24px side margin. The open menu lists the same links at 28px; tapping one closes it.
- `SiteFooter` (`id="contact"`): "Hiring a senior product designer?…" headline, email link + copy button, LinkedIn, Resume ↗, credit line, "Seattle, WA".
- `CopyEmailButton`: copies contact@scottdesign.info, shows a check for 2s, announces "Email address copied" in an `aria-live` region; on failure says "Copy failed, select the address instead".
- `ResumeLink`: opens `/Scott-Andersen-Resume.pdf` in a new tab (`target="_blank" rel="noopener"`, aria-label "Resume (PDF, opens in a new tab)") with an orange ↗ icon whose **bottom sits on the text baseline** (cap-height sized; 18px in the mobile menu).
- `Button`: primary (solid orange, white text, darkens on hover, arrow nudges 3px right) and secondary (transparent, 1px near-black outline, orange outline/text/tint on hover). Min height 48px, 8px radius, visible focus ring.
- `ProjectCard` (home): number (orange mono) + project name (large) + "/ Company" (gray); image; big stat + label;
  headline; Problem / What I did / Result list; "The tricky part"; primary "See how…" button + secondary "Quick look" toggle;
  Quick look panel (My role, Team and timeline, Key decision with a "before" image, third column). **No card hover effect.**
- `CaseStudyLayout` pieces: back link "← All work", eyebrow, h1, intro, hero images, At a glance row, stats row, In short + Jump to nav, sections, NextProject link.
- `MoreProjects`: four **informational** rows, not links and no arrows.
- Keep all page copy and per-project data in typed content files in `src/content/`, never hard-coded in components,
  so Scott can edit text in one place. Each project has one file in `src/content/projects/` (home card, "Next" teaser and
  case study); text it shows in more than one place goes once in that file's `shared` block. Text common to every case
  study is in `caseStudyLabels.ts`; header, link and 404 text in `site.ts`. Write each piece of text once and reference it.

## Behaviors (all decided; implement exactly)

1. Smooth scrolling for in-page links (`scroll-behavior: smooth`), turned off under `prefers-reduced-motion`.
2. Every scroll target lands **below the sticky header** with room to spare: use `scroll-margin-top` (≈ header height + 32px).
   Targets: Selected work label, About, Contact, each project card, case study sections.
3. Header "Work" → home `#selected-work` (from case study pages: navigate to `/` then scroll there).
4. Header "About" → home `#about`. "Get in touch" → `#contact` (footer on the current page).
5. "← All work" on a case study → home, scrolled to **that project's card** (e.g. `/#work-store-resources`).
   React Router doesn't scroll to hashes by itself: add a small `ScrollToHash` that scrolls to the hash after route change,
   and scrolls to top on plain route changes.
6. Quick look: only one panel open at a time; toggle shows +/−; `aria-expanded` + `aria-controls`.
7. Mobile menu: hamburger ↔ X; closes on link tap; focus stays sensible; Esc closes it.
8. All LinkedIn links → https://www.linkedin.com/in/scottdandersen/ in a new tab.
9. Email everywhere: contact@scottdesign.info (`mailto:`).
10. Mobile hero and footer contact links stack vertically with **equal spacing**: each row 44px tall, 8px gap.

## Accessibility and quality bar

- Semantic landmarks (`header`, `nav`, `main`, `footer`), one h1 per page, logical heading order.
- Alt text copied from the designs. Decorative icons `aria-hidden`.
- Tap targets ≥ 44px on mobile. Visible focus styles. Color contrast AA (white on #C2410C passes).
- `width`/`height` on images to avoid layout shift; `loading="lazy"` below the fold.
- Lighthouse: aim for 95+ in Performance, Accessibility, Best Practices, SEO.
- `npm run build`, `npm run lint` and `npm test` must pass before every commit.

## How to work with Scott

- Build in phases and stop for review after each: (1) setup, tokens, fonts, routing, header/footer;
  (2) home page; (3) case study template + Store Resources; (4) the other three case studies; (5) mobile polish
  and behaviors; (6) accessibility/performance pass (compress large images without visible loss, ask first) and a
  check that deep links and the 404 route work on the `*.workers.dev` preview.
- The repo starts as a fresh Vite `react-ts` scaffold. In phase 1, remove the starter demo (counter, logos, `App.css`
  demo styles, `public/vite.svg`) and replace the favicon and page title.
- Commit and push after each phase; each push deploys to the `*.workers.dev` preview Scott reviews.
- Commit after each phase with a clear message. Explain what you built in plain language; he's learning React.
- Check layout changes in a real browser at desktop and phone widths before calling them done.
- Ask before adding dependencies beyond react-router-dom and the two @fontsource packages.

## Not in scope

No separate About page (About is a home section), no blog, no CMS, no contact form, no dark mode.
Analytics: only Cloudflare Web Analytics (cookie-free; Scott added it after launch, Dec 2026). It's injected into
built pages by the `webAnalytics` plugin in `vite.config.ts`; add no other analytics or tracking.
