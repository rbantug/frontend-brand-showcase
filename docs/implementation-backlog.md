# Cacao Atelier — Implementation Backlog

**Status:** Rewritten 2026-12-28. Foundation/architecture/SEO phases complete; UI implementation not yet started (all pages are stubs).
**References:** `docs/project-specification.md` v1.0, design handoffs in `docs/design/`, Penpot file `Cacao Atelier - Design`.

## How to use this backlog

- This file is a **reference**, not a work queue. The Jira ticket explicitly assigned by the user is the authoritative scope for a task (see `AGENTS.md`, `docs/opencode-workflow.md`). Do not implement tickets that have not been assigned, and do not start a ticket whose dependencies are incomplete.
- Implement one ticket at a time; run its verification before reporting completion; never stage or commit changes.

## Authority & precedence

1. **Penpot hi-fi boards** (`Cacao Atelier - Design`) — visual source of truth for design-to-code.
2. **Major-discrepancy override:** where Penpot boards materially conflict with the _final_ implementation handoff files (`cacao-atelier-implementation-handoff.md`, `-routes.md`, `-assets-boards.md`), the Technical Implementation Plan (especially owner decisions §§12–14), or the latest Decision Log decisions (§§116–123), those newer documents win — flag the discrepancy instead of silently resolving it.
3. **Older design files** (`cacao-atelier-design-handoff-revised.md`, AI Penpot design plan, Stage 1 Creations, original route handoffs, Stage 6 Parts I–V snapshots) are historical context. Use them only as verbatim-copy sources where not superseded. Do not resurrect superseded items: Bodoni Moda, 3D for four flavours, unknown-slug link to `/creations`, analytics events, wireframe colours (e.g. Contact email `#9E5A38`), halftone gradient, "(wording proposed)" small print, edge-cropped 404 numerals.
4. **Guardrail:** copy is verbatim from Penpot boards / route copy sources. Never invent copy, claims, features, files, or behaviour. Items marked TBD/env-config are deliberately undecided — implement the specified placeholder behaviour.

Owner decisions that supersede the handoffs and are recorded here:

- **3D final assets (2026-12-28):** the files currently in `public/3d/` — `toon_cat_free.glb` (model) + `rubber-duck.webp` (poster) — **are the shipped finals**, shared by both 3D flavours. This supersedes the handoff's "rubber duck never ships" note. Filenames are kept as-is (no renaming to flavour slugs). Future flavour-specific files drop into `public/3d/<slug>.glb/.webp` with only data references changing.
- **No analytics anywhere** (supersedes event inventories in older route docs).
- **Basic HubSpot Forms API** for Contact (see CRM tickets); identifiers/timeout/spam are env config supplied at setup.
- **Footer small print, verbatim:** `© 2026 Cacao Atelier — fictional portfolio concept`

## Current status (2026-12-28)

### Completed — do not re-implement

| Phase                      | Tickets     | Evidence                                                                                                                                                                                    |
| -------------------------- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Phase 1 — Foundation       | SETUP-01…06 | Scaffold, vite-ssg, SCSS architecture, lint/format, Vitest + Vue Test Utils, Playwright (Chromium smoke test)                                                                               |
| Phase 2 — App architecture | APP-01…05   | Folder structure, app shell, all routes + catch-all 404, centralized product data (`src/data/products.ts`), vite-ssg prerendering of all six `/creations/:slug` routes (nested output)      |
| Phase 3 — SEO              | SEO-01…04   | Unhead metadata (`usePageMetadata`), canonical/Open Graph/Twitter from `VITE_SITE_URL`, generated `sitemap.xml` + `robots.txt`, Organization/Product JSON-LD (no fabricated prices/ratings) |

Verified 2026-12-28: `vue-tsc` clean; Vitest 5 files / 32 tests passing (App shell, site URL, SEO routes/files, structured data). Existing `dist/` from a prior production build contains all content routes plus `sitemap.xml`/`robots.txt` (no `404.html` yet — see DEPLOY-01).

### Not yet implemented (all page content is stub-level)

`HomePage.vue` renders only "Homepage"; Creations/Detail/Contact/Privacy render only their headings; ProductDetail shows only the slug. No design tokens (`src/assets/scss/_variables.scss` is empty), no self-hosted fonts, no TresJS dependency, no GitHub Pages workflow. Existing SEO wiring on stub pages stays; route tickets below must keep/extend it per their acceptance criteria.

### Assets in repo

Photographs (21 files, organised 2026-12-28 under `src/assets/images/`; filenames preserved from the design-phase manifest):

