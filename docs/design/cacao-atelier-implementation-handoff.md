# Cacao Atelier — Implementation Handoff (Master)

**For:** the implementing LLM/developer. **Status:** final design handoff after Technical Implementation Planning (2026-12-27, decision log §§116–122). This document + `cacao-atelier-implementation-handoff-routes.md` + `cacao-atelier-implementation-handoff-assets-boards.md` are the complete build specification. No design-phase conversation context is assumed or needed.

## 0. Authority & precedence (read first)

When sources conflict, apply in this order:
1. **Penpot hi-fi boards** in `Cacao Atelier - Design` (visual truth; index in the assets/boards doc).
2. **Stage 6 handoff Parts I–VI** (`cacao-atelier-stage6-validation-handoff.md`) — route implementation notes, deviations, caveats.
3. **This handoff set + the Technical Implementation Plan** (`cacao-atelier-technical-implementation-plan.md` §§1–14, incl. owner decisions §§12–14).
4. **Route handoff docs** (copy sources): `cacao-atelier-design-handoff-revised.md` (brand/homepage), `cacao-atelier-creations-detail-llm-handoff.md` (slug, 6 flavours), `cacao-atelier-handoff-contact-page.md` (Contact copy/behaviour), `cacao-atelier-privacy-route-design-handoff.md` §9 (**revised HubSpot copy, 27 Dec 2026**), `cacao-atelier-404-route-design-handoff.md`.
5. Decision log (`cacao-atelier-decision-log.md`) for the history behind any rule cited as "§NNN".

**Superseded — do not implement:** unknown-slug link to `/creations` (use shared 404, `BACK TO HOME →` to `/`); Contact email colour `#9E5A38` on wireframes (hi-fi uses Espresso `#3B2417`); Privacy demonstrative-form/no-provider statements (replaced by HubSpot wording); analytics event tracking (Parts II–III events are **not** implemented — see §7); footer small-print "(wording proposed)" (final text §4); edge-cropped 404 numerals (owner composition is inside symmetric paddings, routes doc §6).

**Guardrail:** do not invent copy, claims, features, files or behaviour. Anything marked TBD/env-config below is deliberately undecided — implement the specified placeholder behaviour, never fabricate values.

## 1. Stack & repository

Vue 3 + TypeScript + Vite, **vite-ssg**, Vue Router, Unhead, **SCSS with BEM**, pnpm, GitHub Pages. TresJS **only** for the creation-detail 3D viewer. **No Pinia** initially (Composition API/local state; static data modules). Lint/format: ESLint + Prettier. Tests: Vitest + Vue Test Utils, Playwright (adopted) for E2E/visual/a11y — see §8.

Proposed structure (plan §1): `src/{router,layouts,components,views,data,styles}`, `public/3d/` (3D assets added in implementation), project `/assets` for photographs (§6), docs as listed in §0.

**Fonts (self-hosted woff2, `font-display: swap`):** Cormorant Garamond 400/500/600 (+400 italic where boards use it), Cormorant SC 500 (ATELIER wordmark), Inter 400/500/600. No external font CDN.

## 2. Routing, prerendering & hosting

| Path | View | Notes |
|---|---|---|
| `/` | HomePage (5 section components) | destinations §5 |
| `/creations` | CreationsPage | 6 cards from creation data |
| `/creations/:slug` | CreationDetailPage | data-driven; slides/counter per flavour (routes §3) |
| `/contact` | ContactPage | HubSpot contract (routes §4) |
| `/privacy` | PrivacyPage | 15 anchored sections (routes §5) |
| catch-all `:pathMatch(.*)*` | NotFoundPage | renders in place; URL preserved; no redirect |

- Prerender all content routes with vite-ssg. **404:** build must emit a root `404.html` that boots the same app so GitHub Pages serves **HTTP 404** for direct/refresh unknown URLs and the router catch-all renders the same view in-app (mechanism per plan §2; acceptance = routes-doc §6 QA matrix against a static preview + deployed site — Vite dev fallback proves nothing about status).
- **Base path:** configure Vite `base` for the deployment target (custom domain vs project subpath, §7 D1); all asset URLs must be base-safe.
- **Scroll:** entry resets to top (incl. creation-to-creation and 404 recovery to `/`); Privacy anchors use scroll-margins (routes §5); carousel changes create no history; Contact submit never resets scroll or blocks navigation; Back/Forward behave normally everywhere.
- Static hosting only: no server redirects/headers/rewrites; `noindex` is meta-only and only on 404.

