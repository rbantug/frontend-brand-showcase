# Cacao Atelier — Technical Implementation Plan

**Status:** Complete — owner decisions settled (§§119–122) and the final implementer handoff documents written 2026-12-27 (decision log §123). No code is produced in this phase.
**Inputs (authority order):** Penpot hi-fi boards (`Cacao Atelier - Design`, 14 pages) > Stage 6 handoff Parts I–VI (`cacao-atelier-stage6-validation-handoff.md`) > decision log §§1–117 > route handoffs (`cacao-atelier-design-handoff-revised.md`, `cacao-atelier-creations-detail-llm-handoff.md`, `cacao-atelier-handoff-contact-page.md`, `cacao-atelier-privacy-route-design-handoff.md`, `cacao-atelier-404-route-design-handoff.md`) > this plan. Where wireframe and hi-fi boards differ, hi-fi governs (e.g. Contact email colour). Superseded items are listed in Part VI §VI.8 — implementers must not resurrect them.

---

## 1. Stack & repository architecture

Confirmed stack (design handoff + route handoffs): **Vue 3 + TypeScript + Vite, vite-ssg, Vue Router, Unhead, TresJS (slug viewer only), SCSS with BEM, pnpm, GitHub Pages hosting.** Testing: Vitest + Vue Test Utils; ESLint + Prettier; Playwright proposed (§8, decision D7). **No Pinia initially** — Composition API + local state (design handoff); shared static data lives in typed data modules, not a store.

Proposed structure:

```
src/
  main.ts / entry.ts          # app + ssG entry (see §2 for 404.html strategy)
  router/index.ts             # routes + catch-all + scrollBehavior
  layouts/AppShell.vue        # header/(footer) composition; footer omitted on 404
  components/
    AppHeader.vue             # props: theme 'light' | 'dark' (dark = 404 only, static)
    AppFooter.vue             # shared footer (all routes except 404)
    MobileNav.vue             # disclosure panel inside AppHeader (behaviour D5)
    buttons/TextLink.vue, ButtonOutline.vue, ButtonSolid.vue
    creations/CreationCard.vue, CreationNav.vue (prev/next), CarouselControls.vue
    contact/FaqAccordion.vue, EnquiryForm.vue
    privacy/ContentsNav.vue (desktop), ContentsControl.vue + ContentsDropdown.vue (tablet/mobile)
    not-found/NumeralArtwork.vue
  views/ HomePage.vue (5 section components), CreationsPage.vue, CreationDetailPage.vue,
         ContactPage.vue, PrivacyPage.vue, NotFoundPage.vue
  data/creations.ts           # six flavours, image slots, alt texts, has3d (§5)
  data/contact.ts             # FAQs, enquiry types, approved microcopy (§5)
  styles/ tokens.scss (colours/type/spacing), base.scss, utilities, per-component SCSS (BEM)
public/                       # 3D models + poster PNGs (added in implementation), favicon, OG (TBD)
assets/images/                # owner-supplied photographs (manifest §7)
```

Fonts: Cormorant Garamond (400/500/600 + italic 400 as used), Cormorant SC 500 (ATELIER wordmark), Inter (400/500/600). Plan: self-host woff2 (Fontsource or vendored files) — no external font CDN dependency; `font-display: swap`. Exact packages are an implementation detail within this constraint.

## 2. Routing, prerendering & hosting

| Path | View | Notes |
|---|---|---|
| `/` | HomePage | destinations per Part I §8 |
| `/creations` | CreationsPage | six flavour cards → slugs |
| `/creations/:slug` | CreationDetailPage | data-driven; unknown slug → NotFoundPage in place (URL preserved) |
| `/contact` | ContactPage | HubSpot contract §5.4 |
| `/privacy` | PrivacyPage | anchor sections §5.5 |
| catch-all `:pathMatch(.*)*` | NotFoundPage | in-app unknown routes; **no redirect/rewrite** |