```text
src/assets/images/
  creations/01-raspberry-noir/        raspberry-noir-1.avif · -1-additional · -1-macro
  creations/02-pistachio-rose/        pistachio-rose-5.avif · -additional · -macro
  creations/03-passionfruit-caramel/  passionfruit-caramel-4.avif · -additional · -macro
  creations/04-matcha-sesame/         matcha-sesame-2.avif · -additional · -macro
  creations/05-citrus-ember/          citrus-ember-1.avif · -additional · -macro
  creations/06-smoked-tea-caramel/    smoked-tea-caramel-1.avif · -additional · -macro
  home/hero/hero-1k.avif (1440×804) · hero-2k.avif (2880×1608, srcset)
  home/craft/craft-img-1.avif         (1440×1284)
  contact/cacao-atelier-box-hands-portrait-2.avif  (1440×1560)
public/3d/
  toon_cat_free.glb                   final model (shared, both 3D flavours)
  rubber-duck.webp                     final poster (shared, both 3D flavours)
```

- Slug order/slugs: `raspberry-noir`, `pistachio-rose`, `passionfruit-caramel` (no hyphen in "passionfruit"), `matcha-sesame`, `citrus-ember`, `smoked-tea-caramel`. Approved alt texts: assets handoff §2 (verbatim register).
- Originals are full-resolution; generate responsive/WebP derivatives at build — do not ship spares/references (none added).

### Repo mapping decisions (existing code wins over handoff's proposed paths)

| Handoff concept                   | This repo                                                                                                                    |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Views                             | `src/pages/{home,creations,contact,privacy}`, `src/pages/NotFoundPage.vue`                                                   |
| Home section components           | `src/pages/home/components/` (page-specific per `AGENTS.md`)                                                                 |
| AppHeader / AppFooter / MobileNav | `src/components/layout/SiteHeader.vue` / `SiteFooter.vue` (+ `theme="dark"` on header for 404), `src/components/navigation/` |
| `data/creations.ts`               | `src/data/products.ts` (existing name/identity, schema upgraded by APP-06)                                                   |
| `styles/` tokens                  | Existing `src/assets/scss/` (`_variables.scss`, `_mixins.scss`, `_functions.scss`, `_resets.scss`, `global.scss`)            |
| Photographs                       | `src/assets/images/…` as above                                                                                               |
| Fonts (when supplied)             | `src/assets/fonts/*.woff2` + `@font-face` (`font-display: swap`)                                                             |

### Prerequisites / owner-supplied inputs (not blockers for UI-01A)

- Self-hosted font files: Cormorant Garamond 400/500/600 (+400 italic), Cormorant SC 500, Inter 400/500/600.
- Inline SVG logo artwork (A2 lockup, A5 seal) extracted from Penpot — paths/ellipses/texts as artwork, not live text.
- Launch-time env: `VITE_SITE_URL` (production domain), HubSpot `portalId`/`formGuid` + timeout + spam settings, Privacy `Last updated` constant (`27 December 2026` unless publication differs).
- Dependency approvals before use: TresJS (3D-01), any image-derivative tooling, Playwright browsers in CI. Never hardcode credentials or invented domains.

---

# Phase 4 — Main website (design-to-code)

General rules for UI-01A…UI-03: implement from the Penpot hi-fi boards at 1440/768/375 plus `cacao-atelier-implementation-handoff-routes.md` for the route and master handoff §§3–5 for tokens/shell. Breakpoints: desktop ≥1024 (canvas 1440), tablet 768–1023 (768), mobile <768 (375); margins 96/48/24; content width 1248 desktop. Verbatim copy only. Each ticket: type-check, unit/component tests, lint, production build, and visual check against the Penpot board at all three breakpoints before completion. No unspecified scroll effects or navigation transitions.

## UI-00: Design tokens, fonts, and shared shell

**Objective:** Make the approved design system available in code and restyle the shell to the handoff.

**Scope:**

- SCSS tokens in `src/assets/scss/_variables.scss` (+ mixins/functions as needed): 14 colours (Ivory/Cream `#F5EEE2`, Rose `#E8D5D0`, Deep Cocoa `#241509`, Espresso `#3B2417`, Cocoa `#4A2E1E`, Muted on Light `#6B584A`, Muted on Rose `#5E423A`, Supporting on Dark `#E8D9C8`, Terracotta `#C07A5B`, Ivory Image `#E9E0D1`, Rose Image `#D8C0BC`, Ivory Field Stroke `#D9CDBB`, Rose Field Stroke `#C4A8A2`; implementation-only dark terracotta `#9E5A38`, logo tan `#9A7A5E`), type scale (Cormorant Garamond Display 88/600 lh1.08, Section 72/500, Section 52/500, Card 32/600, Card 22/600; Inter Body 20/18, Descriptor 16/14, Button 18/500), spacing 8/16/24/32/48/64/96, sharp radii (exceptions: slug mobile nav buttons 2px, media-failure retry 4px), no shadows.
- Self-hosted `@font-face` for the six font files above (skip any family until its files are supplied; never use a CDN).
- `SiteHeader`: light theme default (A2 lockup, Creations/Contact nav, hairline); `theme="dark"` only on 404 (Ivory artwork/nav, tan divider retained, no hairline, `position: static`); mobile wordmark + hamburger (≥44×44 invisible target) with non-modal disclosure MobileNav (`aria-expanded`/`aria-controls`; outside press, Escape+focus-return, link activation, and resize ≥768 close; no focus trap).
- `SiteFooter`: shared on every route except 404; Deep Cocoa desktop / Cocoa tablet+mobile per boards; final small print verbatim (above).
- Logo as inline SVG artwork (recolourable via props/`currentColor`); skip link → `<main tabindex="-1">` already in `AppLayout` — keep.
- Interactive states site-wide: focus-visible 2px ring, 2px offset (Espresso on light, Cream on dark; never Terracotta); hover/pressed per surface per master §4 / `Foundations — Interactive States` board.