## 3. Tokens

**Breakpoints/canvases:** desktop ≥1024 @1440, tablet 768–1023 @768, mobile <768 @375. **Margins:** 96/48/24. **Content width:** 1248 desktop. **Spacing:** 8/16/24/32/48/64/96. **Radii:** sharp (0) default — exceptions only: slug mobile creation-nav buttons 2px, media-failure retry button 4px. **Shadows:** none.

**Colours (14 SCSS variables):** Ivory `#F5EEE2` · Cream `#F5EEE2` (same value) · Rose `#E8D5D0` · Deep Cocoa `#241509` · Espresso `#3B2417` · Cocoa `#4A2E1E` · Muted on Light `#6B584A` · Muted on Rose `#5E423A` · Supporting on Dark `#E8D9C8` · Terracotta `#C07A5B` · Ivory Image `#E9E0D1` · Rose Image `#D8C0BC` · Ivory Field Stroke `#D9CDBB` · Rose Field Stroke `#C4A8A2`. Implementation-only usages from Parts: dark terracotta `#9E5A38` (light-ground hovers/CTA), logo divider tan `#9A7A5E` (artwork only).

**Typography:** Cormorant Garamond Display 88/600 lh1.08 · Section 72/500 lh1.12 · Section 52/500 lh1.15 · Card 32/600 lh1.2 · Card 22/600 lh1.25; Inter Body 20/400 lh1.5 · Body 18/400 lh1.55 · Descriptor 16/400 lh1.5 · Descriptor 14/400 lh1.5 · Button 18/500 lh1.2. Route overrides in the routes doc govern where specified (Privacy headings/subheads, 404 heading/eyebrow, slug panel, Contact form per Part III).

## 4. Shared shell & components

- **AppHeader:** light theme default (A2 lockup — pod paths/ellipses/divider + CACAO/ATELIER artwork, nav Creations/Contact, hairline). `theme="dark"` **only on 404**: Ivory artwork/nav (tan divider retained), no hairline, continuous Deep Cocoa, `position: static` (not sticky). Logo as inline SVG artwork (recolourable), not live text. Mobile: wordmark + hamburger with ≥44×44 invisible target; **MobileNav = non-modal disclosure panel** (`aria-expanded`/`aria-controls`): outside press closes, Escape closes + focus returns to button, link activation closes, resize ≥768 closes, no focus trap (owner §120).
- **AppFooter:** shared footer on every route **except 404** (not rendered there; no substitute). Final small print, verbatim: `© 2026 Cacao Atelier — fictional portfolio concept`. Footer ground: Deep Cocoa desktop; Cocoa tablet/mobile (per boards).
- **Skip link** in shell → `<main tabindex="-1">`. Landmarks header/nav/main/footer unchanged on content routes.
- **Buttons/links/focus:** semantic `<a>`/`<RouterLink>` for all navigation. Focus-visible: **2px ring, 2px offset — Espresso on light grounds, Cream `#F5EEE2` on dark** (never Terracotta). Hovers per surface: Hero outline → Rose fill; Closing solid → Espresso (pressed Deep Cocoa); text/header links on light → dark terracotta `#9E5A38`; footer links on cocoa → Supporting `#E8D9C8`; **404 recovery link on Deep Cocoa → Terracotta `#C07A5B` text/underline** (5.21:1). Pressed states per `Foundations — Interactive States` board; text links have no distinct pressed treatment.
- Tablet/mobile header/footer artwork in Penpot is recreated shapes — in code this is simply the one responsive shell; the caveat matters only for future Penpot changes, not the build.

## 5. Content & data principles