- **SSG:** vite-ssg prerenders `/`, `/creations`, each `/creations/:slug`, `/contact`, `/privacy` (content routes). 
- **404.html strategy (decision at build, verify in QA):** GitHub Pages serves a root `404.html` with HTTP 404 for unknown paths. Recommended approach: emit a `404.html` entry that boots the same app (vite-ssg multi-page/entry support if available in the pinned version; otherwise post-build copy of the app shell to `404.html`) so the router catch-all renders NotFoundPage at the preserved URL. The mechanism is deferred by the 404 handoff (§12); acceptance is the Part V §V.7.8 test matrix against a GitHub-Pages-like static preview and the deployed site (dev-server SPA fallback returns 200 and proves nothing about status).
- **Base path:** GitHub Pages project-site subpaths break absolute asset URLs — configure Vite `base` from the deployment target (custom domain vs project path is decision D1); all asset references must be base-relative-safe.
- **Scroll behaviour:** route entry resets to top (incl. slug creation-to-creation, recovery `/` from 404); in-page anchors on Privacy offset by scroll-margin (§5.5); normal Back/Forward history semantics preserved; carousel changes create no history entries; no scroll restoration tricks on Contact submit.
- **No server features** exist on GitHub Pages: no redirects, headers, or rewrites — `noindex` is a meta tag (404 only), canonicals are absolute links once the domain is known (D1).

## 3. Design tokens (code mapping)

**Colours (14 library tokens → SCSS custom properties):** Ivory `#F5EEE2`, Cream `#F5EEE2` (duplicate swatch — map to the same variable), Rose `#E8D5D0`, Deep Cocoa `#241509`, Espresso `#3B2417`, Cocoa `#4A2E1E`, Muted on Light `#6B584A`, Muted on Rose `#5E423A`, Supporting on Dark `#E8D9C8`, Terracotta `#C07A5B`, Ivory Image `#E9E0D1`, Rose Image `#D8C0BC`, Ivory Field Stroke `#D9CDBB`, Rose Field Stroke `#C4A8A2`. Plus implementation-only usage recorded in Parts: dark terracotta `#9E5A38` (light-ground hovers/CTA — 4.58:1), logo divider tan `#9A7A5E` (artwork only).

**Typography:** Cormorant Garamond Display 88/600 (lh 1.08), Section 72/500 (1.12), Section 52/500 (1.15), Card 32/600 (1.2), Card 22/600 (1.25); Inter Body 20/400 (1.5), Body 18/400 (1.55), Descriptor 16/400 (1.5), Descriptor 14/400 (1.5), Button 18/500 (1.2). Route overrides govern where Parts specify (e.g. Privacy headings 40/32/28, subheads Inter 15/600 uppercase; 404 heading 52/40/32, eyebrow Inter 14/600 Rose; slug panel scale Part II).

**Layout:** breakpoints ≥1024 / 768–1023 / <768; canvases 1440/768/375; margins 96/48/24; content width 1248 (desktop); 8pt spacing scale (8/16/24/32/48/64/96). Radii: sharp (0) by default — approved exceptions only: slug mobile creation-nav buttons 2px, media-failure retry button 4px. Shadows: none in code (Penpot shadow shapes exist only on legacy wireframe-kit shapes).

## 4. Shared components

- **AppHeader:** light theme default (A2 lockup, Creations/Contact nav, hairline); `theme="dark"` **only** for 404 (Ivory lockup/nav incl. pod artwork + retained tan divider, no hairline, static/not sticky, continuous Deep Cocoa). Mobile: wordmark + hamburger (≥44×44 invisible target) opening MobileNav (behaviour per D5). Active-route nav styling per route specs (no active state specified for header links in design — keep default treatment unless Part I–VI says otherwise; do not invent).
- **AppFooter:** shared footer on every route **except** 404 (not rendered there; no substitute). Tablet/mobile footer artwork is recreated shapes in Penpot — in code it is one responsive footer component; the small-print string is decision D4 (boards carry "…(wording proposed)").
- **Buttons/links:** outline (300×64 desktop, responsive per Part I §6), solid dark-terracotta (Closing CTA), underlined text links — all with Default/Hover/Focus-visible/Pressed per `Foundations — Interactive States` (2px ring, 2px offset; Espresso on light, Cream `#F5EEE2` on dark; hovers per surface incl. 404 Terracotta-on-dark, Part V §V.7.6). Semantic `<a>`/`<RouterLink>` for all navigation; skip link to `<main tabindex="-1">` in the shell (Part I §8.3).
- **Logo assets:** A2 lockup and A5 seal as inline SVG (paths from the approved artwork) so header/footer themes can recolour via `currentColor`/props; the lorem-free wordmark texts (CACAO/ATELIER) are part of the SVG artwork, not live text.