**Acceptance:** tokens/fonts compile and are used by the shell; header/footer match Penpot shared boards at 1440/768/375 (footer absent on 404); mobile menu behaviour per spec with keyboard tests; existing shell tests updated and passing; no invented active-nav styling.

**Dependency:** none (fonts/logo paths when supplied).

## APP-06: Upgrade centralized creation data to handoff schema

**Objective:** Replace the placeholder product records with the approved content/data model in `src/data/products.ts` (keep the file and `getProductBySlug` identity).

**Scope per flavour (order matters):** slug (note `passionfruit-caramel`), name, existing one-line flavour descriptor (from Penpot boards, verbatim), approved detailed description + tasting notes (Decision Log §20), three image slots (Main/Additional/Macro → the files under `src/assets/images/creations/0X-<slug>/`) with the approved alt text per slot (assets handoff §2), `has3d: true` only for `raspberry-noir` and `citrus-ember`, 3D asset references pointing at the shared final pair (`/3d/toon_cat_free.glb` + `/3d/rubber-duck.webp`). Also correct the "Passion Fruit" display-name spelling vs slug. Remove old placeholder paths/descriptions.

**Acceptance:** all six flavours represented once, typed; lookup by slug; Gallery/Featured/Detail all consume this source (no duplicated copy); data tests in TEST-01 updated; SSG product prerendering still derives paths from this data.

**Dependency:** APP-04 (done), APP-05 (done).

## UI-01A: Homepage structure and section components

**Objective:** Component skeleton only — no visual/content implementation.

**Scope:** create `src/pages/home/components/` with `HomeHero.vue`, `HomePhilosophy.vue`, `HomeFeaturedCreations.vue`, `HomeCraft.vue`, `HomeClosingCta.vue` (semantic placeholders with scoped styles only); `HomePage.vue` composes the five in order and keeps only page metadata. Shell/routing unchanged.

**Acceptance:** five components exist and compose in order; `HomePage.vue` has no section markup/styles; type-check/unit/lint/build pass.

**Dependency:** APP-02, APP-03 (done). UI-00 not required for the skeleton.

## UI-01B: Homepage hero

**Scope:** implement `HomeHero.vue` from Penpot `Home — Hero — Hi-fi/Tablet/Mobile v1` + routes §1: full-bleed `home/hero/hero-img-5.avif` (aspect box + `object-fit: cover`, headline/CTA over negative space), verbatim headline/copy (Decision Log §4), CTA "Explore our creations" → `/creations` (outline button: hover → Rose fill). Approved Hero alt text.

**Acceptance:** matches boards at 1440/768/375 (display type 88→60→36); CTA link + focus/hover states; image has dimensions/aspect box (no layout shift); component test for link/copy.

**Dependency:** UI-01A, UI-00, APP-06 not required.

## UI-01C: Homepage philosophy

**Scope:** `HomePhilosophy.vue` per Penpot boards: Rose ground, flipped split (body left, headline right; tablet adapted 50/50 with vertical terracotta rule; mobile stack), verbatim headline/body (Decision Log §4), no image.

**Acceptance:** boards matched at all breakpoints; copy verbatim; semantic heading order.

**Dependency:** UI-01A, UI-00.

## UI-01D: Homepage featured creations

**Scope:** `HomeFeaturedCreations.vue` from APP-06 data only (no duplicated product copy): dominant Raspberry Noir + supporting Pistachio Rose / Passion Fruit Caramel (their Main images + slug Main alts), terracotta accent rules above names, each linking to `/creations/<slug>`, plus "Explore all creations" → `/creations`. Desktop asymmetric; tablet dominant full-width with supporting side-by-side (owner-confirmed keep); mobile stacked.

**Acceptance:** names/descriptors/links match data; no prices/cart cues; boards matched at all breakpoints.

**Dependency:** UI-01A, UI-00, APP-06.

## UI-01E: Homepage craft

**Scope:** `HomeCraft.vue` per Penpot boards: Rose ground, text left / image right on desktop (stacked image-above-text on tablet/mobile), `home/craft/craft-img-1.avif` with approved Craft alt, verbatim headline/body, terracotta accent rule. No unsupported operational claims beyond approved copy.