- Copy is **verbatim** from the sources in §0 (route handoff §9 for Privacy as revised; Contact handoff + approved microcopy Parts III/§§75–76; slug copy §20 of its handoff; 404 copy routes §6; homepage copy from hi-fi boards/Part I). Do not paraphrase, shorten or "improve".
- `src/data/creations.ts`: six flavours in order — `raspberry-noir`, `pistachio-rose`, `passionfruit-caramel`, `matcha-sesame`, `citrus-ember`, `smoked-tea-caramel` — each with name, descriptor/story copy, Main/Additional/Macro image + approved alt (assets doc), and `has3d: true` only for raspberry-noir + citrus-ember. Gallery, Featured (home) and detail all consume this one data source.
- Contact FAQs/enquiry types/microcopy: single data module from Part III sources. Privacy: static sections in the view (ids in routes §5). No CMS, no runtime fetches for copy.

## 6. Assets

Photographs live in the project **`/assets`** folder (owner-supplied, 34 files; manifest + slot mapping in the assets/boards doc). Serve them with explicit width/height or aspect-ratio boxes + `object-fit: cover` at the Part I §7 crops (and per-route board crops); lazy-load below-the-fold images; derivatives/responsive sizes may be generated at build if file weights require (check sizes at build start — few files, no known blocker). **3D:** owner supplies `public/3d/raspberry-noir.glb` (+`.png` poster) and `public/3d/citrus-ember.glb` (+`.png`) during implementation (§120); compress/decimate GLBs for web, poster = instant paint + failure fallback. Pins: no external asset CDNs; no stock imagery beyond the supplied files.

## 7. SEO, metadata, analytics & launch configuration

- Titles: Contact `Contact | Cacao Atelier` (+ its supplied meta description); Privacy `Privacy Policy | Cacao Atelier` pattern (owner default §119); slug unique per creation (Part II §II.8.6: title/meta/canonical + OG/Twitter large-card from creation data, absolute URLs); Home/Gallery per Part I. Canonicals generated absolute from `VITE_SITE_URL` once the domain exists (owner supplies domain at GitHub Pages launch). 404: title `Page Not Found — Cacao Atelier`, `<meta name="robots" content="noindex">`, **no canonical, no dedicated OG image**.
- **Analytics: none.** Owner decision (§119) supersedes the event inventories in Parts II–III — implement **no** tracking provider and **no** analytics events. (Privacy §08 already states this.)
- **Launch-time configuration (env, not design):** `VITE_SITE_URL` (domain/canonicals), HubSpot `portalId`/`formGuid` + timeout + spam settings (routes §4), Privacy `Last updated` date constant (boards: 27 December 2026; change only if publication differs). Nothing else is outstanding.

## 8. Testing & QA gates

Strategy detail: Technical Implementation Plan §8. Non-negotiable gates:
- CI: ESLint/Prettier, `vue-tsc`, Vitest unit + Vue Test Utils component tests, production build asserting all routes + `404.html` emitted, Playwright E2E/visual/a11y.
- Per-route acceptance matrices in the routes doc (slug carousel/viewer fallbacks — mocked GLB success/failure; Contact mocked-HubSpot success/4xx/5xx/timeout; Privacy scroll-spy/dropdown/focus; 404 hosting matrix incl. deployed HTTP-404 check).
- Accessibility: axe per route/state + manual keyboard journeys; focus-ring visibility per surface; reduced-motion emulation; target sizes (44px mobile/hamburger/FAQ/checkbox-row/404 link; ≥24px desktop text controls).
- Visual regression: Playwright baselines at 1440/768/375 seeded from hi-fi board exports (animations frozen), diffs reviewed; intermediate-width overflow checks (1024 boundary, short desktop viewports).
- Exit: all matrices green, zero critical/high a11y findings, deployed 404 status verified, Privacy↔Contact statements consistent (HubSpot named, analytics none).

## 9. Residual flags for the implementer (not blockers)

- 404 entrance animation: implement behind one flag (default on per Part V starting values; off under reduced-motion) — keep-vs-static is decided in implementation visual QA (owner §119). Heading levels: hidden H1 `404 — Page Not Found` + visible heading as H2 (Part V recommendation, unconfirmed — flag in PR description).
- Penpot text-box metrics ≠ browser line boxes: tune numeral/header glyph placement against rendered output (routes §6), preserving the boards' visual relationships.
- Optional Penpot cosmetic cleanup (Part II §II.10.6) is out of scope for the build.