## 5. Per-route implementation maps

### 5.1 Home `/` — `HomePage.vue` = Hero, Philosophy, FeaturedCreations, Craft, ClosingCta (Part I §§5–8)
Destinations: Hero/Closing CTAs + "Explore all creations" → `/creations`; header/footer links as §4. Images in aspect-ratio boxes with `object-fit: cover` (Part I §7 crop table governs); lazy-load below the fold; D1 pattern per D5.

### 5.2 Gallery `/creations` — six flavour cards from `data/creations.ts`
Card → `/creations/<slug>`; photography undistorted (cover crops per board); no prices/ratings/cart cues.

### 5.3 Creation detail `/creations/:slug` — one template, data-driven (Part II §II.8)
- **Data:** per flavour: slug, name, descriptor/story copy (approved §20), Main/Additional/Macro images + approved alt texts (§§71–72), `has3d` (only `raspberry-noir`, `citrus-ember`), previous/next derived from array order (boundaries disabled, never wrap).
- **Entry sequence:** scroll top, slide 01, loading overlay, preload photos (+ GLB where applicable); no position persistence.
- **Carousel:** no autoplay/no loop; counter + progress; keyboard ←/→ only when focus is in carousel/viewer region; `aria-live` slide announcements; touch swipe (photo slides); mobile: sticky stage `min(560px, 62dvh)`, 44px outlined prev/next containers; desktop/tablet: text links with ≥24px padded hit areas.
- **3D viewer (01/05 slide 04):** TresJS GLB, contained in-stage; drag rotate, wheel/pinch zoom (clamped, no layout shift), reset on activation, instruction text fading after first interaction, keyboard rotate/zoom/reset on focus. Unsupported/uninitialised → slide omitted (`/ 03`); transient failure after init → in-stage failure/retry (NOT a route 404). Gesture arbitration: viewer owns drag/pinch/wheel on slide 04; PREV/NEXT are tap-only.
- **Unknown slug:** shared NotFoundPage in place, URL preserved (§5.6 routing) — **not** a link to `/creations` (superseded, §111).

### 5.4 Contact `/contact` — `EnquiryForm.vue` + `FaqAccordion.vue` (Part III §III.7)
Fields: Name*, Email*, Enquiry type* (select; placeholder vertically centred), Subject (optional), Message* (2,000-char limit + live counter), consent checkbox* (unchecked default; label row is the ≥44px target in code). Validate on submit only; errors beside fields; focus first invalid; per-field clearing on correction; approved microcopy verbatim (Part III / §§75–76 — final handoff docs embed the strings). Submission via **HubSpot Forms API** (no custom backend): success only on confirmed receipt (replace form with approved success message, clear, focus + announce, no redirect, no second-submit button); definite failure vs **uncertain/timeout** states are distinct banners (no auto-retry; preserve input; direct to email); sending state disables the button only (page otherwise usable); invisible spam protection as available. **All HubSpot identifiers, timeout values and spam configuration are D2 placeholders (env config) — do not hardcode or represent as configured.** FAQ: all collapsed initially, multiple open allowed, ≥44px headers, full keyboard/SR operation. No draft storage anywhere. Analytics events per Part III §III.7.6 (provider D1; never PII). Photo: `cacao-atelier-box-hands-portrait-2.jpeg` (720×780; desktop exact-fit, tablet/mobile cover-crops).