**Acceptance:** boards matched at all breakpoints; alt verbatim.

**Dependency:** UI-01A, UI-00.

## UI-01F: Homepage closing CTA

**Scope:** `HomeClosingCta.vue` per Penpot boards: Deep Cocoa centred section, verbatim headline/supporting/button ("Explore our creations" → `/creations`, solid dark-terracotta `#9E5A38`, hover Espresso, pressed Deep Cocoa), D1 corner pattern as recreated in Penpot (decorative, `aria-hidden`; simplified 10→7→5 contours per breakpoint as drawn).

**Acceptance:** boards matched at all breakpoints (headline 88→56→32; button 300×64 → 260×56 → 240×52); contrast AA; pattern adds no focusable/AT content.

**Dependency:** UI-01A, UI-00.

## UI-02: Creations collection (`/creations`)

**Scope:** `CreationsPage.vue` from APP-06 data in board order (Penpot `Creations - Desktop/Tablet/Mobile Hi-fi`, Concept 2 "Rose Atelier"): six cards, each linking to `/creations/<slug>`, name/descriptor verbatim from boards, slug Main image + approved Main alt per flavour, undistorted cover crops at board ratios. No prices/ratings/availability/cart cues; no closing CTA beyond the shared footer.

**Acceptance:** all six display/link correctly at all breakpoints; direct-load and refresh work; metadata present in prerendered HTML.

**Dependency:** UI-00, APP-06.

## UI-03: Creation detail template — photos & carousel (`/creations/:slug`)

**Scope:** one data-driven template for all six flavours (`src/pages/creations/ProductDetailPage.vue` + page-local components), per Penpot `Creation Detail` boards (Concept B; copy panel Deep Cocoa at **55% opacity uniformly**) and routes §3 excluding 3D-viewer internals (Phase 5):

- Slides: Main/Additional/Macro photos with per-slide approved alts; counter `01 / 04` format by slide/total; no autoplay, **no loop** (PREV dimmed at slide 01 of every flavour/breakpoint; NEXT dimmed only on last slide); dissolve + subtle micro-parallax (none under reduced-motion); keyboard ←/→ only when focus is in the carousel/viewer region; `aria-live` slide announcement; touch swipe on photo slides; carousel creates no history entries.
- Mobile: stage sticky at `min(560px, 62dvh)` once scrolled; prev/next 44px outlined containers (2px radius exception); desktop/tablet text links with ≥24px hit areas.
- Entry (direct/in-app/creation-to-creation/Back-Forward): scroll top, slide 01, full loading overlay (`PREPARING THE EXPERIENCE`, real preload of photos), no position persistence.
- Creation prev/next never wrap (Previous unavailable at 01, Next unavailable at 06). Minimal transparent header on this route only (logo → `/`, `BACK TO CREATIONS` → `/creations`); shared footer follows; no closing CTA.
- **Unknown slug:** shared 404 rendered in place, URL preserved, `noindex` (see UI-04/TEST-03 for hosting matrix). Missing media is not a 404.
- Slide 04 (3D) slot structure present for `raspberry-noir`/`citrus-ember` only, wired in Phase 5; until then counter behaviour must already support dynamic totals (render `/ 03` when 3D unavailable).

**Acceptance:** all six routes render correct flavour copy/photos; carousel state matrix (boundaries, dimming, keyboard, swipe, reduced-motion) passes component/E2E tests; per-flavour metadata from data in prerendered HTML; no analytics.

**Dependency:** UI-00, APP-06, APP-05 (done).

## IMG-01: Blur-up image placeholders

**Objective:** Show a tiny blurred derivative behind every photograph until the full image loads (blur-up), replacing the current solid image-ground blocks, with no layout shift.

**Scope:**

- Generate one small blurred thumb per photographic slot from the existing masters (downscaled + gaussian blur, AVIF, `-thumb` suffix alongside each slot’s 1k/2k files): hero, the 18 creation slots (Main/Additional/Macro — one thumb set shared by Featured, Gallery and Detail), craft, and the contact portrait (asset exists; consumed when CRM-02 lands). Thumb budget: a few KB each; verify dimensions/weights at build.
- Data-driven like `src`/`src2k`: extend `ProductImage` in `src/data/products.ts` with a `thumb` field (hero/craft/contact thumbs referenced from their components); update `products.spec.ts` file-existence assertions.
- Rendering: thumb as a CSS `background-image: cover` on each media wrapper (decorative — no AT content, alt stays only on the full `<img>`); full image fades in on load (opacity transition, none under `prefers-reduced-motion`). Keep existing aspect-ratio boxes, `loading="lazy"`/hero eager behaviour, srcsets, and the detail entry preload/overlay unchanged (thumbs sit behind the overlay on detail entry; they mainly serve scroll-in loads on Home/Gallery).
- No 3D poster blur (Phase 5), no favicon/OG work.