### 5.5 Privacy `/privacy` — single-column document (Part IV §IV.7)
Sections 01–15 with stable ids (proposed slugs: `introduction`, `information-we-collect`, `how-we-use-information`, `contact-form-and-enquiries`, `third-party-service-providers`, `international-data-transfers`, `cookies-and-similar-technologies`, `analytics`, `data-retention`, `data-security`, `your-privacy-rights`, `external-links`, `policy-updates`, `contact-us`, `about-this-policy`); subsections 2.1–2.3/7.1–7.3 as H3. Desktop sticky sidebar (top 120px); tablet/mobile sticky control (top = header height 72/64) with overlay dropdown (`max-height: min(55dvh, …)`, native independent scroll — custom scrollbars must **not** be drawn); scroll-spy updates active item **during scroll** (desktop bar+semibold; tablet scalar label; mobile ellipsis with full accessible name); select/outside/Escape close with focus rules (heading `tabindex="-1"`); resize ≥1024 closes panel → sidebar. Scroll-margins 120/136/128px. Reduced-motion: instant anchor scrolling. No analytics/form/backend on this route. Copy verbatim from the approved handoff §9 (final handoff docs embed/point to the single copy source).

### 5.6 Shared 404 — `NotFoundPage.vue` (Part V §V.7)
One view for both hosting contexts (§2). Copy-first DOM (hidden H1 per D6, eyebrow, visible heading, description, link) with `aria-hidden` numeral artwork positioned visually above; numerals absolute in a clipped, container-width region (sizes/positions Part V §V.5; tune glyph tops in QA); Terracotta divider + 44px rhythm; single recovery `RouterLink` to `/` (arrow `aria-hidden`, ≥44px hit height); mount-once staggered fade (values Part V §V.7.7) disabled entirely under `prefers-reduced-motion`; dark static header, no footer; Unhead title `Page Not Found — Cacao Atelier` + `noindex`, no OG image, no canonical.

## 6. SEO, metadata & analytics

- **Titles:** Home/Creations/slug titles per Parts I–II (unique per creation: Part II §II.8.6); Contact `Contact | Cacao Atelier` + supplied meta description (Part III §III.7.7); Privacy title proposal `Privacy Policy | Cacao Atelier` (Part IV §IV.9.1 — owner confirm under D3); 404 fixed (Part V §V.7.9).
- **Canonical/OG/Twitter:** absolute URLs once the production domain is known (D1); slug routes require `og:` + Twitter large-card from per-creation data (Part II); no OG image on 404.
- **Analytics events (specified, provider TBD D1):** slug — `creation_view`, `carousel_slide_change`, `3d_viewer_interaction`, `previous_creation_click`, `next_creation_click`, `back_to_collection_click`; Contact — `contact_page_view`, `contact_form_start`, `contact_form_submit_success`, `contact_form_submit_error`, `contact_email_click`. Never send PII (names, email, subject/message). No events on Privacy or 404.

## 7. Asset manifest (present in `assets/images/`, 34 files)

Confirmed mappings: **slug sets** (Main/Additional/Macro per flavour): `raspberry-noir-1` trio, `pistachio-rose-5` trio, `passionfruit-caramel-4` trio, `matcha-sesame-2` trio, `citrus-ember-1` trio, `smoked-tea-caramel-1` trio (all present). **Contact portrait:** `cacao-atelier-box-hands-portrait-2.jpeg`. Home slots (hero still life, featured dominant/supporting, craft process) use owner-supplied photography already placed in Penpot — the implementer maps each Penpot fill to its source file at build start (fill-level audit in the handoff-doc phase; candidates present include `hero-img-5.jpeg`, the flavour files, and `cacao-atelier-box-hands-*` process shots, with `aspect-ratio` + `object-fit: cover` per Part I §7 crops). **Unassigned reference files** (do not ship unless assigned): `cacao_atelier_brand_colour_reference.png`, `guide.jpeg`, spare `cacao-atelier-box*` variants. **Added in implementation (owner-supplied):** GLB + transparent PNG renders for 01/05 slide 04 (convention: `public/3d/<slug>.glb`, poster `public/3d/<slug>.webp|png`), favicon/OG if D1 approves.

## 8. Testing strategy