**Acceptance:** every photographic slot on Home/Gallery/Detail (and Contact once CRM-02 lands) shows its blurred thumb until loaded, then crossfades to the full image at all breakpoints; no layout shift, no duplicated alt/AT content, reduced-motion swaps instantly; type-check/unit/lint/build pass with thumb files asserted present by tests.

**Dependency:** UI-01B…UI-03 (slots implemented). Independent of Phase 5; implement when assigned.

## UI-04: Responsive, accessibility & visual verification (gate, not a build ticket)

**Objective:** Verify the built routes against the design system; record defects as follow-up fixes in the owning ticket rather than inventing new interactions here.

**Scope:** breakpoints/canvases 1440/768/375 plus intermediate widths (1024 boundary, short desktop viewports); no unintended horizontal overflow; touch targets (≥44px mobile/hamburger/FAQ/checkbox-row/404 link; ≥24px desktop text controls, padded invisibly); focus-ring visibility per surface; reduced-motion emulation; keyboard journeys; over-photo contrast spot-checks at the brightest slug text zones (55% panel). Former UI-05 is **deleted** — unspecified scroll effects/navigation transitions must not be added; only specified states (hover/focus/pressed, carousel dissolve, 404 entrance behind its flag) are in scope.

**Acceptance:** per-route checks in master §8 / routes doc recorded PASS/FAIL with evidence; zero critical/high axe findings (see TEST-06).

**Dependency:** UI-01B…UI-03 as each completes.

---

# Phase 5 — 3D experiences (creation detail slide 04)

Applies only to `raspberry-noir` and `citrus-ember`. Static content must work without WebGL; 3D code initializes lazily in the browser only (never during SSG prerender) and cleans up on unmount.

## 3D-01: Integrate TresJS

**Scope:** add TresJS (dependency approval required) and a browser-only, lazily-loaded viewer entry; prove SSG builds/prerenders with the viewer absent and the page fully usable with WebGL disabled.

**Acceptance:** dependency versions pinned; no 3D code executes during prerender; fallback poster path wired in data.

**Dependency:** SETUP-02 (done), UI-00.

## 3D-02: Build reusable viewer

**Scope:** configurable model path; PNG poster = instant paint + failure fallback; drag rotate, wheel/pinch zoom clamped (zoom never moves page layout), reset on slide activation; instruction `DRAG TO ROTATE · SCROLL / PINCH TO ZOOM` available to AT and fading after first pointer interaction; keyboard rotate/zoom/reset when viewer focused; gesture arbitration (viewer owns drag/pinch/wheel on slide 04, PREV/NEXT tap-only, carousel swipe disabled on that slide); loading/error/retry states; **unsupported/uninitialised 3D omits slide 04 entirely** (counter `/ 03`), transient post-init failure shows in-stage retry (never a route 404); resource disposal on unmount.

**Acceptance:** mocked-GLB success/failure tests (TEST-05); errors never break the product page.

**Dependency:** 3D-01.

## 3D-03: Integrate final assets for both flavours (merges former 3D-04/05)

**Scope:** point both flavours' 3D data at the shipped final pair `public/3d/toon_cat_free.glb` + `public/3d/rubber-duck.webp` (owner decision 2026-12-28 — see Authority). Compress/decimate GLB if needed (poster WebP is already converted from PNG, 229 KB). Base-safe asset URLs. **Former 3D-04/05 are merged into this ticket** — there are no separate per-flavour experiences while the pair is shared; if flavour-specific `raspberry-noir.{glb,webp}` / `citrus-ember.{glb,webp}` are supplied later, only data references change.

**Acceptance:** slide 04 works on supported browsers for both flavours (01 = `01 / 04` … `04 / 04`); poster/fallback verified; no-WebGL path omits slide 04.

**Dependency:** 3D-02, UI-03.

---

# Phase 6 — Contact & HubSpot

Copy sources (verbatim): `cacao-atelier-handoff-contact-page.md` (intro, fields §6, states §8, FAQ §11) + approved validation microcopy (Decision Log §§75–76). Email alternative: `hello@cacaoatelier.com`, underlined Espresso `#3B2417` (hi-fi colour; wireframe `#9E5A38` is superseded). **Basic HubSpot Forms API only** — no custom backend/database, no embedded HubSpot form, no private credentials in frontend code. No analytics.

## CRM-01: HubSpot setup verification (env config)

**Scope:** owner-supplied `portalId`/`formGuid`, timeout value, spam setting (HubSpot form protections, TBD at setup); confirm the live form schema and field mapping before coding CRM-03 — email required, Name split first/last, enquiry type/subject/message as custom properties, consent transmitted only if a matching property exists. **Do not invent properties or hardcode identifiers that have not been supplied**; tests use mocks only (TEST-02).

**Acceptance:** mapping documented in the ticket/PR; endpoint behaviour verified with approved test data at setup time (never real visitor data in dev).

**Dependency:** none externally; blocks CRM-03 live verification only.

## CRM-02: Contact page UI + FAQ

**Scope:** `/contact` per Penpot Contact boards (Concept C) + routes §4: ivory intro (`GET IN TOUCH` / "Let's start a conversation." / approved supporting line); desktop 50/50 full-bleed split (photo `contact/cacao-atelier-box-hands-portrait-2.avif` 720×780 exact-fit left, ivory form card right), tablet two-column, **mobile order form → photo → email alternative → FAQ**; fields Name*, Email address*, Enquiry type* (select, no preselection, placeholder `Select an enquiry type`), Subject (optional), Message* (2,000-char limit, live counter + AT announcement near limit), consent checkbox* (unchecked default, label+row ≥44px target), `* Required fields`; `Send us an enquiry`; FAQ (`GOOD TO KNOW` + six approved Q&As): all collapsed initially, multiple may open, +/− swap, ≥44px headers, full keyboard/SR operation, reduced-motion respected, no scroll jumps. Page starts at top; no loading overlay.

**Acceptance:** boards matched at all breakpoints; approved Contact alt text; title/meta `Contact | Cacao Atelier` + supplied description in prerendered HTML.

**Dependency:** UI-00, APP-03 (done).

## CRM-03: Validation, HubSpot submission & feedback (merges former CRM-03…06)

**Scope:** validate on **submit only** (no errors on load); errors beside fields with approved microcopy (empty-field set + "Please enter a valid email address." for malformed non-empty email); focus to first invalid; per-field clearing on correction; field vs submission errors distinct; no draft storage (refresh = empty; navigation during sending never blocked; submit never resets scroll). Submission per CRM-01 mapping: button `SENDING…` disabled and duplicates prevented while sending (rest of page usable); **success only on confirmed 2xx** — replace form with approved success message, clear input, move focus + announce, no redirect, no "submit another" button; **definite failure** banner (preserve input, retry via SEND ENQUIRY) vs **uncertain/timeout** banner (distinct, no auto-retry/resubmit, preserve input, direct to email `hello@cacaoatelier.com`). Privacy notice linked at the consent control; marketing is never inferred from submitting (no separate marketing opt-in field in the approved design).

**Acceptance:** mocked-HubSpot state machine passes (success / 4xx / 5xx / timeout / validation) in TEST-02; no private keys in built assets.

**Dependency:** CRM-01 (for live verification), CRM-02.

---

# Phase 7 — Privacy notice

## PRIV-01: Privacy page (`/privacy`)

**Scope:** docs as Penpot Privacy hi-fi boards (revised copy) + routes §5. Copy source: `cacao-atelier-privacy-route-design-handoff.md` §9 **as revised 2026-12-27** (HubSpot-connected form; six-month retention as actual guideline; `Last updated: 27 December 2026` kept as a single content constant). Sections 01–15 with ids `introduction`, `information-we-collect`, `how-we-use-information`, `contact-form-and-enquiries`, `third-party-service-providers`, `international-data-transfers`, `cookies-and-similar-technologies`, `analytics`, `data-retention`, `data-security`, `your-privacy-rights`, `external-links`, `policy-updates`, `contact-us`, `about-this-policy`; subsections 2.1–2.3/7.1–7.3 as H3. Layout: Deep Cocoa intro (static eyebrow `CACAO ATELIER / PRIVACY` → H1 `Privacy Policy` → supporting sentence → date) → Warm Ivory document. Desktop: sticky sidebar 352 + gap 96 + document 800 at 96 margins (content 1248). Tablet/mobile: single column (672/327) with sticky compact `On this page` control. Headings Cormorant 40/32/28; subheads Inter 15/600 uppercase via CSS (stored sentence-case); body Inter 18 lh1.7 desktop / 1.6 smaller; 1px Cocoa dividers; §15 muted, divider-separated, no card; Back to top Espresso underlined. Navigation: scroll-spy **during scroll** (desktop terracotta bar + semibold — the only place the bar remains; tablet label = full section title; mobile truncated with full accessible name); dropdown (tablet/mobile) `aria-expanded`, opaque overlay panel directly beneath control (no shift/shadow), `max-height: min(55dvh, 100dvh − header − control − gaps)`, **native independent scroll (never custom-drawn scrollbars)**, rows ≥44px, select closes + scrolls + focuses heading (`tabindex="-1"`), outside press/Escape close (Escape returns focus), resize ≥1024 closes → sidebar; sticky/scoll-margins top 120 (sidebar) / 72|64 (control) / scroll-margin 120·136·128px. Smooth anchors except instant under reduced-motion. `privacy@cacaoatelier.com` renders bold plain text (not `mailto:`).

**Acceptance:** all §§01–15 present verbatim; anchor/scroll-spy/dropdown/focus matrix passes (TEST-02); title `Privacy Policy | Cacao Atelier`; no analytics/form/cookie-banner/backend on this route.

**Dependency:** UI-00 (shell), CRM-01 copy alignment (see PRIV-02).