Layers and gates (executed in implementation; strategy and matrices are defined here and in the handoff docs):
- **CI gates:** ESLint/Prettier, `vue-tsc`, Vitest unit + Vue Test Utils component tests, production build (asserts all routes + `404.html` emitted), E2E suite (Playwright proposed, D7).
- **Per-route acceptance matrices:** Home/Gallery destinations + image integrity; slug carousel/viewer/fallbacks/unknown-slug (Part II); Contact validation/submission-state machine with **mocked** HubSpot (success/4xx/5xx/timeout — no real credentials in tests); Privacy anchors/scroll-spy/dropdown/focus/resize; 404 hosting matrix (direct/refresh/in-app/Back-Forward/recovery/URL-preservation/HTTP-404/valid-routes, Part V §V.7.8) run against a static preview with 404-fallback behaviour and confirmed on the deployed GitHub Pages site.
- **Accessibility:** axe scans per route/state + manual keyboard journeys, focus-ring visibility per surface, reduced-motion emulation, target-size checks (44px mobile/hamburger/FAQ/checkbox-row/404-link; ≥24px desktop text controls per Parts).
- **Visual regression:** Playwright screenshot baselines at 1440/768/375 per route/state (animations frozen, 404 numerals in final state) diffed against baselines seeded from the Penpot hi-fi exports; diffs owner-reviewed. Intermediate widths checked for overflow (1024 boundary, short desktop viewports on 404).
- **Performance budgets (proposed, owner confirm in D1/D7):** lazy below-fold images, GLB only on 01/05 slide 04, no 3D payload elsewhere; Lighthouse checks in CI as reporting (not blocking until baselined).
- **Exit criteria:** all matrices green, zero critical/high a11y findings, visual diffs signed off, deployed-site 404 status verified.

## 9. Open decisions register (owner input needed before final handoff docs)

| # | Decision | Recommendation / default if undecided |
|---|---|---|
| D1 | Production domain, canonical strategy, OG images/hosting, analytics provider | Implement env-config (`VITE_SITE_URL`, analytics ID) with relative-safe base; decide before launch. 404: no OG image regardless. |
| D2 | Contact email address (boards: `hello@cacaoatelier.com` placeholder), HubSpot portal/form IDs, timeout + spam configuration, final photo alt wording | Env-config placeholders; behaviour contract (§5.4) is fixed regardless of values. Alt wording: owner-supplied or handoff-suggested text confirmed by owner. |
| D3 | Privacy `Last updated` date (boards: 26 December 2026), `privacy@` plain text vs `mailto:`, SEO title/meta | Keep board date unless launch differs; plain bold text (non-operational address); title `Privacy Policy \| Cacao Atelier` pattern. Deployment-alignment updates (§VI.7.5) trigger only if Contact/analytics go live. |
| D4 | Footer small-print final wording (component carries "(wording proposed)") | Owner supplies final string before launch; placeholder must not ship — launch-blocking checklist item. |
| D5 | Homepage carryovers: mobile-menu open behaviour; tablet Featured supporting images side-by-side as drawn; D1 exact SVG vs recreated pattern | Menu: accessible disclosure panel (aria-expanded, Escape closes + focus return, links close). Tablet images: as drawn. D1: recreated pattern as placed unless exact SVG supplied. |
| D6 | 404: entrance animation keep-vs-static (visual QA), heading levels, default OG-metadata emission | Implement animation with a single feature flag (default on, off under reduced-motion); hidden H1 + visible H2; site-default meta without OG image. |
| D7 | Adopt Playwright for E2E/visual/a11y (§8)? | Recommended yes (dev-only dependency; baselines seeded from hi-fi boards). Alternative: Vitest/browser tests + manual visual QA only. |
| D8 | 3D asset delivery in implementation: GLB + PNG poster files for 01/05, naming/location | Owner supplies at implementation start; convention §7. Viewer behaviour is fully specified either way (fallback/omit-slide rules). |

## 10. Risks & constraints