## PRIV-02: Launch consistency gate

**Scope:** before accepting real submissions, re-verify Contact consent/reassurance copy against Privacy §03 purposes and confirm Privacy §§04–09/15 match the live HubSpot setup from CRM-01 (design-phase copy alignment is already done — Decision Log §122). Update the `Last updated` constant only if publication differs. Confirm `privacy@cacaoatelier.com` presentation and that no marketing consent is inferred beyond the approved consent checkbox.

**Acceptance:** Privacy ↔ Contact statements consistent (HubSpot named, analytics none, retention as implemented); checklist recorded in the ticket.

**Dependency:** PRIV-01, CRM-03.

---

# Phase 8 — Shared 404 (route behaviour, built with UI-03/DEPLOY-01)

No separate build ticket: the shared 404 view is delivered by UI-03 (unknown slug), router catch-all (already routed to `NotFoundPage.vue`), UI-00 dark header/no-footer shell, and DEPLOY-01 (`404.html` emission). Spec (routes §6 / Stage 6 Part V): Deep Cocoa throughout; dark static header; **no footer**; three separate solid-Ivory Cormorant 400 numerals (line-height 1) absolutely positioned in a full-bleed clipped region (heights 404/430/330 at 1440/768/375; sizes/positions per routes §6 — tune glyph tops in QA); 3px Terracotta divider full container width; copy column 520/560/327 (eyebrow Inter 14/600 Rose `A LITTLE DETOUR`; heading Cormorant 600 52/40/32 `A missing piece in the collection.`; description Inter 18/1.6 Supporting `This page seems to be elsewhere. Let's take you back to something worth discovering.`; single link `BACK TO HOME →` to `/`, Ivory underlined, hover Terracotta `#C07A5B`, ≥44px hit height, arrow `aria-hidden`). Semantics: DOM copy-first (hidden H1 `404 — Page Not Found`, visible heading as H2 — flag in PR), artwork `aria-hidden`, no forced focus, skip link retained. Numeral entrance behind one flag (default on, off under reduced-motion; keep-vs-static decided in visual QA). Unhead: title `Page Not Found — Cacao Atelier`, `noindex`, no canonical, no OG image. One shared view for Cloudflare Pages `404.html` (real HTTP 404, URL preserved) and the router catch-all; recovery scrolls to top.

---

# Phase 9 — Quality assurance

Testing runs alongside implementation, not only at the end. Existing foundation: Vitest unit/component environment, Playwright Chromium smoke test (`e2e/smoke.spec.ts`), 32 passing unit tests (shell/site/SEO).

## TEST-01: Product data tests

**Acceptance:** six flavours, unique slugs (incl. `passionfruit-caramel`), order, lookup by slug, per-slot images/alts present and files exist, `has3d` only for raspberry-noir/citrus-ember, 3D references point at the shared final pair. **Dependency:** APP-06.

## TEST-02: Component tests

**Acceptance:** shell (header themes, mobile disclosure open/close/Escape/resize, footer absent on 404), home sections (copy/links/images), gallery cards, slug carousel (counter, no-loop dimming, keyboard guard, `aria-live`, boundaries, unknown-slug → 404), Contact (validation microcopy, HubSpot state machine mocked: success/4xx/5xx/timeout, FAQ), Privacy (scroll-spy, dropdown open/select/outside/Escape/focus, resize), 404 (copy/order/noindex). **Dependency:** UI-00…UI-03, CRM-03, PRIV-01, 3D-02 as each lands.

## TEST-03: E2E routing & 404 hosting matrix

**Acceptance:** navigation and direct loads for `/`, `/creations`, all six `/creations/<slug>`, `/contact`, `/privacy`; unknown URL/path + unknown slug direct, refresh, in-app, Back/Forward, recovery to `/` with URL preserved pre-recovery; **actual HTTP 404** verified against a Cloudflare-Pages-like static preview and the deployed site (dev-server fallback proves nothing). **Dependency:** UI-02, UI-03, PRIV-01, DEPLOY-01 for the deployed check.

## TEST-04: SSG & SEO verification

**Acceptance:** production build emits every content route + root `404.html`; generated HTML contains meaningful content and per-route metadata (unique titles/descriptions, canonicals absolute from `VITE_SITE_URL` once set, OG/Twitter, slug metadata from data); `sitemap.xml`/`robots.txt` correct; JSON-LD valid, agreeing with visible content, no invented prices/ratings/availability; `noindex` only on 404. **Dependency:** SEO-01…04 (done), UI-02/UI-03/PRIV-01.

## TEST-05: 3D behaviour tests

**Acceptance:** mocked GLB success/failure; poster fallback; unsupported WebGL → slide 04 omitted (`/ 03`); transient failure → in-stage retry; gesture arbitration; resource cleanup on unmount; ordinary page content fully usable without 3D. **Dependency:** 3D-02, 3D-03.

## TEST-06: Visual, responsive & accessibility verification

**Acceptance:** Playwright visual baselines at 1440/768/375 per route/state (animations frozen; 404 numerals in final state) seeded from Penpot hi-fi exports, diffs reviewed; axe per route/state with zero critical/high findings; manual keyboard journeys; focus-ring visibility per surface; reduced-motion emulation (carousel, anchors, 404 entrance, FAQ/dropdown); target sizes (44px mobile controls, ≥24px desktop text controls); intermediate-width overflow checks (1024 boundary, short desktop viewports); Chromium + Firefox + WebKit. **Dependency:** UI-04, TEST-03.

**CI gates (all phases):** ESLint/Prettier, `vue-tsc`, Vitest unit + component tests, production build asserting all routes + `404.html`, Playwright E2E/visual/a11y.

---

# Phase 10 — Deployment

## DEPLOY-01: Cloudflare Pages configuration

**Scope:** Vite `base` + Vue Router base for the deployment target (owner decision 2027-01-02: **Cloudflare Pages** at the root of a `pages.dev` subdomain or custom domain, so base `/`); all asset URLs base-safe; root `404.html` emission (prerendered `/404` route promoted to `dist/404.html` by `scripts/copy-404.mjs`) so Cloudflare Pages serves **HTTP 404** with the same app/view; deploy via Cloudflare Pages Git integration (build command `pnpm run build`, output `dist`; env vars injected via dashboard/Doppler) — no GitHub Actions workflow; favicon/OG only as decided at launch (404: no OG image ever). Privacy hosting copy revised to Cloudflare Pages in §§02.2/05/06/09 following the owner decision (PRIV-02 follow-up, sourced from Cloudflare's published Privacy Policy).

**Acceptance:** production build succeeds locally; generated assets resolve under the configured base; direct navigation + refresh of nested routes and unknown URLs behave per TEST-03 against a Cloudflare-Pages-like preview.

**Dependency:** APP-05 (done).

## DEPLOY-02: Deploy

**Scope:** publish to Cloudflare Pages with launch env set (`VITE_SITE_URL`, HubSpot IDs per CRM-01). HTTPS via Cloudflare. No invented domain in code or docs.

**Acceptance:** deployment completes; site reachable over HTTPS.

**Dependency:** DEPLOY-01, CRM-01/PRIV-02 for a live form.

## DEPLOY-03: Production verification

**Acceptance:** all routes tested live; metadata/canonicals in deployed HTML; `sitemap.xml` + `robots.txt` accessible; Contact test submission succeeds with approved test data and appears in HubSpot; 3D load + poster fallback verified; deployed 404 status = HTTP 404 with URL preserved; no broken assets or critical console errors. **Dependency:** DEPLOY-02, TEST-03…06.

---

# Suggested execution order

1. UI-00 (tokens/shell; fonts/logo when supplied) ∥ APP-06 (creation data v2)
2. UI-01A → UI-01B…F (homepage, section by section)
3. UI-02 (gallery) → UI-03 (detail template, photos/carousel) → IMG-01 (blur-up placeholders, when assigned)
4. 3D-01 → 3D-02 → 3D-03 (viewer + final shared pair)
5. CRM-01 (setup) → CRM-02 → CRM-03 (contact + HubSpot)
6. PRIV-01 → PRIV-02 (privacy + launch gate); shared 404 completed via UI-03 + DEPLOY-01
7. TEST-01…06 alongside each phase; UI-04 gate per route
8. DEPLOY-01 → DEPLOY-02 → DEPLOY-03

# Disposition of former tickets

- **UI-05 deleted** — interactions are specified per route; unspecified scroll effects/transitions must not be invented. Verification lives in UI-04/TEST-06.
- **3D-04/3D-05 merged into 3D-03** — one shared final GLB+PNG pair serves both flavours (owner decision 2026-12-28).
- **CRM-05/CRM-06 merged into CRM-03** (feedback states + spam via HubSpot config in CRM-01).
- **UI-01A–F draft block replaced** by the UI-00/APP-06/UI-01A…F tickets above (Penpot/handoff-driven acceptance, `src/pages/home/components/` path, no placeholder imagery).
- Former Phase 1–3 tickets (SETUP/APP-01…05/SEO) are complete — see status table; APP-06 is the only architecture addendum.

# Completion definition

The project is complete when: all public routes (`/`, `/creations`, six `/creations/:slug`, `/contact`, `/privacy`, shared 404) match the Penpot hi-fi design at all breakpoints with verbatim copy; both designated 3D experiences work with poster fallback and graceful omission without WebGL; static HTML (+ root `404.html`) is generated for every route and verified in the deployed site with correct HTTP statuses; SEO metadata/sitemap/robots/JSON-LD are verified in deployed HTML; Contact submissions are recorded in HubSpot via the env-configured form; Privacy statements match actual handling; unit/component/E2E/visual/a11y suites pass with zero critical/high findings; and the site is live on Cloudflare Pages.