- **GitHub Pages is fully static:** no server redirects/headers — the 404.html + catch-all sharing (§2) and meta-only `noindex` are the only mechanisms; project-subpath base URLs are the main deployment footgun (D1).
- **HubSpot Forms API is browser-side:** CORS/identifier correctness and the uncertain/timeout semantics must be proven with mocked tests first (§8); spam protection availability depends on the HubSpot form configuration (D2).
- **GLB weight/perf:** models must be compressed/decimated for web (Draco/meshopt as needed) with the PNG poster as instant paint/failure fallback; no 3D payload on any other route.
- **Privacy/Contact coupling:** going live with form submission or analytics invalidates Privacy §§04–08/15 statements as written — the §VI.7.5 alignment gate is a launch blocker, not polish.
- **Font rendering variance:** Penpot text-box metrics ≠ browser line boxes — numeral/header glyph tuning is a visual-QA step (§5.6), not a design change.

## 11. Deliverables & sequence after this plan

On owner approval of this plan and settlement (or explicit deferral with defaults) of §9:
1. **Master implementation handoff** — stack, structure (§1), routing/hosting (§2), tokens/components (§§3–4), asset manifest (§7), testing gates (§8), decision register (§9) finalised.
2. **Per-route implementation specifications** (Home, Gallery/Detail, Contact, Privacy, 404) — board-by-board layouts per breakpoint, verbatim copy embedded or in copy files, behaviour contracts, SEO/analytics, QA matrices. Slug copy/alts and Contact microcopy/FAQs embedded verbatim from the approved sources.
3. **Board-reference index** — every hi-fi board (Parts I–V §X.3) mapped to its implementation component/route, so the implementing LLM can export and compare from Penpot without guessing.

The implementing LLM receives only: these handoff documents, the asset files, and Penpot (or exported board images) as visual reference. No design-phase conversation context is assumed.

## 12. Owner decisions update (2026-12-27, decision log §119)

- **D1 — Domain/SEO/images/analytics:** production domain is supplied at GitHub Pages launch; canonical URLs are generated absolute from the site-URL configuration once the domain exists (404: none). Images are stored in the project's `/assets` folder (few files; performance managed by lazy-loading, aspect-ratio boxes and responsive derivatives at build — no perf blocker). **No analytics** will be implemented — this supersedes the event inventories in §6/Parts II–III; do not add tracking.
- **D2 — Contact email & form backend:** `hello@cacaoatelier.com` confirmed as the contact email. **HubSpot will not be implemented.** Consequence: the §5.4 HubSpot contract is superseded — the submit mechanism on static hosting is an open decision for the owner (options presented: `mailto:` prefill to the confirmed address / third-party form service / demonstrative-only submission). Until decided, implement validation UI exactly as designed and treat transport as TBD-flagged; do not fake a confirmation. Privacy Policy demonstrative-form statements remain accurate under the mailto/demonstrative options.
- **D3 — Privacy defaults accepted:** boards' date (26 December 2026) stands as the drawable default (update at publication if launch differs — keep it a single content constant); `privacy@cacaoatelier.com` renders as bold plain text, not `mailto:`; SEO title follows the `Privacy Policy | Cacao Atelier` pattern.
- **D6 — 404 animation:** keep-vs-static is decided during implementation visual QA (implement behind a single flag; reduced-motion static regardless).
- **D7 — Playwright adopted** for E2E/visual/a11y testing (§8) as a dev-only dependency of the implementation.
- **Pending owner answers:** D4 footer small-print final wording (current board text: "© 2026 Cacao Atelier — fictional portfolio concept (wording proposed)"); D5 homepage items (mobile-menu behaviour, tablet Featured layout confirmation, D1 pattern fidelity); D8 3D file naming/location convention; D2 submission mechanism (above).
- **Alt texts (draft, §119):** new drafts for Hero, Craft and Contact photographs prepared in the approved slug style (§71) for owner approval; Featured Creations reuses the approved slug Main alt texts for the same assets. Approved texts become implementation data in `data/creations.ts` / per-slot alt attributes in the handoff-doc phase.

## 13. Owner decisions update 2 (2026-12-27, decision log §120)

- **D4 — Footer small print (final):** `© 2026 Cacao Atelier — fictional portfolio concept` ("(wording proposed)" removed). The Penpot `Shared — Footer (Proposed)` component text was updated to this exact wording (shape renamed `Footer small print`); all instances inherit it. This wording ships; no further small-print decision outstanding.
- **D5.1 — Mobile menu:** recommendation accepted with dropdown behaviour — the hamburger toggles a non-modal disclosure panel under the header (`aria-expanded`/`aria-controls`); **pressing outside the panel closes it**; Escape closes and returns focus to the button; activating a link closes it; resizing to ≥768px (inline nav) closes it. No focus trap (non-modal).
- **D5.2 — Tablet Featured images:** owner asked for the board location (Penpot `Home` page → `Home — Featured Creations — Tablet v1`, 768×1080: dominant Raspberry Noir full-width above, Pistachio Rose + Passion Fruit Caramel side-by-side beneath). **Default until owner confirms otherwise: side-by-side as drawn.** Decision pending owner's look.
- **D5.3 — D1 pattern:** keep as drawn (recreated similar pattern ships; no exact-SVG rebuild).
- **D8 — 3D assets:** convention accepted — `public/3d/raspberry-noir.glb` + `raspberry-noir.png` poster, `public/3d/citrus-ember.glb` + `citrus-ember.png`, supplied by owner in implementation.
- **D2 revised — HubSpot basic implementation:** the §12 "no HubSpot" note is superseded. Implement a **basic** HubSpot Forms API submission (§5.4 contract stands): browser POST to the HubSpot forms endpoint from env config (`portalId`/`formGuid` supplied at setup — implementation detail, not design); field mapping to confirm against the actual HubSpot form schema at setup (email; Name split into first/last name; enquiry type/subject/message as custom properties; consent transmitted only if a matching form property exists — do not invent properties); success message only on confirmed 2xx receipt; definite-failure vs uncertain/timeout banners kept distinct with no auto-retry (timeout value set at setup); spam protection via the HubSpot form's own protections (TBD at setup). **Deployment gate triggered:** before launch, Privacy §§04–08/15 must be updated from their demonstrative/no-provider statements to reflect live HubSpot processing, and consent copy reverified against §03 (Part VI §VI.7.5). Contact email `hello@cacaoatelier.com` confirmed for the email-alternative link.
- **Alt texts approved verbatim:** Hero — "Dark chocolate spheres and a flowing chocolate ribbon on a pale surface, with scattered cocoa crumbs and a broken piece"; Craft — "A chocolatier in a white uniform, cap, mask and black gloves sorting cacao beans spread on a tray, a bowl of beans beside them"; Contact — "A gloved hand placing a chocolate into an open box of six chocolates, with a flavour card beside it"; Featured Creations reuses the approved slug Main alt texts (§72) for the same assets. These become implementation data in the handoff-document phase.

## 14. Owner decisions update 3 (2026-12-27, decision log §122)

- **D5.2 closed:** tablet Featured supporting images stay side-by-side as drawn (`Home — Featured Creations — Tablet v1`).
- **Privacy Policy updated for HubSpot (owner-approved draft §121, applied):** the privacy handoff doc §9 copy and §8.1 distinctions were revised (form connected to HubSpot; §§02–06/09/15 present-tense provider wording; six-month retention now the actual guideline; §15 fictional-brand framing retained with HubSpot disclosure; §§07–08 cookies/analytics unchanged — still no analytics). All 7 Privacy hi-fi boards (desktop main; tablet/mobile mains + active + dropdown-open states) received the 26 approved replacements and `Last updated: 27 December 2026`; boards reflowed (desktop 12031→12000, tablet 10377→10325, mobile 15269→15087) with zero doc overlaps and footer grounds flush (a footer-leaf offset defect in the reflow was caught by audit and restored to exact source offsets). Wireframe boards retain the old copy as historical references — **implement from hi-fi boards / revised §9 copy only**. The Part VI deployment-alignment gate for the form provider is now satisfied in copy; at launch, HubSpot account details (portal/form IDs) are configuration, not copy.
