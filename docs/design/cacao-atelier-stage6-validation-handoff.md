# Cacao Atelier — Stage 6 Validation & Handoff

**Date:** 2026-12-16
**Status:** Validation complete. Read-only stage — **no Penpot design changes were made**.
**Source of truth:** `cacao-atelier-design-handoff-revised.md`, `cacao-atelier-ai-penpot-design-plan-revised.md`, `cacao-atelier-decision-log.md`, `AGENTS.md`.

## 1. What was inspected

- **Penpot file:** `Cacao Atelier - Design` (`50300f4a-74fd-8190-8009-17ee71c65424`).
- **Pages (5):** `Home`, `Logo Exploration`, `Wireframe Kit`, `Visual Exploration — Home`, `Design Foundations`.
- **Library:** 14 colours, 10 typographies, 8 components, active `Stage 4 Proposed` token set (per decision log; the current plugin API does not expose token internals for direct inspection).
- **Home page boards:** 5 Stage 2 wireframes (reference only), 7 desktop hi-fi frames, 7 tablet frames, 7 mobile frames.
- **Visual verification:** all 7 desktop hi-fi boards exported and reviewed in this stage; tablet and mobile boards were visually verified earlier in the session after the owner's edits.
- **Analyses run:** WCAG contrast ratios for 18 foreground/background pairs; interactive-element dimensions for touch-target review; hidden-layer flags; page-level stray-shape scan.

## 2. Validation results

| Check | Result | Notes |
|---|---|---|
| Brand clarity | ✅ Pass | Real Column A artwork throughout: A2 horizontal lockup in all headers, A5 seal in tablet/mobile footers and the shared Footer component main. Motto present. |
| Hierarchy | ✅ Pass | Display 88 → section 72/52 → body 18 → descriptor 14–16; consistent Cormorant Garamond + Inter pairing across all sections. |
| Section purpose | ✅ Pass | Each homepage section matches the approved structure and uses verbatim copy. |
| Visual rhythm | ✅ Pass | Ground sequence ivory → rose → ivory → rose → deep cocoa; image-led and typography-led sections alternate as approved. |
| Balance | ✅ Pass | Featured is asymmetric (1 dominant + 2 supporting); Craft reverses the balance (text left, image right); desktop/tablet Philosophy uses the flipped body-left/headline-right split. |
| Image direction | ✅ Pass | Real photography placed in Hero, Featured (×3) and Craft at all three breakpoints; editorial still-life and process imagery match the approved direction. |
| Portfolio-not-ecommerce | ✅ Pass | No prices, ratings, availability labels, carts, checkout or purchase controls. Only `Explore our creations` / `Explore all creations` links to `/creations`. |
| Responsiveness | ✅ Pass | 1440 / 768 / 375 frames exist with genuine adaptation (stacking, type reduction, nav collapse, Featured recomposition), not scaled desktop. |
| Contrast | ✅ Pass | All text pairs pass WCAG AA. The Closing CTA button was changed from terracotta `#C07A5B` (2.95:1) to dark terracotta `#9E5A38` (**4.58:1** with cream) at all three breakpoints; the Hero outline button passes at 12.55:1. See §9 item 2. |
| Keyboard / focus states | ✅ Specified (2026-12-16) | `Foundations — Interactive States (Proposed)` defines Default / Hover / Focus-visible / Pressed for buttons, links, nav and hamburger; see §5 and §8. |
| Touch targets | ⚠️ Spec needed | Buttons are ≥44px (300×64 desktop, 260×56 tablet, 240–280×52 mobile) but the mobile hamburger is a 24×11 graphic and footer nav links are 100×20 — they need invisible ≥44×44 hit areas in code. |
| Implementation feasibility (Vue 3 / SCSS) | ✅ Pass | All effects are CSS-achievable; no WebGL dependency required for the homepage. |
| Structural integrity | ⚠️ 2 notes | Desktop `Home — Footer — Hi-fi v1` has its A5 seal layers hidden on the instance (the shared component main is correct); one pre-existing loose `Group` near the footer was intentionally left untouched. |

## 3. Approved Penpot inventory

**Use for implementation:** the `… — Hi-fi v1` desktop frames, the `… — Tablet v1` frames, and the `… — Mobile v1` frames on the `Home` page. Wireframes on `Home` and exploration boards are reference only.

| Section | Desktop (1440) | Tablet (768) | Mobile (375) |
|---|---|---|---|
| Header | `Home — Header — Hi-fi v1` | `Home — Header — Tablet v1` | `Home — Header — Mobile v1` |
| Hero | `Home — Hero — Hi-fi v1` | `Home — Hero — Tablet v1` | `Home — Hero — Mobile v1` |
| Philosophy | `Home — Philosophy — Hi-fi v1` | `Home — Philosophy — Tablet v1` | `Home — Philosophy — Mobile v1` |
| Featured Creations | `Home — Featured Creations — Hi-fi v1` | `Home — Featured Creations — Tablet v1` | `Home — Featured Creations — Mobile v1` |
| Craft | `Home — Craft — Hi-fi v1` | `Home — Craft — Tablet v1` | `Home — Craft — Mobile v1` |
| Closing CTA | `Home — Closing CTA — Hi-fi v1` | `Home — Closing CTA — Tablet v1` | `Home — Closing CTA — Mobile v1` |
| Footer | `Home — Footer — Hi-fi v1` | `Home — Footer — Tablet v1` | `Home — Footer — Mobile v1` |

**Other pages:** `Design Foundations` (tokens, specimens, shared components, and `Foundations — Interactive States (Proposed)`), `Logo Exploration` (approved Column A seal; columns B–F are explorations only), `Wireframe Kit` (5 local primitives), `Visual Exploration — Home` (Stage 3 concepts and selected directions).

## 4. Design foundations / tokens

**Colours (library, 14):**

| Token name | Hex | Role |
|---|---|---|
| Ivory | `#F5EEE2` | Primary light ground / cream type on dark |
| Cream | `#F5EEE2` | Duplicate cream swatch |
| Rose | `#E8D5D0` | Philosophy / Craft ground |
| Deep Cocoa | `#241509` | Closing CTA ground |
| Espresso | `#3B2417` | Primary text on light |
| Cocoa | `#4A2E1E` | Text on rose / footer ground (`color.background.cocoa`) |
| Muted on Light | `#6B584A` | Descriptors on ivory |
| Muted on Rose | `#5E423A` | Body copy on rose |
| Supporting on Dark | `#E8D9C8` | Supporting copy on cocoa |
| Terracotta | `#C07A5B` | Accent rules and CTA button |
| Ivory Image | `#E9E0D1` | Image field on light grounds |
| Rose Image | `#D8C0BC` | Image field on rose grounds |
| Ivory Field Stroke | `#D9CDBB` | Hairlines on ivory |
| Rose Field Stroke | `#C4A8A2` | Hairlines on rose |

**Typographies (library, 10):** Cormorant Garamond — Display 88/600 (lh 1.08), Section 72/500 (1.12), Section 52/500 (1.15), Card 32/600 (1.2), Card 22/600 (1.25). Inter — Body 20/400 (1.5), Body 18/400 (1.55), Descriptor 16/400 (1.5), Descriptor 14/400 (1.5), Button 18/500 (1.2).

**Spacing / grid / radii:** 8pt-based scale 8/16/24/32/48/64/96; desktop margins 96px; content width 1248px; tablet margins 48px; mobile margins 24px; radius 0 (sharp corners); no shadows.

**Buttons / links:** 300×64 outline espresso on light; 300×64 **dark terracotta `#9E5A38`** solid with cream label on dark (updated from terracotta `#C07A5B` to meet AA contrast); underlined text links (espresso on ivory, darker terracotta `#9E5A38` on light grounds). Decorative accent rules keep terracotta `#C07A5B`.

## 5. Component inventory and states

| Component | Contains | States defined |
|---|---|---|
| `Shared — Header (Proposed)` | A2 lockup, nav Creations / Contact, hairline; 88px tall | None (hover/focus/active to be added in code) |
| `Shared — Footer (Proposed)` | A5 seal, motto, nav Creations / Contact / Privacy, terracotta rule, small print | None |
| `Foundations — Interactive States (Proposed)` | Default / Hover / Focus-visible / Pressed visuals for the hero outline button, Closing CTA solid button, text link, header/footer nav links and the mobile hamburger | Reference spec for implementation |
| `Logo — A2 Horizontal Lockup` | Reusable header wordmark artwork | n/a |
| `WF — Section Frame / Headline / Body Text / CTA Button / Image Placeholder` | Wireframe primitives | Reference only |
| Homepage sections | Hero, Philosophy, Featured Creations, Craft, Closing CTA — build as five separate Vue components | None |

**Buttons/links:** outline CTA (Hero), terracotta solid CTA (Closing CTA), underlined text link (Featured). No form components yet — deferred to the Contact page.

## 6. Responsive layouts

- **Breakpoints:** mobile `<768px` (canvas 375), tablet `768–1023px` (canvas 768), desktop `≥1024px` (canvas 1440).
- **Type scale:** display 88 → 60 → 36; section 72 → 48 → 32; body 18 → 16 → 16; button 18 → 16 → 16.
- **Header:** desktop/tablet inline nav → mobile wordmark + hamburger.
- **Hero:** full-bleed image retained; headline/CTA over negative space at all sizes.
- **Philosophy:** desktop flipped split → tablet adapted 50/50 split (body left, headline right, vertical terracotta rule; 768×720) → mobile stack (headline → centred rule → body).
- **Featured Creations:** desktop asymmetric → tablet dominant full-width with supporting images side-by-side → mobile fully stacked.
- **Craft:** desktop split (text left, image right) → tablet/mobile stacked (image above text).
- **Closing CTA:** centred at all sizes; headline 88 → 56 → 32; D1 pattern simplified 10 → 7 → 5 contours; button 300×64 → 260×56 → 240×52.
- **Footer:** desktop row nav → tablet centred row → mobile single-line nav with centred A5 seal.

## 7. Image and asset requirements

| Slot | Desktop | Tablet | Mobile | Notes |
|---|---|---|---|---|
| Hero still life | 1440×900 full-bleed | 768×480 | 375×500 | ~16:9 source with clear left negative space; `hero-section.jfif` placed |
| Raspberry Noir (dominant) | 720×520 (1.38:1) | 600×380 | full width | 3D treatment, candidate 1 placed |
| Pistachio Rose | 464×210 (2.21:1) | 280×160 | full width | Candidate 3; crop avoids slicing the cluster |
| Passion Fruit Caramel | 464×210 | 280×160 | full width | Owner-supplied photo |
| Craft process | 584×520 (~1.12:1) | 600×340 | full width | Process-focused photo placed |

- All five slots are filled with real image fills at all breakpoints. Layer names still contain `(placeholder)` — a naming cleanup opportunity, not a content problem.
- **D1 corner pattern** is a recreated *similar* pattern (cream strokes, low opacity, mirrored corners), not the exact supplied `pattern(2).svg` motif. If the exact tile is required, place the SVG in `design-references/closing-cta/` and ask for a rebuild.
- Use `aspect-ratio` boxes and `object-fit: cover` in CSS to preserve these crops; lazy-load below-the-fold images.

## 8. Interaction and implementation notes

**Destinations:** Hero CTA, Closing CTA button and `Explore all creations` → `/creations`; header Creations → `/creations`; header/footer Contact → `/contact`; footer Privacy → `/privacy`. Mobile hamburger → menu (behaviour not yet specified).

**Vue 3 / SCSS guidance:**

1. Compose `HomePage.vue` from five section components in the approved order; header/footer are shared layout components.
2. Map the 14 colours and 10 typographies to SCSS custom properties (or a token module) and use BEM class naming.
3. Use semantic `<a>` for all links/buttons that navigate; add a skip link. Implement the `:focus-visible` spec on `Foundations — Interactive States (Proposed)`: **2px ring, 2px offset — espresso on light grounds, cream on dark grounds** (terracotta is too low-contrast against ivory/rose to serve as a focus ring). Hover: Rose fill on the outline button, espresso on the solid CTA, dark terracotta `#9E5A38` on text/header links, supporting cream on footer links; Pressed: deep cocoa `#241509` on the solid CTA, espresso on the outline CTA.
4. Give the hamburger and footer nav links invisible ≥44×44px hit areas via padding, without changing their visual size.
5. Honour `prefers-reduced-motion`; the D1 pattern is static in the design, so no animation is required.
6. Keep TresJS out of the homepage; reserve 3D for creation-detail work if later requested.
7. No commerce components. Forms are out of scope until the Contact page stage.

## 9. Open items requiring owner decision

1. ~~Desktop footer seal hidden.~~ **Resolved 2026-12-16:** the owner removed the hidden A5 layers and added a visible `Logo` group on `Home — Footer — Hi-fi v1`. Verified by structural inspection and visual export — the desktop footer now renders the A5 seal correctly.
2. ~~Closing CTA button contrast fails AA.~~ **Resolved 2026-12-16 (owner-approved):** the solid button was changed from terracotta `#C07A5B` (2.95:1) to dark terracotta `#9E5A38` (4.58:1 with cream) on `Home — Closing CTA — Hi-fi v1`, `… — Tablet v1` and `… — Mobile v1`, plus the foundation button specimen. The states board's default/focus samples and its note were updated, with Hover → espresso and Pressed → deep cocoa to keep the steps distinct. Verified by visual export of all affected boards. The Hero outline button was always compliant (12.55:1).
3. ~~Focus/hover/active states.~~ **Addressed 2026-12-16:** `Foundations — Interactive States (Proposed)` on the `Design Foundations` page defines Default / Hover / Focus-visible / Pressed for both buttons, the text link, header/footer nav links and the mobile hamburger, using only existing palette tokens. Verified by visual export. Implementation follows §8; no further decision needed.
4. **Mobile hamburger behaviour** (menu open/close, links, animation) is unspecified.
5. **Tablet Featured supporting images** are currently side-by-side; confirm or switch to stacked.
6. **Exact D1 SVG** — recreate from the supplied file, or keep the approved similar pattern?
7. **Small print wording** currently ends with "(wording proposed)"; final wording needed.
8. **Remaining routes** (`/creations`, `/creations/:slug`, `/contact`, `/privacy`, not-found) are not designed; copy has not been supplied.

Items 1–2 are the only blockers to a clean implementation handoff; the rest can proceed with the stated defaults.

## 10. Caveats

- Penpot MCP cannot export component-instance boards; the desktop header/footer instances were verified structurally and via their component mains and exports.
- Token internals were not directly readable through the current plugin API; token values come from the approved Stage 4 foundation and the decision log.
- One pre-existing loose `Group` at approximately (666, 9305) near the desktop footer was left untouched as in prior stages.
- The footer small print is explicitly marked "(wording proposed)" and must not be treated as approved copy.

## 11. Final completion report

Stages 0–5 are complete and approved, and Stage 6 validation is complete. All Stage 6 findings are resolved: the desktop footer seal was restored by the owner, focus/hover/pressed states are specified as a Penpot reference board, and the Closing CTA button now meets WCAG AA at every breakpoint. The homepage is implementation-ready across desktop, tablet and mobile. Recommended next step: begin homepage implementation in Vue 3/SCSS following this handoff; the remaining public pages need copy before their staged design work can start.

---

# Part II — `/creations/:slug` Creation Detail Template (Stage 6, 2026-12-21)

**Date:** 2026-12-21
**Status:** Validation complete. Read-only stage — **no Penpot design changes were made**. Implementation-ready subject to the two small fix approvals in §II.10 (items 1–2).
**Source of truth:** `cacao-atelier-creations-detail-llm-handoff.md` (route requirements, as superseded by owner decisions recorded in `cacao-atelier-decision-log.md` §§20–66), `cacao-atelier-ai-penpot-design-plan-revised.md` Stage 6, and the Penpot `Creation Detail` page itself.
**Supersedes:** Part I §9 item 8 for the `/creations` and `/creations/:slug` routes (both now designed and validated). `/contact`, `/privacy` and the shared 404 route remain undesigned.

## II.1 What was inspected

- **Penpot page:** `Creation Detail` — **64 hi-fi boards** (desktop 23 incl. 4 state boards, tablet 20, mobile 21 incl. the scrolled/sticky board), plus Stage 2 wireframes/state clones (reference) and the `Visual Exploration — Creation Detail` page (Concept B selected).
- **Programmatic audit (all 60 flavour boards):** descriptor / detailed description / tasting notes / title / collection label compared character-for-character against the approved desktop reference per flavour; carousel counter, PREV/NEXT text opacity, progress widths; photo presence and rectangle-vs-image aspect (distortion check); mobile 44px hit areas; hidden shapes; header presence; footer/closing-CTA absence.
- **Contrast:** WCAG ratios computed for 10 foreground/background pairs (§II.2).
- **Visual verification:** every board was export-verified during its Stage 4/5 build; owner crop moves verified in §§59, 61, 63, 66.

## II.2 Validation results

| Check | Result | Notes |
|---|---|---|
| Brand clarity | ✅ Pass | Cream A2 lockup + `BACK TO CREATIONS` on all 60 flavour boards; `THE COLLECTION · 0X / 06` on every board. |
| Hierarchy | ✅ Pass | Title P4 Section 72 (desktop) / 52 (Section 52 for 03 + 06 desktop and all tablet titles) / Card 32 (mobile); descriptor Inter 16; detailed 15 desktop · 13 mobile (lh 1.65). |
| Section purpose | ✅ Pass | One reusable template for all six creations: collection label, title, descriptor, detailed description, tasting notes, Previous/Next — per route handoff. |
| Visual rhythm / balance | ✅ Pass | Concept B (Deep Cocoa Drama): full-bleed photo + 55% copy panel (desktop/tablet), solid Deep Cocoa content (mobile); controls lower-right (desktop/tablet) / stage corner (mobile). Halftone gradient dropped by owner decision. |
| Image direction | ✅ Pass | Real owner photography at all breakpoints; **zero distorted photos** in audit (all rect aspects = image aspects); owner-verified crops recorded in §§59/61/63/66. |
| Portfolio-not-ecommerce | ✅ Pass | No prices/cart/checkout/purchase controls, and **no closing CTA** on detail pages. Shared footer is not duplicated in Penpot (0 footer/CTA boards on the page) — it follows immediately in implementation. |
| Responsiveness | ✅ Pass | Genuine adaptation at 1440 / 768 / 375, not scaled desktop. 1366 laptop is fluid range between the 1440 board and tablet behaviour (Stage 2 wireframe only; no separate hi-fi board required). |
| Copy verbatim | ✅ Pass | **Zero mismatches** — all copy identical to the approved desktop reference on all 60 flavour boards, all breakpoints. |
| Contrast | ⚠️ Mostly pass | Cream on Deep Cocoa **15.35:1**, descriptor **12.81**, detailed **10.96**, terracotta on Deep Cocoa **5.21** — all AA pass. Mobile button terracotta label on espresso **4.26:1** — marginal below AA for 10px text (see §II.10 item 2). Over-photo text at 55% panel: 3.45:1 worst-case over pure white, 8.72:1 over mid-tone photo — actual photos are mid-tone in text zones and readability was owner-tested (§II.10 item 2 note). |
| Keyboard / focus states | ✅ Specified | Focus ring per `Foundations — Interactive States (Proposed)`: 2px cream ring on dark grounds. Route keyboard behaviour (carousel arrows, 3D keyboard controls revealed on focus, guarded arrow handling) is specified in §II.8 from the route handoff. No per-board focus drawings on this route. |
| Touch targets | ⚠️ Code padding needed | Mobile ✅ — invisible 44px-high hit areas (PREV 80×44, NEXT 116×44) present on **all** mobile boards (audit). Desktop/tablet 12px text controls (~20px boxes) need ≥24px target padding in code (§53). |
| Carousel states | ⚠️ 2 fix items | Desktop + tablet correct. Mobile: PREV text incorrectly dimmed (45%) on **9 boards** (01 slides 02–04, 02 all slides, 03 all slides — inherited from the 01 first-slide clone); NEXT text not dimmed on last slide on **3 boards** (01 slide 04, 02 slide 03, 03 slide 03 — hit rectangle dimmed only). See §II.10 item 1. |
| Implementation feasibility (Vue 3 / SCSS + 3D) | ✅ Pass with caveats | All static layout is CSS-achievable; sticky mobile stage, carousel, loading/failure states are spec'd (§II.8). 3D slide needs a GLB viewer (TresJS/WebGL) for 01 + 05 only — final GLB/render assets pending owner supply. |
| Structural integrity | ⚠️ Cosmetic notes | Progress fill (160px) exceeds track (144px) on all 6 mobile last-slide boards — inherited measure; implement as % of track. 35 stale title layer names (e.g. "Creation name — Raspberry Noir" carrying other flavours' text; desktop 03/06 names intentionally annotate "Section 52") — cosmetic only. Tablet 01 slide 01 board is named `(Slide 01)` vs `(Slide 01 Main)` elsewhere. No hidden shapes anywhere. |

## II.3 Approved Penpot inventory

**Use for implementation:** all boards below on the `Creation Detail` page (Stage 2 wireframes and the `Visual Exploration — Creation Detail` page are reference only). Naming pattern: `Creation Detail - <Breakpoint> Hi-fi — 0X <Flavour> (Slide 0N <role>)`.

| Flavour | Desktop (1440×900) | Tablet (768×1024) | Mobile (375 wide) |
|---|---|---|---|
| 01 Raspberry Noir (3D) | Main board `Creation Detail - Desktop Hi-fi` + Slide 02/03 + State 3D Slide (04/04) | Slides 01–04 | Slides 01–04 + Slide 01 Scrolled photo |
| 02 Pistachio Rose | Slides 01–03 | Slides 01–03 | Slides 01–03 |
| 03 Passion Fruit Caramel | Slides 01–03 | Slides 01–03 | Slides 01–03 |
| 04 Matcha Sesame | Slides 01–03 | Slides 01–03 | Slides 01–03 |
| 05 Citrus Ember (3D) | Slides 01–04 (04 = duck placeholder) | Slides 01–04 (04 = duck placeholder) | Slides 01–04 (04 = duck placeholder) |
| 06 Smoked Tea Caramel | Slides 01–03 | Slides 01–03 | Slides 01–03 |

Plus desktop states: Loading Overlay (`PREPARING THE EXPERIENCE`), Media Failure / Retry (`TRY AGAIN`), Unsupported 3D (counter `01 / 03`). Mobile boards are physically 375px wide and content-fitted in height (1039–1080px) except the scrolled-sticky board (375×812 viewport). Boards are grouped with their headings/labels/notes per flavour row (§41).

## II.4 Design foundations for this route

- **Colours (Stage 4 tokens):** Deep Cocoa `#241509` (panel + mobile content ground), Espresso `#3B2417` (mobile button fill), Ivory `#F5EEE2` (title/counter/button values), Supporting on Dark `#E8D9C8` (descriptor), detailed text `#D8C9BC`, Terracotta `#C07A5B` (labels, rules, progress fill). **Copy panel = Deep Cocoa at 55% for all flavours, all breakpoints** (desktop panel fill-opacity audited at 0.55; tablet single full-width band; mobile solid ground).
- **Typography:** Cormorant Garamond titles (Section 72 / Section 52 / Card 32 by breakpoint and name length) + Inter (descriptor 16/1.5, detailed 13–15, tasting 13, labels 10–11 letterspaced).-mobile margins 16px (content width 343), desktop text inset 80px, tablet 48px pattern from boards. Radius 0, no shadows.
- **Section spacing (mobile):** set by relative gaps from actual line counts (§58), not absolute clones — detailed→tasting ≈24px, list→buttons ≈24px, board end = content +39px. Desktop/tablet copy positions per boards.

## II.5 Template components and states

One reusable template; per-creation data drives copy, photos, slide count (3, or 4 where 3D is supported for 01/05), and Previous/Next values.

| Element | Desktop/Tablet | Mobile |
|---|---|---|
| Header | Transparent over image; cream A2 lockup → `/`; `BACK TO CREATIONS` → `/creations`. No site nav, no hamburger | Same, in 64px scrim inside the sticky stage |
| Media stage | Full-bleed photo (3D viewer on slide 04 for 01/05); controls lower-right on softened gradient backing (stepped in Penpot, smooth in code) | 375×560 image section (sticky, §II.6); controls stage corner with 44px hit areas |
| Carousel | Counter `0N / 0T`, progress line, PREV/NEXT text controls; **no loop** (disabled at boundaries) | Same states; swipe enabled on photo slides |
| Content | Stationary over panel/band lower-left | Scrolling content on solid Deep Cocoa below stage |
| Creation navigation | Minimal text links bottom-left/right (handoff §7) | Outlined button containers 166×68 (§51 owner decision) |
| Footer | Shared site footer immediately after content (existing component; Contact reachable there) | Same |

**States (spec'd by boards + route handoff §§5–6):** full-page loading overlay (`PREPARING THE EXPERIENCE`, thin animated line, real asset progress, shown on every entry incl. cached/back-forward, fade 400–600ms, always start top + slide 01); media failure/retry in stage (`TRY AGAIN`, content stays visible, no full overlay re-show); unsupported 3D → **omit slide 04 entirely**, counter becomes `/ 03` (no static fallback slide); 3D slide → anchored object, instruction `DRAG TO ROTATE · SCROLL / PINCH TO ZOOM` (fades after first interaction), reset orientation/zoom on re-activation.

## II.6 Responsive layouts

- **Desktop ≥1024 (1440 board, fluid to 1366):** full-bleed stage; stationary lower-left copy panel (55%); lower-right carousel controls; Previous/Next text links. Title Section 72, dropping to Section 52 where the name needs it (03, 06).
- **Tablet 768:** desktop-style overlay composition with scrolling if necessary; single full-width 55% Deep Cocoa band behind copy + controls (owner-verified pattern); title Section 52.
- **Mobile <768 (375):** image section + header + controls are `position: sticky; top: 0` with height `min(560px, 62dvh)` (stage scales down on short viewports); solid Deep Cocoa content scrolls beneath (§52). Specimen: `… (Slide 01 Scrolled - Sticky)` board. 3D gesture arbitration per §55: viewer captures drag/pinch/wheel (`touch-action: none`), carousel swipe disabled on slide 04, PREV/NEXT tap-only in stage corner.

## II.7 Image and asset requirements

| Slot | Source (owner-supplied) | Notes |
|---|---|---|
| 01 Main / Additional / Macro | `raspberry-noir-1*.jpeg` | Additional is portrait top-down |
| 02 Main / Additional / Macro | `pistachio-rose-5 / -additional / -macro` | |
| 03 Main / Additional / Macro | `passionfruit-caramel-4 / -additional / -macro` | |
| 04 Main / Additional / Macro | `matcha-sesame-2 / -additional / -macro` | |
| 05 Main / Additional / Macro | `citrus-ember-1 / -additional / -macro` | |
| 06 Main / Additional / Macro | `smoked-tea-caramel-1 / -additional / -macro` | Main is a wide panorama (2.6:1) |
| 3D slide 04 (01, 05 only) | GLB model for the web viewer; transparent PNG render for Penpot parity | **Pending owner supply** — rubber-duck placeholder (4267×4267, contained) stands in on all slide-04 boards |

- Photography ships as WebP with cache headers + versioned filenames (route handoff §6). Use `object-fit: cover` with the owner-verified reference crops (§§59/61/63/66 and desktop/tablet crop records) as the default focal points.
- OG/social images: six dedicated 1200×630 crops still to be produced and hosted (route handoff §10).

## II.8 Interaction and implementation notes (Vue 3 / SCSS)

1. **Routing:** `/creations/:slug` from creation data (slug → flavour). On entry (initial, direct, creation-to-creation, back/forward): reset scroll top, carousel slide 01, show loading overlay, preload 3 photos + GLB where applicable. Carousel changes create no history entries; no position persistence.
2. **Carousel:** no autoplay, no loop. Dissolve + very subtle micro-parallax (reduced-motion: none). Counter + progress reflect slide/total; progress width as % of track. Keyboard ←/→ navigate only when focus is in the carousel/3D region (never hijack unrelated controls); `aria-live` announcement of slide N of T; descriptive alt text per photograph (copy still to supply — §II.10 item 4). Touch swipe on photo slides (mobile/tablet); on the 3D slide the viewer owns all gestures (§55).
3. **3D viewer (01, 05 only):** GLB in TresJS/WebGL; object anchored centre-stage; drag rotate, wheel/pinch zoom with min/max limits; zoom must not move page layout; reset on slide activation; instruction available to assistive tech, fading after first pointer interaction; keyboard rotate/zoom/reset revealed on keyboard focus (route handoff §5). Unsupported/uninitialised → omit slide 04 (counter `/ 03`). Transient failure after successful init → in-stage failure/retry.
4. **Creation navigation:** logo → `/`, BACK TO CREATIONS → `/creations`; Previous = previous flavour, Next = next flavour (desktop/tablet text links; mobile 166×68 outlined buttons). Boundaries never wrap: Previous unavailable at 01, Next unavailable at 06 (disabled/muted, value "(unavailable at 06)"). Shared footer immediately follows; no closing CTA.
5. **Focus/touch:** `:focus-visible` 2px cream ring (dark grounds) per the interactive-states board, logical tab order, Enter/Space activation. Mobile carousel targets use the spec'd 44px hit areas; desktop/tablet text controls get ≥24px padding in code.
6. **SEO/analytics (route handoff §10):** unique title/meta/canonical per creation, `og:` + Twitter large-card metadata from per-creation data with absolute URLs; events `creation_view`, `carousel_slide_change`, `3d_viewer_interaction`, `previous_creation_click`, `next_creation_click`, `back_to_collection_click`. No PII. Provider + OG hosting undecided until implementation planning.
7. **Unknown slug:** preserve URL, render the shared 404 component, HTTP 404 + `noindex` where hosting permits (route handoff §7). The 404 route itself is not yet designed.
8. No commerce components anywhere on this route.

## II.9 Owner-approved deviations from the route handoff (do not "correct" in code)

- **3D slide scope:** slide 04 only for **01 Raspberry Noir and 05 Citrus Ember** (handoff §9 also listed 03/04 — superseded, §22). All other flavours are photo-only with `/ 03` counters.
- **Halftone gradient dropped** (owner decision, §26) — smooth/stepped scrims and the controls backing only.
- **Mobile Previous/Next are outlined button containers** (owner §51); the handoff's "no button containers" applies to desktop/tablet text links, which remain text links.
- **Mobile sticky stage** (§52) adapts the handoff's fixed-height mobile section.
- **Panel opacity 55% uniform** across flavours/breakpoints (owner-tested, §26ff.), superseding any per-flavour option.
- Typography remains **Cormorant Garamond + Inter** (handoff's Bodoni Moda not adopted).

## II.10 Open items requiring owner decision

1. **Mobile carousel control opacity fixes (approve a small Penpot fix pass):** set PREV text opacity to 100% on 9 boards — `01` slides 02/03/04, `02` slides 01–03, `03` slides 01–03 (currently 45%, inherited from the 01 first-slide clone) — and dim NEXT *text* (currently bright; only its hit rectangle is dimmed) on `01` slide 04, `02` slide 03, `03` slide 03. Visuals change only in control brightness; 04/05/06 mobile boards already built correctly. **Recommended.** — **Resolved 2026-12-21 (owner-approved, decision log §69):** PREV undimmed on mobile slides 02+ for 01/02/03 (slide 01 stays dimmed per §68), NEXT text dimmed on 01 slide 04 / 02 slide 03 / 03 slide 03. Re-audit of all 21 mobile boards passes; exports verified. Owner subsequently confirmed the slide-01-dimmed rule template-wide (§§68/70): desktop/tablet slide 01 PREV dimmed for flavours 02–06, and a full 64-board re-audit passes.
2. **Mobile button label contrast:** terracotta `#C07A5B` label on espresso `#3B2417` = **4.26:1** (AA needs 4.5:1 for 10px text). Options: (a) set the mobile button *labels* to Supporting `#E8D9C8` (passes comfortably; values already cream) — recommended; (b) keep terracotta as decorative since the cream value beneath carries the meaning. — **Resolved 2026-12-21 (owner-approved, decision log §69):** option (a) applied — all enabled mobile button labels recoloured to Supporting `#E8D9C8` on all 21 mobile boards (unavailable buttons keep muted styling); label/value distinction carried by size and weight. Note the desktop 55%-panel over-photo contrast likewise depends on local photo luminance (passes at 8.72:1 over mid-tones; only a pure-white zone would fail) — implementation should spot-check the brightest text zones per slide.
3. **Final 3D assets:** GLB models (web) and transparent PNG renders (Penpot parity) for 01 + 05 slide 04 still to be supplied by owner; duck placeholders spec the placement meanwhile.
4. **Alt text / accessible names:** descriptive alt text for the 18 photographs and accessible names for 3D controls still to be supplied/approved as implementation data (not present in Penpot boards). — **Resolved for photographs 2026-12-21 (decision log §§71–72):** 18 descriptive alt texts drafted from the photos and owner-approved verbatim; stored per-photo in creation data at implementation. 3D accessible names follow the on-board instruction text at implementation.
5. **Analytics provider + OG image hosting** (route handoff §10) — decide at implementation planning.
6. **Cosmetic Penpot cleanup (optional, no visual impact):** 35 stale title layer names, tablet-01 board naming, mobile progress-fill measure (160px vs 144px track). Defer unless desired.

Items 1–2 are the only pre-implementation fixes; everything else can proceed with the stated defaults.

## II.11 Caveats

- Static boards cannot prove motion, loading timing, swipe arbitration or 3D behaviour — these are spec'd from the route handoff, state boards, and §§52–55, and must be verified in implementation.
- Over-photo contrast (desktop/tablet) is inherently photo-dependent; the 55% panel + controls backing were owner-tested at 55% across flavours, and mobile (solid ground) passes unconditionally.
- Token internals were not directly readable through the current plugin API; values are taken from the approved Stage 4 foundations and this route's boards, as in Part I.

## II.12 Final completion report (route)

Stages 1–5 for `/creations/:slug` are complete (copy §20; wireframes; Concept B selected; hi-fi desktop/tablet/mobile built flavour-by-flavour and owner-verified, incl. crop/height/spacing adjustments §§57–66). Stage 6 validation for this route is complete: copy is verbatim everywhere, photos undistorted, headers/footers/navigation consistent, mobile touch targets spec'd and present, and the template is implementation-ready subject to the two fix approvals in §II.10 (items 1–2) and owner-supplied 3D assets. Recommended next step: approve §II.10 items 1–2, then implement the route (Vue 3/SCSS + GLB viewer) following §II.8; design `/contact`, `/privacy` and the shared 404 route in their own staged cycles, then run the final site-wide Stage 6.

---

# Part III — `/contact` (Stage 6, 2026-12-22)

**Date:** 2026-12-22
**Status:** Validation complete. Read-only stage — **no Penpot design changes were made**. Implementation-ready subject to the fix items in §III.9 (items 1–2).
**Source of truth:** `cacao-atelier-handoff-contact-page.md` (approved route specification), decision log §§73–85, and the Penpot `Contact` page.
**Supersedes:** Part I §9 item 8 for the `/contact` route (now designed and validated). `/privacy` and the shared 404 route remain undesigned.

## III.1 What was inspected

- **Penpot page `Contact`:** 3 Stage 2 wireframe mains, 6 Stage 2 state boards (validation, sending, success, failure, uncertain, FAQ expanded), 3 hi-fi mains (desktop/tablet/mobile). Visual Exploration page: 3 concepts (C selected as amended).
- **Programmatic audit:** all approved copy strings verified present on all three hi-fi boards; photo aspect/distortion check at all breakpoints; mobile section order by position; desktop header/footer component instances; form-state wireframe texts; submit/checkbox dimensions.
- **Contrast:** WCAG ratios computed for 12 foreground/background pairs (§III.2).
- **Visual verification:** every board export-verified during Stages 2–5, including owner adjustments (§§80–81 photo area/full-bleed split, §83 tablet footer, §85 mobile spacing).

## III.2 Validation results

| Check | Result | Notes |
|---|---|---|
| Brand clarity | ✅ Pass | Shared header (A2 lockup + Creations/Contact nav) and shared footer (A5 seal, motto, nav) on all breakpoints — real components on desktop, faithfully recreated at tablet/mobile scale. Eyebrow/heading hierarchy consistent across breakpoints. |
| Hierarchy | ✅ Pass | Intro eyebrow → Cormorant heading (52 desktop / 44 tablet / 32 mobile) → supporting copy; form heading Card-scale; FAQ eyebrow/heading mirrored. |
| Section purpose | ✅ Pass | Introduction → main contact (photo + form) → FAQ → shared footer, no closing CTA, per handoff §3. |
| Visual rhythm / balance | ✅ Pass | Concept C as selected (§78): ivory intro, rose main section with ivory form card, ivory FAQ, cocoa footer. Owner-evolved 50/50 full-bleed split in the main section (§81). |
| Image direction | ✅ Pass | Owner-supplied `cacao-atelier-box-hands-portrait-2.jpeg` (720×780) matches the handoff §4.1 direction (hand placing bonbons into Cacao Atelier packaging). Aspects verified at all breakpoints (desktop rect 720×780 = 12:13 exact; tablet/mobile cover-cropped in clipping boards at source aspect 0.923 vs rect 0.924 — no distortion). Single supporting photo, no caption/gallery. |
| Copy verbatim | ✅ Pass | **All approved strings present on all three hi-fi boards** (intro, form labels/placeholder/counter, consent + reassurance, email alternative, submit label, FAQ eyebrow/heading/all 6 questions). Validation-state wireframe carries the approved 5 empty-field messages + invalid-format variant (§§75–76); success/failure/uncertain banner texts verbatim. |
| Portfolio-not-ecommerce | ✅ Pass | Enquiry form only — no phone/address/budget/attachments/accounts/payments (handoff §6.7 exclusions honoured in the design). |
| Responsiveness | ✅ Pass | Desktop two-column → tablet retained two-column (approved §75) → mobile form-first order verified by position audit (card 299 < photo 1087 < email 1509 < FAQ 1611). FAQ heading-left/accordion-right on desktop, stacked on tablet/mobile. |
| Contrast | ⚠️ One failure | Espresso on ivory 12.55:1, on rose 10.24:1; muted on ivory 5.84 / on rose 4.76; dark-terracotta on ivory 4.58 (eyebrows pass); cream on cocoa footer 10.71; error red on ivory 5.67; banner texts 8.61 / 5.97 — all AA pass **except** the email link: dark terracotta `#9E5A38` on rose `#E8D5D0` = **3.74:1** at 15px (needs 4.5:1). See §III.9 item 1. |
| Keyboard / focus states | ✅ Specified | Focus ring per interactive-states board (2px cream on dark / espresso on light as applicable); handoff §7/§14 behaviours (focus first invalid field, associated errors, logical tab order) are implementation requirements — form states are currently wireframe-only (§III.9 item 2). |
| Touch targets | ⚠️ Code note | Submit buttons 52–56px high ✓; FAQ rows 64px (desktop/tablet) / 76px mobile ✓; inputs 48–52px ✓. Consent checkbox is a 20×20 box — implementation must make the whole checkbox + label row the ≥44px target (label click toggles), with visible focus ring. |
| Form states build | ⚠️ Wireframe only | All six states exist as Stage 2 wireframes with approved copy, but **hi-fi state boards have not been built** (restyled to Concept C). Required before implementation sign-off (§III.9 item 2). |
| Implementation feasibility (Vue 3 / SCSS + HubSpot) | ✅ Pass with deferred tech | Layout/states are CSS-achievable; submission depends on deferred HubSpot configuration (handoff §10 "Stage 8" = post-design implementation planning in our workflow). No custom backend/database per spec. |

## III.3 Approved Penpot inventory

**Use for implementation:** the three hi-fi boards on the `Contact` page. Stage 2 wireframes + 6 state wireframes are the structural/behavioural spec for states until hi-fi states are built; `Visual Exploration — Contact` is reference (Concept C selected).

| Breakpoint | Board | Size |
|---|---|---|
| Desktop | `Contact — Desktop Hi-fi` | 1440×2028 |
| Tablet | `Contact — Tablet Hi-fi — 768×2007` | 768×2007 |
| Mobile | `Contact — Mobile Hi-fi — 375×2531` | 375×2531 |

Plus Stage 2 wireframes (`Contact — Desktop — 1440×2028`, `Contact — Tablet — 768×2072`, `Contact — Mobile — 375×2613`) and state wireframes (`Contact — State — Validation Errors / Sending / Successful Submission / Submission Failure / Uncertain Submission / FAQ Expanded`, desktop). Boards grouped with headings/notes per §41 convention.

## III.4 Foundations / form components (new for this route)

Within existing Stage 4 tokens (no new colours/typefaces): Deep Cocoa `#241509`, Espresso `#3B2417`, Ivory `#F5EEE2`, Rose `#E8D5D0`, Rose Image `#D8C0BC`, Cocoa `#4A2E1E` (tablet/mobile footer ground as recreated), Muted on Light `#6B584A`, Muted on Rose `#5E423A`, Supporting on Dark `#E8D9C8`, Terracotta `#C07A5B`, dark terracotta `#9E5A38` (eyebrows/links on light), error red `#B3261E` (validation/banners, wireframe spec).

- **Inputs:** white fill, 1px `#8A7461` stroke, square corners, height 52 (desktop) / 48 (tablet/mobile), full-width of the form column/card; label above (Inter 13/500). Focus/error treatments per states (error: red border + message below field, `aria-invalid`/`aria-describedby` in code).
- **Select:** same box with placeholder `Select an enquiry type` (no preselection — a required-field error if submitted untouched), chevron at right.
- **Message:** multiline box (144 desktop / 120 tablet / 110 mobile in boards), live `0 / 2,000` counter, limit announcement to assistive tech at/near max.
- **Checkbox:** 20px box + consent copy (Privacy Policy links to `/privacy`), reassurance line beneath; unchecked by default.
- **Submit:** outline espresso button (fill = card ivory, 1.5px espresso stroke, espresso 14px letterspaced label centred), heights 56/52/52, widths 280/220/200 as built (provisional per handoff — mobile full-width remains an implementation-stage option); `SENDING…` disabled/muted while submitting.
- **Accordion:** question rows 64px (desktop/tablet) / 76px (mobile), hairline dividers, +/− icons, multiple-open allowed, smooth expansion honouring reduced-motion.

## III.5 Responsive layouts

- **Desktop ≥1024:** shared header (88px) → ivory intro (96px margins) → **full-bleed 50/50 main split** (photo 720 wide from page edge, top of rose band to just above its email strip; ivory form card flush right half) → ivory FAQ (heading left, accordion right) → shared footer component.
- **Tablet 768–1023:** recreated tablet header (72px) → intro at 48px margins → same 50/50 split at 768 (photo 384 cover-cropped in clipping board, email strip at its foot; card with 336px fields) → FAQ stacked → recreated tablet footer (Cocoa ground, centred seal; owner-tuned spacing §83).
- **Mobile <768:** recreated mobile header (64px, hamburger) → intro → rose band containing **form card first**, then full-width photo (375×406, exact source aspect), then email alternative → ivory FAQ stacked → recreated mobile footer. Owner-tightened spacing (§85) is the current geometry.

## III.6 Image and asset requirements

- **Photograph:** `cacao-atelier-box-hands-portrait-2.jpeg` (720×780, 12:13) — supplied and placed at all breakpoints. Implementation: serve responsive sizes (at least 1440×1560 master recommended for retina), `object-fit: cover` into the desktop 720×780 area and tablet/mobile areas; reserve aspect-ratio box to prevent layout shift (handoff §4.3); restrained fallback if load fails; **no full-page loading overlay on this route**.
- **Alt text:** handoff-suggested "A chocolatier carefully placing handcrafted chocolate bonbons into Cacao Atelier packaging." accurately describes the supplied photo (gloved hand placing a bonbon into the box) — confirm/refine final wording at implementation (§III.9 item 3).
- **OG/social:** page title/meta supplied by handoff §16; dedicated Contact OG image outstanding (packaging photo is the likely source; crop/host at implementation).

## III.7 Interaction and implementation notes (Vue 3 / SCSS)

1. **Form behaviour (handoff §§6–9, 13–14):** validate on submit only (no errors on load); required-field asterisks + `* Required fields`, Subject clearly optional; email format check with the approved variant message; errors beside fields, focus to first invalid, per-field clearing on correction, field errors distinguished from submission errors; 2,000-character limit with live counter + AT announcement near limit; no local/session storage of drafts (refresh = empty form; navigation during submission never blocked; no scroll reset on submit).
2. **Submission (HubSpot Forms API, no custom backend/database, no confirmation email):** success only after confirmed receipt — replace fields with the approved success message, clear input, move focus to the message, announce it, no redirect and no "submit another" button. Definite failure banner (input preserved, retry via SEND ENQUIRY, email alternative visible). Uncertain/timeout banner distinct from failure (no auto-retry/resubmit, preserve input, direct to email to avoid duplicates). While sending: button `SENDING…` disabled, duplicates prevented, rest of page usable. Spam protection invisible-preferred as available. **All HubSpot configuration, identifiers, timeout/uncertainty mechanics and privacy/data-processing verification are deferred to implementation planning — do not represent as configured.**
3. **Privacy consent:** unchecked by default; links to `/privacy`; reassurance copy must be reverified against the actual Privacy Policy and data-processing arrangements before deployment.
4. **FAQ accordion:** all collapsed initially, multiple may open, +/− icon swap, subtle dividers, smooth restrained expansion, full keyboard/screen-reader operation, ≥44px targets, `prefers-reduced-motion` respected, no scroll jumps on toggle.
5. **Navigation/page behaviour:** shared header/footer unchanged; Contact reachable via header (desktop/tablet), mobile menu and footer, all → `/contact`; page renders immediately (no loading overlay), starts at top, normal back/forward.
6. **Analytics (handoff §17):** `contact_page_view`, `contact_form_start`, `contact_form_submit_success`, `contact_form_submit_error`, `contact_email_click` — never send names, email addresses, subject/message content or other PII. Provider deferred to implementation planning.
7. **SEO (handoff §16):** title `Contact | Cacao Atelier`, supplied meta description, canonical `/contact` (absolute with production domain once confirmed), OG/Twitter per site convention.

## III.8 Owner-approved deviations / evolutions beyond the handoff

- **Main-section geometry:** handoff §3.2 specified margins/two-columns without prescribing proportions; owner evolved desktop (and by adoption tablet) to a **full-bleed 50/50 split with no page margins/gap in the main section** (§81), photo extending down the column with the email strip retained at its foot (§80). Mobile follows the handoff order (form → photo → email) within a rose band (§84).
- **FAQ ground:** Concept C originally had rose FAQ; owner amended to **ivory FAQ** (§78).
- **Shared footer ground differs by breakpoint** as per the existing homepage system (Deep Cocoa desktop component; Cocoa recreated tablet/mobile) — inherited, not a Contact invention.

## III.9 Open items requiring owner decision

1. **Email-link contrast fix:** `#9E5A38` on rose `#E8D5D0` = 3.74:1 (15px link, all breakpoints). Recommended: set the email link to Espresso `#3B2417` underlined (10.24:1 on rose) in a small hi-fi fix pass. Eyebrows on ivory (4.58:1) are unaffected.
2. **Build hi-fi form-state boards** (validation / sending / success / failure / uncertain / FAQ-expanded, restyled to Concept C) — currently wireframe-only. Recommended next build step before implementation sign-off.
3. **Confirm final photo alt text** (handoff suggestion in §III.6) and the contact email address + production domain (placeholders in design).
4. **Checkbox hit area:** implementation must wrap checkbox + consent label in a ≥44px-high target (20px box alone is too small) with visible focus ring.
5. **Privacy verification:** consent reassurance copy vs actual Privacy Policy/data processing before deployment (`/privacy` route still to design).
6. **Implementation planning (handoff "Stage 8"):** HubSpot account/form/identifiers, timeout + uncertain-submission mechanics, spam protection, analytics provider, OG image/hosting, image responsive sizes/hosting.
7. **Site-wide carryovers (not Contact-specific):** footer small-print "(wording proposed)" in the desktop shared component — resolved site-wide whenever the owner finalises small-print wording.

Items 1–2 are the only pre-implementation design fixes; the rest proceed with the stated defaults.

## III.10 Caveats

- Static boards cannot prove HubSpot submission, network/timeout behaviour, screen-reader announcements, focus transitions, image-load failure, or reduced-motion handling — all specified above for implementation QA (handoff §20).
- The `→` and chevron glyphs render correctly in Penpot exports at full size but are tiny at board scale; implementation uses native select/icon assets regardless.
- Token internals were not directly readable through the current plugin API; values taken from approved foundations and board inspection, as in Parts I–II.

## III.11 Final completion report (route)

Stages 1–5 for `/contact` are complete: approved specification and copy received (§73), wireframes + state wireframes built (§74) with owner-approved microcopy (§§75–76), Concept C selected with ivory FAQ (§78), desktop/tablet/mobile hi-fi built with real/recreated shared artwork and the owner-supplied photograph (§§79–85). Stage 6 validation for this route is complete: copy is verbatim everywhere, photos undistorted at all breakpoints, mobile order and tablet two-column confirmed, contrast passes except the email link on rose. The route is implementation-ready subject to §III.9 items 1–2 (email-link contrast fix and hi-fi state boards). Recommended next steps: approve the §III.9 fixes and build the hi-fi states, then implement (Vue 3/SCSS + HubSpot) following §III.7; design `/privacy` and the shared 404 route in their own staged cycles, then run the final site-wide Stage 6.

---

# Part IV — `/privacy` route

**Date:** 2026-12-26
**Status:** Validation complete. Read-only stage — **no Penpot design changes were made**. Implementation-ready subject to the confirmation items in §IV.9 (no design defects blocking).
**Source of truth:** `cacao-atelier-privacy-route-design-handoff.md` (approved route specification), decision log §§93–108, and the Penpot `Privacy` / `Visual Exploration — Privacy` pages.
**Supersedes:** Part III §III.11 / Part I §9 item 8 for the `/privacy` route (now designed and validated). The shared 404 route remains undesigned; final site-wide Stage 6 follows it.

## IV.1 What was inspected

- **Penpot page `Privacy`:** 3 Stage 2 wireframe mains + 5 wireframe state boards (desktop active; tablet/mobile active + dropdown-open), 3 hi-fi mains + 4 hi-fi state boards (tablet/mobile active + dropdown-open; desktop active is the main board's §01 state). **Visual Exploration page:** Concepts A/B (unselected references), C (Selected) as amended.
- **Programmatic audit:** hi-fi vs wireframe document copy compared shape-name-by-shape-name — **IDENTICAL on all three breakpoints (134 doc/intro shapes each, zero diffs/missing/extras)**; geometry verified by position (desktop sidebar/doc, tablet/mobile control + first heading); §107 marker absence verified on tablet/mobile hi-fi active boards (0 marker shapes each); date 16px on all boards (§96, inherited by hi-fi clones).
- **Contrast:** WCAG ratios computed for 10 foreground/background pairs (§IV.2).
- **Visual verification:** every board export-verified during Stages 2–5, including owner adjustments (desktop rebalance §95, date size §96, tablet states §97/§106, eyebrow static §98, footer-label repair §104).

## IV.2 Validation results

| Check | Result | Notes |
|---|---|---|
| Brand clarity | ✅ Pass | Shared header/footer unchanged on all breakpoints — real `Shared — Header/Footer (Proposed)` component instances on desktop (`component()` read-back verified), faithfully recreated tablet/mobile artwork matching Contact's approved breakpoint artwork (A2 lockup, hamburger, A5 seal footer). Eyebrow is a static label, not a link (§98). |
| Hierarchy | ✅ Pass | Deep Cocoa intro: eyebrow (Rose on cocoa) → Cormorant H1 (72 desktop / 52 tablet / 32 mobile) → supporting (20/18/18) → date 16px. Document: Cormorant section headings (40/32/28, numbered 01–15) → uppercase Inter 15/600 subheads (2.1–2.3, 7.1–7.3) → Inter body. |
| Section purpose | ✅ Pass | Document-first legal-information page: intro → contents + §§01–15 → §15 muted disclaimer → Back to top → shared footer. No closing CTA, no form, no promotional hero (§§3/6/7 of handoff). |
| Visual rhythm / balance | ✅ Pass | Concept C (Selected) as amended (§§100–101): airy C rhythm carrying B's uppercase subheads + cocoa dividers and A's terracotta active bar (desktop). |
| Copy verbatim | ✅ Pass | **All §9 copy identical by shape name on every board** (audit above): 15 numbered sections, 6 subsections, 7 enumerated lists with bold lead-ins, GitHub/NPC links, `privacy@cacaoatelier.com` ×2 contexts, date `26 December 2026` (§94). Hypothetical-vs-actual distinctions (§8.1) preserved verbatim — nothing paraphrased or added. |
| Portfolio-not-ecommerce | ✅ Pass | Text-only route; §13 exclusions honoured (no cookie banner, analytics, form, CRM, backend, new header/footer, invented legal claims). |
| Responsiveness | ✅ Pass | Desktop 1248 content (sidebar 352 + gap 96 + document 800) → tablet single column (672, sticky control) → mobile single column (327, sticky control, truncated active label). Geometry verified by position on all hi-fi mains. |
| Contrast | ✅ Pass (1 note) | Espresso on Ivory **12.55:1**, Deep Cocoa on Ivory **15.35:1**, Muted on Ivory **5.84:1**, Supporting on Deep Cocoa **12.81:1**, Rose eyebrow on Deep Cocoa (same pair) **12.81:1**, Cream on Cocoa (tablet/mobile footer) **10.71:1**, Supporting on Cocoa **8.93:1**, small print `#D8C9BC` on Cocoa **7.64:1** — all AA pass for text. Terracotta active-marker graphic on Ivory = **2.95:1**: the marker is supplementary (active item also changes to semibold Deep Cocoa vs regular Muted — never colour alone, handoff §10), so this is a note, not a failure; darkening to `#9E5A38` (≈4.58:1) is available if owner prefers strict non-text contrast. |
| Keyboard / focus states | ✅ Specified | Landmarks/ARIA, focus rings (foundations interactive states), Escape/outside-tap close, focus-to-heading on select, reduced-motion — §IV.7. Static boards cannot prove behaviour (see §IV.10). |
| Touch targets | ⚠️ Code note | Control bars 48px high ✓; dropdown rows 44px ✓. Desktop contents links are 16px text (~22px line) — implementation must give them ≥24px hit height via padding (§IV.9 item 5). |
| Active-section behaviour | ⚠️ Specified | Scroll-spy updates during scroll (not only on click, handoff §4): desktop terracotta bar + semibold; tablet/mobile control label names the current section (full title tablet, ellipsis-truncated mobile, no marker per §107). Behaviour specified in §IV.7; static boards show states only. |

## IV.3 Approved Penpot inventory

**Use for implementation:** the hi-fi boards on the `Privacy` page. Wireframes/states are the structural reference; `Visual Exploration — Privacy` holds Concept C (Selected) + unselected A/B references.

| Breakpoint | Board | Size |
|---|---|---|
| Desktop | `Privacy — Desktop Hi-fi` | 1440×12031 |
| Tablet | `Privacy — Tablet Hi-fi` | 768×10377 |
| Mobile | `Privacy — Mobile Hi-fi` | 375×15269 |

Plus hi-fi states: `Privacy — Tablet Hi-fi — State Active Section 07`, `Privacy — Tablet Hi-fi — State Dropdown Open` (768×10377 each); `Privacy — Mobile Hi-fi — State Active Section 07`, `Privacy — Mobile Hi-fi — State Dropdown Open` (375×15269 each). Desktop active-section appearance is the desktop main's §01 state (bar + semibold at page top); the §07 mid-document appearance is shown on `Privacy — Desktop Wireframe — State Active Section 07`. Wireframes: `Privacy — Desktop/Tablet/Mobile Wireframe` + 5 wireframe states. Boards grouped with headings/notes per §41 convention.

## IV.4 Foundations / route components (new for this route)

Within existing Stage 4 tokens (no new colours/typefaces): Deep Cocoa `#241509` (intro ground, headings), Ivory `#F5EEE2` (document ground, tablet/mobile footer text), Espresso `#3B2417` (body, links, control label), Cocoa `#4A2E1E` (section dividers; tablet/mobile footer ground), Muted on Light `#6B584A` (§15, inactive nav), Supporting on Dark `#E8D9C8` (intro text on cocoa), Rose `#E8D5D0` (eyebrow on cocoa), Terracotta `#C07A5B` (desktop active bar/graphic accents), Ivory Field Stroke `#D9CDBB` (header hairline, control border, dropdown edge/dividers).

- **ContentsNav (desktop):** `On this page` label (Inter 14/600) + 15 numbered anchor links (Inter 16; inactive regular Muted, active semibold Deep Cocoa with 3×18px terracotta bar at the item's left — the only place the bar remains, §107). Sticky sidebar 352px.
- **ContentsControl (tablet/mobile):** 48px bar (Ivory fill, 1px Ivory-Stroke border, sharp corners), label `On this page` (Inter 14/600) + plus/minus glyph at right. Active state: label becomes `On this page · <current section>` (full title tablet; CSS ellipsis mobile with full title as accessible name). **No marker bar** on the control (§107).
- **ContentsDropdown:** opaque Ivory panel directly beneath the control (overlay — document does not shift), 1px Ivory-Stroke edge, **no shadow** (flat system, handoff §5); bounded height ~50–60dvh (boards: tablet 672×560, mobile 327×372 reference sizes); native `overflow-y: auto` independent scroll — the boards' track/thumb shapes are **annotations of the native scrollbar, not UI to custom-draw** (§97); rows ≥44px with hairline dividers; at page top the current item (§01) carries semibold Deep Cocoa + terracotta bar inside the list.
- **Document rhythm (selected):** section headings Cormorant Garamond 40/32/28 semibold with `01.` numbering; subheads Inter 15/600 `text-transform: uppercase` (stored copy sentence-case); body Inter 18, line-height 1.7 desktop / 1.6 tablet+mobile; paragraph gaps 20/16/16, section gaps 80/64/64 with 1px Cocoa dividers; lists preserved as authored (bullets `•`, numbered `1.`–`5.`, bold lead-ins semibold, wrapped lines flush — hanging indent is a hi-fi refinement not required by the boards); §15 heading/body in Muted, separated by divider, no card/box (§6.1); Back to top `↑` Espresso semibold underlined.
- **Inline links:** Espresso underlined in body copy (GitHub Privacy Statement, National Privacy Commission). `privacy@cacaoatelier.com` is bold body text in §§11/14 (§IV.9 item 4).

## IV.5 Responsive layouts

- **Desktop ≥1024:** real shared header (88px) → Deep Cocoa intro (96px padding, H1 72, supporting 20/820, date 16px) → Warm Ivory document at 96px margins, content 1248 = sidebar 352 + gap 96 + document 800 (first heading at board rel (544, 603)) → real shared footer component. Sidebar sticky (§IV.7).
- **Tablet 768–1023:** recreated tablet header (72px) → intro (64px padding, H1 52, supporting 18/672) → single column at 48px margins: sticky control (relY 443, 672×48) → document 672 (headings 32, body 18/1.6) → recreated tablet footer (Cocoa, 280px, seal/motto/nav/small-print at Contact-tuned offsets).
- **Mobile <768:** recreated mobile header (64px, hamburger) → intro (48px padding, H1 32, supporting 18/327) → single column at 24px margins: sticky control (relY 461, 327×48) → document 327 (headings 28, body 18/1.6) → recreated mobile footer (Cocoa, 300px).

## IV.6 Image and asset requirements

- **None.** Text-only route: no photographs, 3D, or icon assets (markers are typographic: `•`, `+`/`−`, `↑` — implementation may use equivalent text/CSS glyphs).
- **OG/social:** no asset or meta supplied with the handoff (§IV.9 item 1/7) — outstanding with SEO confirmation.

## IV.7 Interaction and implementation notes (Vue 3 / SCSS)

1. **Semantics:** header/nav/main/footer landmarks unchanged; contents navigation is a `<nav aria-label="On this page">` (desktop sidebar; tablet/mobile control + panel). Page H1 `Privacy Policy` in the intro; sections 01–15 as `<section>` with H2 headings and stable ids; subsections 2.1–2.3 / 7.1–7.3 as H3. Copy text exactly as §9 (uppercase subheads via CSS `text-transform`, stored text sentence-case).
2. **Sticky offsets:** desktop sidebar `top: 120px` (header 88 + 32). Tablet/mobile control `top: <header height>` (72 / 64px) so it sticks directly under the shared header. Section `scroll-margin-top`: desktop **120px**, tablet **136px** (72+48+16), mobile **128px** (64+48+16) — headings and keyboard focus must clear both the header and the sticky control.
3. **Scroll-spy:** observe sections (IntersectionObserver with header-aware root margin, or equivalent) and update the active item **during scroll** (handoff §4): desktop — `aria-current="true"` + terracotta bar + semibold; tablet/mobile — control label text updates to the current section (full title tablet; ellipsis truncation mobile, full title in the accessible name). No marker on tablet/mobile controls (§107).
4. **Dropdown (tablet/mobile):** the control is a `<button aria-expanded aria-controls>`; the panel is positioned directly beneath it and **overlays** the document (no layout shift, handoff §3.4), opaque background, `max-height: min(55dvh, 100dvh − header − control − gaps)` (within the approved ~50–60vh), `overflow-y: auto` scrolling independently of the document. Scrolling inside the list does not close it. Selecting an item closes the panel, scrolls to the section (respecting scroll-margin), and moves focus to the target heading (`tabindex="-1"`). Outside pointer interaction closes it; `Escape` closes it and returns focus to the control button. On resize to ≥1024px, close the panel and switch to the desktop sidebar presentation.
5. **Motion:** anchor navigation may smooth-scroll where supported; under `prefers-reduced-motion: reduce` use instant scrolling (no smooth behaviour). No loading overlay, no entrance animations; route opens at the top (handoff §7). Back to top returns to the intro under the same motion rules.
6. **Focus visibility:** visible focus rings per the foundations interactive-states spec (2px outline — Espresso on light grounds, Cream on dark — as applicable) on contents links, the control button, dropdown items, inline links and Back to top. Sticky elements must not obscure focused headings (§10).
7. **Links:** inline external links (GitHub Privacy Statement, National Privacy Commission) as authored in §9; tab behaviour to be confirmed at implementation QA (§IV.9 item 6). Email addresses in §§11/14 render as bold text (not `mailto:`) per §IV.9 item 4 recommendation.
8. **No analytics on this route** (policy §08: no analytics service currently implemented — do not add events). No form, HubSpot, cookies banner, or backend (§13).

## IV.8 Owner-approved deviations / evolutions beyond the handoff

- **Desktop proportions:** handoff §3.2 approximations (240 + 64 + 760–800) did not sum to the approved 1248 content width; owner resolved to keep 1248 and rebalance to sidebar **352** + gap **96** + document **800** with nav text 14 → 16px (§§94–95).
- **Tablet layout:** handoff §3.3 left open; owner confirmed **single column** (mobile pattern) after the wireframe (§95) — two-column arithmetic (368px text) rejected.
- **Active treatment:** handoff preference (terracotta marker) adopted for the desktop sidebar (§100); **removed from tablet/mobile controls** (§107) where the label text itself carries the current-section state.
- **Subheads:** selected Concept C rhythm amended with B's uppercase treatment (§100), resized 13 → **15px** (§101).
- **Date:** `[Date]` placeholder replaced with the actual design date **26 December 2026** (§94; update at publication if launch differs, §IV.9 item 2).
- **Shared footer ground** differs by breakpoint as per the site system (Deep Cocoa desktop component; Cocoa recreated tablet/mobile) — inherited, not a Privacy invention. Tablet/mobile header/footer artwork recreated from Contact's approved breakpoint artwork (established cross-page workaround).

## IV.9 Open items requiring owner decision

1. **SEO:** confirm page title/meta description/canonical & production domain (none supplied in the handoff; pattern proposal: title `Privacy Policy | Cacao Atelier` following Contact, meta = the intro supporting sentence, canonical `/privacy` absolute once the domain is confirmed — proposal only, not approved copy).
2. **Publication date:** set `Last updated` to the actual publication date if it differs from 26 December 2026 (§13 of the policy requires the date to be meaningful).
3. **Deployment alignment (carryover §III.9 item 5):** Contact consent/reassurance copy must be reverified against Privacy §03 purposes before deployment; and if the Contact form/analytics go live via HubSpot, Privacy §§04–08/15 statements (demonstrative form, no provider/analytics connected) must be updated to match — the policy text to align against now exists (§93), the deployment decision does not.
4. **`privacy@cacaoatelier.com` presentation:** recommended bold plain text (address is illustrative and non-operational, §14) rather than a `mailto:` link — confirm.
5. **Desktop contents-link hit area:** ensure ≥24px target height in code (16px text ≈22px line; add padding) (§IV.2).
6. **Implementation-QA decisions:** dropdown behaviour on outside *scroll* gestures (recommendation: outside pointer-down closes; scrolling the list itself never closes, §3.4) and external-link tab behaviour (§IV.7 items 4/7).
7. **Site-wide carryovers:** OG image/hosting for this route; final footer small-print wording (desktop component still carries "(wording proposed)", §III.9 item 7).

No item above is a design defect; items 1–4 and 6–7 are confirmations/proposals, item 5 is a code-level target-size note.

## IV.10 Caveats

- Static boards cannot prove scroll-spy accuracy, sticky positioning under the shared header, independent dropdown scrolling, focus movement, smooth-scroll/reduced-motion behaviour, ellipsis truncation, or breakpoint mode-switching — all specified in §IV.7 for implementation QA (handoff §10).
- The `↑`, `+`/`−` and `•` glyphs render in Penpot at full size; implementation may use text/CSS equivalents.
- Token internals were not directly readable through the current plugin API; values taken from approved foundations and board inspection, as in Parts I–III.
- Tablet/mobile header/footer artwork is recreated shapes (not component instances) at those breakpoints — visually identical to Contact's approved artwork, but not linked to the desktop components; any future shared-artwork change must be propagated manually at tablet/mobile scale.

## IV.11 Final completion report (route)

Stages 1–5 for `/privacy` are complete: approved specification and full policy copy received (§93), wireframes + state wireframes built (§94) with owner gate decisions (§95), Concept C selected with amendments (§§100–101), desktop hi-fi built with real shared components (§102), footer-label repair (§104), tablet hi-fi + states (§§105–107), mobile hi-fi + states (§108). Stage 6 validation for this route is complete: copy is verbatim-identical across all boards (programmatic diff, zero diffs), contrast passes AA for all text (marker-graphic note only), responsive/sticky/dropdown behaviour fully specified, and evaluated against the handoff §12 checklist item-by-item during Stages 2–5. The route is implementation-ready subject to the §IV.9 confirmations. Recommended next steps: implement (Vue 3/SCSS) following §IV.7; design the shared 404 route in its own staged cycle; then run the final site-wide Stage 6 across all routes.

---

# Part V — Shared 404 route

**Date:** 2026-12-27
**Status:** Validation complete. Read-only stage — **no Penpot design changes were made**. Implementation-ready subject to the confirmation items in §V.9 (no design defects blocking).
**Source of truth:** `cacao-atelier-404-route-design-handoff.md` (approved route specification), decision log §§110–114, and the Penpot `404` page.
**Supersedes:** Part IV §IV.11's "design the shared 404 route" next step, and the unknown-slug recovery-link wording in the creations-detail handoff / Part II (owner decision §111: shared 404 with single `BACK TO HOME →` to `/` — documentation correction at final site-wide Stage 6, §V.9 item 6). Final site-wide Stage 6 follows as Part VI.

## V.1 What was inspected

- **Penpot page `404`:** 3 wireframe mains + 3 wireframe link focus-visible states, 3 hi-fi mains + 3 hi-fi focus-visible states (all grouped with headings/notes). No Visual Exploration page for this route — Stage 3 was skipped by owner direction, the handoff having pre-approved the direction (§§111/114).
- **Programmatic audit:** hi-fi vs wireframe copy compared by shape name — **IDENTICAL on all three breakpoints (4 copy shapes + numeral characters each, zero diffs)**; geometry verified by position (numerals, divider spans, paddings, copy positions); **0 Espresso-coloured shapes, 0 header placeholders, 0 hairlines and 0 footer shapes on every hi-fi board**; exactly 1 focus ring per focus board; page top-level overlaps NONE across 12 groups.
- **Contrast:** WCAG ratios computed for 5 foreground/Deep Cocoa pairs (§V.2).
- **Visual verification:** every board export-verified during Stages 2–5, including owner edits (desktop diagonal composition + divider §112, tablet centering §113, mobile symmetric/centred rebuild §113) and the hi-fi header replacement (§114).

## V.2 Validation results

| Check | Result | Notes |
|---|---|---|
| Brand clarity | ✅ Pass | Route-only dark header variant carries the actual A2 lockup (pod paths, seed ellipses, divider, CACAO/ATELIER) and nav in Ivory on continuous Deep Cocoa — no hairline, no panel; mobile wordmark + Ivory hamburger. Light shared header component untouched. |
| Hierarchy | ✅ Pass | Artwork-first visually, copy-first semantically (§V.7): Rose eyebrow `A LITTLE DETOUR` → Cormorant visible heading (52/40/32) → Supporting description (18) → Ivory underlined recovery link. Numerals are the sole artwork. |
| Section purpose | ✅ Pass | Single-purpose recovery page: artwork → divider → message → one recovery action. No footer, no secondary link, no automatic redirect, no technical explanation (handoff §§2/4/5). |
| Visual rhythm / balance | ✅ Pass | Owner's diagonal ascending composition (§112) inside symmetric paddings (96/48/24), tablet vertically centred (§113), mobile centred (§113), full-content-width Terracotta divider, left-aligned copy in the standard container. |
| Copy verbatim | ✅ Pass | **All approved copy identical on every board** (audit above): eyebrow `A LITTLE DETOUR`, heading `A missing piece in the collection.`, description `This page seems to be elsewhere. Let's take you back to something worth discovering.`, recovery `BACK TO HOME →`. Nothing added; no secondary action. |
| Portfolio-not-ecommerce | ✅ Pass | Text-only route; no images, footer, commerce cues, loading overlay or external assets (handoff §11). |
| Responsiveness | ✅ Pass | Desktop board 1440×900 fits one normal viewport (link bottom +82px spare; short viewports scroll per spec) → tablet 768×816 (scroll permitted) → mobile 375×763 (scroll expected). Geometry verified by position on all hi-fi mains. |
| Contrast | ✅ Pass | Ivory on Deep Cocoa **15.35:1**, Supporting on Deep Cocoa **12.81:1**, Rose eyebrow **12.53:1** — all AA for text. Terracotta hover/graphic on Deep Cocoa **5.21:1** (AA). Logo divider tan `#9A7A5E` graphic = **4.48:1** (part of the logo artwork; never carries information alone). Focus ring is Cream/Ivory (15.35:1 pair). |
| Keyboard / focus states | ✅ Specified | Cream 2px focus ring at 2px offset on Deep Cocoa (foundations dark-ground spec), shown on all focus boards; no forced focus on load; skip link retained (§V.7). Static boards cannot prove behaviour (§V.10). |
| Touch targets | ⚠️ Code note | Boards show the link at glyph size (20px line); implementation must pad it to ≥44px hit height (all breakpoints recommended) and keep the shared hamburger's ≥44px invisible target (foundations §5) (§V.9 item 5). |
| Motion / accessibility | ⚠️ Specified (provisional) | Staggered numeral entrance once per route entry, copy static/immediately visible, no layout shift; reduced-motion renders the mains as drawn with no substitute movement. Animation is **provisional pending visual QA** (static fallback allowed, handoff §6) — §V.9 item 1. |

## V.3 Approved Penpot inventory

**Use for implementation:** the hi-fi boards on the `404` page. Wireframes/focus states are the structural reference.

| Breakpoint | Board | Size |
|---|---|---|
| Desktop | `404 — Desktop Hi-fi` | 1440×900 |
| Tablet | `404 — Tablet Hi-fi` | 768×816 |
| Mobile | `404 — Mobile Hi-fi` | 375×763 |

Plus hi-fi states: `404 — Desktop/Tablet/Mobile Hi-fi — State Link Focus-visible` (same sizes, cream ring on the recovery link). Wireframes: `404 — Desktop/Tablet/Mobile Wireframe` + 3 wireframe focus-visible states. Boards grouped with headings/notes per §41 convention.

## V.4 Foundations / route treatments (new for this route)

Within existing Stage 4 tokens (no new colours/typefaces): Deep Cocoa `#241509` (page ground throughout), Ivory `#F5EEE2` (numerals, header light treatment, heading, recovery link, focus ring), Rose `#E8D5D0` (eyebrow), Supporting on Dark `#E8D9C8` (description), Terracotta `#C07A5B` (artwork divider; link hover), logo divider tan `#9A7A5E` (retained from the A2 artwork).

- **HeaderDarkVariant (route-only):** actual A2 artwork (pod paths/strokes, seed ellipses, divider, CACAO/ATELIER texts, nav texts; mobile: wordmark texts + hamburger paths) recoloured Espresso/Cocoa → Ivory, header hairline omitted, ground continuous Deep Cocoa, in normal flow (not sticky). In Penpot these are recreated shapes on the 404 boards (no new component; light shared component untouched) — in code, implement as the shared header's dark theme used only on this route (§V.7 item 2).
- **ArtworkRegion:** full-width clipping region (nested board in Penpot; `overflow: hidden` in code) — desktop y88 h404, tablet y72 h430, mobile y64 h330 at reference widths. Numerals may extend beyond the region's top/bottom box edges (glyphs clipped by the region); no horizontal page scrolling.
- **Numerals:** three separate Cormorant Garamond 400, line-height 1, solid Ivory text elements (sizes/positions §V.5) — decorative (`aria-hidden`), no gradients/texture/outlines/shadows/opacity.
- **RecoveryDivider:** 3px Terracotta rule spanning the full content width between the symmetric paddings, 4px below the region (desktop relY 496, tablet 506, mobile 398), 44px above the eyebrow.
- **RecoveryLink (dark adaptation):** Inter 600 14px uppercase, Warm Ivory, underlined text-link (not a button); hover Terracotta text/underline (§V.7 item 6); focus-visible Cream ring.

## V.5 Responsive layouts

Board-relative geometry at reference widths (implementation anchor: the standard content container — 1248 @1440 / 672 @768 / 327 @375, centred — with the artwork region full-bleed behind it):

- **Desktop ≥1024 (board 1440×900):** dark header 88 (lockup x96, nav right edge 1344) → region 88–492 → divider y496 (96…1344) → copy x96 w520: eyebrow 540, heading 578 (52px, 2 lines), description 716, link 798. Numerals (font, relX, relY): 360px (833,78), 405px (978,−29), 365px (1158,28) — final `4` tip on the 1344 right-padding edge. Fits one 900px viewport; shorter viewports scroll (never clip/shrink copy).
- **Tablet 768–1023 (board 768×816):** dark header 72 → region 72–502 → divider y506 (48…720) → copy x48 w560: eyebrow 550, heading 588 (40px, 1 line), description 650, link 732. Numerals: 305px (280,104), 345px (400,15), 310px (550,63) — group vertically centred in the header…divider space (§113), same diagonal overlaps.
- **Mobile <768 (board 375×763):** dark header 64 (wordmark x20, hamburger x322) → region 64–394 → divider y398 (24…351) → copy x24 w327: eyebrow 445, heading 483 (32px, 2 lines), description 576, link 687. Numerals: 247px (24,95), 279px (121,27), 247px (240,63) — span set to the symmetric 24…351 paddings, group centred (§113).

## V.6 Image and asset requirements

- **None.** No photographs, illustrations, 3D or icon assets — the numerals are text. No loading overlay, spinner or external asset dependency (handoff §11).
- **OG/social:** no dedicated OG image (explicit, handoff §9); default site social metadata retained only where appropriate — confirm emitted defaults at implementation QA (§V.9 item 3).

## V.7 Interaction and implementation notes (Vue 3 / SCSS)

1. **Semantics & reading order:** `<main>` landmark containing, in DOM order: visually hidden H1 `404 — Page Not Found`, eyebrow, visible message heading, description, recovery link (handoff §8 order). Heading-level recommendation: hidden heading = `<h1>`, visible message heading = `<h2>` (single H1, §V.9 item 2). The artwork wrapper is `aria-hidden="true"` with no focusable content, arranged visually above the copy by layout (grid placement) so visual order ≠ DOM order as required. Retain the shared skip link (Part I) targeting `<main tabindex="-1">`. Eyebrow is a `<p>`, not a heading/link.
2. **Header (dark variant, this route only):** shared header in its dark theme — Ivory A2 logo/nav (divider tan retained), transparent/continuous Deep Cocoa (no hairline/panel), `position: static` on this route (normal flow, not sticky), shared responsive navigation and mobile menu behaviour reused unchanged (mobile board shows the closed hamburger state only). Do not alter the light shared header used by other routes.
3. **Artwork region & numerals:** region `overflow: hidden` (plus `overflow-x: clip` guard) so cropping never creates horizontal scrolling. Numerals are three absolutely-positioned spans (Cormorant Garamond 400, line-height 1, solid Ivory) inside a container-width wrapper (§V.5 sizes/positions at reference widths; final `4` right tip on the wrapper's right edge at 1440/768/375). Penpot text-box tops are not CSS line-box tops — tune vertical offsets against rendered glyphs at visual QA, preserving the boards' overlaps, stagger and centring.
4. **Divider & copy rhythm:** 3px Terracotta divider at full container width, 4px below the region, eyebrow 44px below it; heading starts 38px below the eyebrow top, description 16–18px below the heading, link 24px below the description (board values §V.5). Copy column: 520 (desktop) / 560 (tablet) / full 327 (mobile), left-aligned at all breakpoints; exact approved copy (§V.2).
5. **Recovery link:** the only action — `href="/"` (RouterLink where the router is active; plain navigation acceptable from the statically served `404.html`). In-app activation resets scroll to top via scroll behaviour; normal browser navigation otherwise. Wrap the `→` in an `aria-hidden` span so the accessible name is simply "BACK TO HOME" (visual text unchanged). Give the link a ≥44px hit height via padding (glyphs unchanged) at all breakpoints.
6. **Hover/focus/pressed:** default Ivory underlined; **hover** Terracotta `#C07A5B` text + underline (5.21:1 on Deep Cocoa — the dark adaptation of the text-link hover; the light-ground dark-terracotta `#9E5A38` must not be used here); **focus-visible** 2px Cream (`#F5EEE2`) ring at 2px offset per the foundations dark-ground spec (boards show it; never applied on load — no forced focus); pressed has no distinct treatment (retain hover, per the text-link specimen).
7. **Motion:** on mount (direct visit, in-app unknown route, Back/Forward re-entry, mobile too) the three numerals animate once — upward fade-in only (transform/opacity; starting values for visual QA: translateY 24px → 0, opacity 0 → 1, ~600ms ease-out, ~90ms stagger), no loop, no layout shift (absolute positioning). Supporting copy is static and visible immediately — never delayed. Under `prefers-reduced-motion: reduce`: no animation and no substitute movement; final composition renders immediately (as the boards draw it).
8. **Routing & hosting (single shared view):** one NotFound component/view used by both contexts — (a) the build-emitted root `404.html` served by GitHub Pages with actual **HTTP 404** for direct/refresh unknown URLs, original URL preserved in the address bar; (b) the Vue Router catch-all (`/:pathMatch(.*)*`) rendering the same view in-app with no redirect or rewrite, valid routes unaffected. The static/client-side sharing mechanism is deferred to implementation (handoff §12); test at minimum: direct unknown URL, refresh on unknown URL, in-app navigation to unknown route, Back/Forward into/out of 404, recovery to `/`, URL preservation before recovery, HTTP 404 status, valid routes unaffected (handoff §10).
9. **Metadata:** document title `Page Not Found — Cacao Atelier` and `<meta name="robots" content="noindex">` via Unhead on this route; no dedicated OG image; no canonical (not a content page). No analytics events are specified for this route — do not add any.
10. **Page shell:** shared footer is **not rendered** on this route (no custom footer substitute); Deep Cocoa background applies to the whole page/root (including overscroll) so no ivory flash appears; no loading overlay. Unknown slugs (e.g. `/creations/iaoudawd`) render this same view in place (§111).

## V.8 Owner-approved deviations / evolutions beyond the handoff

- **Symmetric paddings & inside-margin composition:** owner edits (§§112–113) replaced the handoff's edge-cropped numerals with a diagonal composition held inside equal left/right paddings (96/48/24) at every breakpoint; tablet and mobile vertical centring are owner-tuned/measured (§113).
- **Terracotta divider:** added by the owner (§112) between artwork and copy — not in the handoff — spanning the full content width at 3px.
- **Dark header variant:** the handoff assumed an existing supported dark variant (§4); none existed in Penpot, so a route-only variant was built at approved geometry (§114, owner decision §111). Footer absence (handoff §4) supersedes the generic shared-footer carryover of Parts I–IV — recorded here for the final site-wide Stage 6.
- **Copy column:** medium option adopted from the handoff's deferred range (520 desktop / 560 tablet / full-width mobile, §111).
- **Stage 3 skipped** by owner direction (§§111/114); hover Terracotta dark adaptation proposed at hi-fi (§114, §V.7 item 6).

## V.9 Open items requiring owner decision

1. **Entrance animation:** keep the staggered numeral fade (values §V.7 item 7 are starting proposals) or ship the static composition — visual-QA decision at implementation, per the handoff §6 provisional fallback.
2. **Heading levels:** confirm hidden H1 `404 — Page Not Found` + visible message as H2 (recommendation §V.7 item 1; the handoff lists both headings without levels).
3. **Default social metadata:** confirm what the site's default Unhead metadata emits on this route (no dedicated OG image either way; title/noindex are fixed by the handoff).
4. **Hosting verification:** confirm the build emits a root `404.html` booting the shared view with a true HTTP 404 on GitHub Pages, per the §V.7 item 8 test matrix (implementation QA; mechanism deferred by the handoff).
5. **Link hit area:** confirm ≥44px padding on the recovery link in code at all breakpoints (boards show glyph-size text; the ring shapes are annotations, §V.2).
6. **Slug documentation correction:** update the creations-detail handoff and Part II unknown-slug wording ("/creations link" → shared 404, `BACK TO HOME →` to `/`) at final site-wide Stage 6 — owner decision already made (§111); documentation only.
7. **Site-wide carryovers** (unchanged by this route): production domain/SEO for content routes, final footer small-print wording, slug 3D renders. No 404-specific asset is outstanding.

No item above is a design defect; items 1–5 are confirmations/QA decisions, item 6 is documentation, item 7 is carryover.

## V.10 Caveats

- Static boards cannot prove the entrance animation, reduced-motion behaviour, DOM/visual order split, non-sticky header behaviour, mobile-menu open state, focus visibility in motion, scroll-to-top on recovery, one-viewport fit on unusual desktop viewport heights (scroll fallback specified), or the GitHub Pages HTTP 404 / router catch-all sharing — all specified in §V.7 for implementation QA (handoff §§10/14).
- The `→` glyph renders in Penpot at full size; implementation may use a text/CSS equivalent (wrapped `aria-hidden` per §V.7 item 5).
- Token internals were not directly readable through the current plugin API; values taken from approved foundations and board inspection, as in Parts I–IV.
- Dark-header artwork (and tablet/mobile artwork generally) is recreated shapes, not component instances — visually identical to the approved sources, but any future shared-header artwork change must be propagated manually to this route's variant.

## V.11 Final completion report (route)

Stages 1–5 for the shared 404 route are complete: approved specification and copy received (§110), owner gate decisions + wireframes built (§111), owner desktop composition adopted and tablet mirrored (§112), tablet centering verified and mobile rebuilt (§113), hi-fi built at all breakpoints with the route-only dark header variant (§114). Stage 6 validation for this route is complete: copy is verbatim-identical across all boards (programmatic diff, zero diffs), contrast passes AA for all text (hover proposal included), and the handoff §14 checklist was evaluated item-by-item during Stages 2–5 and this audit. The route is implementation-ready subject to the §V.9 confirmations. Recommended next steps: implement (Vue 3/SCSS) following §V.7 (shared static/client-side 404 view, actual HTTP 404, `noindex`); then run the final site-wide Stage 6 (Part VI) across all routes, correcting the superseded slug-link and shared-footer-inventory items noted above.

---

# Part VI — Final site-wide Stage 6 (all routes)

**Date:** 2026-12-27
**Status:** Final site-wide validation complete. Read-only stage — **no Penpot design changes were made**. The full site is implementation-ready subject to the consolidated confirmation/asset items in §VI.9 (no design defects blocking).
**Evidence base:** Parts I–V of this handoff (route-level Stage 6 validations), `cacao-atelier-decision-log.md` §§1–115, all route handoffs, and the Penpot file `Cacao Atelier - Design` (14 pages). This Part consolidates and reconciles the route Parts; per-route detail in Parts I–V governs where this Part summarises, except for the supersessions listed in §VI.8.
**Supersedes:** stale open-item text in Parts I–III as reconciled in §VI.8 (remaining-routes item, slug fix approvals, Contact hi-fi fixes, slug unknown-link wording, shared-footer-everywhere assumption).

## VI.1 What was inspected

- **All Penpot pages (14):** Home (56 boards), Logo Exploration (31), Wireframe Kit (6), Visual Exploration — Home (37), Design Foundations (11), Creations (7), Visual Exploration — Creations (4), Creation Detail (137), Visual Exploration — Creation Detail (7), Contact (59), Visual Exploration — Contact (4), Privacy (22), Visual Exploration — Privacy (4), 404 (25) — 410 boards file-wide including nested/specimen boards; the implementation inventory is the hi-fi sets listed in Parts I–V §3.
- **Library (read back):** 8 components (`Shared — Header (Proposed)`, `Shared — Footer (Proposed)`, `Logo — A2 Horizontal Lockup`, 5 Wireframe Kit components), 14 colours, 10 typographies. Component-instance boards file-wide: **Header ×10, Footer ×9**.
- **Route evidence:** Parts I (homepage + foundations), II (`/creations/:slug`), III (`/contact`), IV (`/privacy`), V (shared 404), each with its own verbatim-copy programmatic audit (zero diffs), contrast computations and export verification.
- **Targeted site-wide audits this stage (read-only):** commerce-text search file-wide — **0 hits** (no cart/checkout/price strings anywhere); slug carousel rule re-audit — **73 boards evaluated, rule holds on all** (slide 01 PREV dimmed at opacity 0.45, later PREV enabled; last-slide NEXT dimmed, non-last NEXT enabled); Contact email-link fills by board — **every hi-fi board (mains + all states, all breakpoints) carries the fixed Espresso `#3B2417`** (the superseded `#9E5A38` survives only on wireframe reference boards, §87); shadow/radius inventory by board (below, §VI.4).

## VI.2 Validation results (site-wide)

| Check | Result | Notes |
|---|---|---|
| Brand clarity | ✅ Pass | One system across all routes: editorial luxury, Cormorant Garamond + Inter, warm palette, Column A/Classic Seal logo (A2 header lockup, A5 seal footer/closing CTA). Sole variant: the 404 route's dark header (Part V) — light shared header untouched. |
| Hierarchy | ✅ Pass | Consistent type scale (Part I §6) with route-specific heading scales where the route handoff requires (Privacy 40/32/28, 404 visible heading 52/40/32, slug panel typography Part II). |
| Section purpose | ✅ Pass | Each route does one job (showcase / six-flavour template / demonstrative enquiry / legal information / error recovery); no route invents functionality beyond its handoff. |
| Visual rhythm / balance | ✅ Pass | Homepage alternates image-led and typography-led sections (Part I); route rhythms are distinct (Deep Cocoa Drama slug, Rose Atelier gallery/contact, Rose Atelier Document privacy, oversized-numeral 404) within the one token system. |
| Copy verbatim | ✅ Pass | Per-route programmatic audits in Parts I–V (zero diffs on every route). Owner-approved microcopy/alt texts are recorded in the decision log and route Parts. |
| Portfolio-not-ecommerce | ✅ Pass | **0 commerce text hits file-wide** (site-wide search this stage); no cart, checkout, payment, account, order, inventory, prices or ratings anywhere (Parts I–V §X.2 each). |
| Responsiveness | ✅ Pass | Uniform breakpoints/canvases (≥1024 @1440, 768–1023 @768, <768 @375) and margins (96/48/24, content 1248) site-wide, with genuine per-route adaptations (not scaledown) validated in Parts I–V. |
| Contrast | ✅ Pass (notes carried) | All text AA after the recorded fixes: homepage Closing CTA dark terracotta 4.58:1 (Part I §9.2, resolved), Contact email Espresso on Rose in hi-fi (verified this stage), Privacy text pairs 5.84–15.35:1 with the terracotta marker graphic (2.95:1) supplementary to weight+colour (Part IV), 404 pairs 5.21–15.35:1 (Part V). Terracotta is never a focus ring (foundations spec, Part I §8.3). |
| Keyboard / focus states | ✅ Specified | `Foundations — Interactive States` governs site-wide (2px ring/2px offset — Espresso on light, Cream on dark; hover/pressed per surface incl. the 404 dark adaptation); skip link specified in Part I §8.3; per-route focus behaviour in Parts II–V. |
| Touch targets | ⚠️ Code notes consolidated | Specs exist per route; code must deliver: hamburger/footer invisible ≥44px (Part I §8.4), Contact checkbox label-row ≥44px (Part III §III.9.4), Privacy desktop contents links ≥24px hit height (Part IV §IV.9.5), 404 link ≥44px padding (Part V §V.9.5), slug mobile 44px targets (Part II). |
| Motion & interaction | ✅ Specified | Slug carousel/viewer arbitration, Contact validation/FAQ, Privacy scroll-spy/dropdown, 404 entrance — each specified in its route Part; `prefers-reduced-motion` honoured in every spec. Static boards cannot prove behaviour (per-route caveats). |
| Routing / SEO / metadata | ✅ Specified (deployment items open) | Route map + titles per Parts I–V; 404 is the only `noindex` route, with actual HTTP 404 + catch-all (Part V §V.7). Domains, canonicals, OG hosting and analytics provider remain implementation-planning decisions (§VI.9). |

## VI.3 Approved Penpot inventory (site-wide)

Implementation uses the hi-fi sets governed by each route Part (§X.3 of Parts I–V):

| Route | Penpot page(s) | Governing Part |
|---|---|---|
| Foundations + shared header/footer + buttons/links/states | Design Foundations (+ Logo Exploration for the seal) | I §§4–5 |
| Homepage `/` | Home (Hi-fi v1 sections, all breakpoints) | I |
| Gallery `/creations` | Creations, Visual Exploration — Creations | I (completed pre-Part II) |
| Detail `/creations/:slug` | Creation Detail, Visual Exploration — Creation Detail | II |
| Contact `/contact` | Contact, Visual Exploration — Contact | III (+ §§87–91 fixes) |
| Privacy `/privacy` | Privacy, Visual Exploration — Privacy | IV |
| Shared 404 | 404 | V |

## VI.4 Foundations & shared components (site-wide)

- **Tokens:** 14 library colours and 10 typographies (Part I §4 maps them for SCSS); 8pt spacing scale; standard content width 1248 at 96px desktop margins; sharp corners and flat surfaces as the default discipline.
- **Shadow/radius audit (this stage):** shadow-bearing shapes exist only on legacy wireframe-kit/Home wireframe CTA shapes — **none on any hi-fi board**. Non-zero radii on hi-fi boards are limited to approved route designs: slug mobile creation-nav outlined buttons (2px, §51/Part II §II.9) and the media-failure retry button (4px, state boards); remaining radius hits are Foundations radius *specimens* and Wireframe Kit shapes, which are references, not usage.
- **Shared header/footer:** desktop boards use the real `Shared — Header/Footer (Proposed)` component instances (10/9 boards file-wide incl. variants); tablet/mobile artwork is faithfully recreated leaf-by-leaf at every route (established cross-page workaround) — visually identical but not component-linked, so future shared-artwork changes must be propagated manually at those breakpoints (caveats in Parts III–V). The 404 dark header is a route-only recreated variant of the same artwork (Part V §V.4); the 404 route renders **no footer**.
- **Interactive states:** `Foundations — Interactive States (Proposed)` is the site-wide hover/focus/pressed authority (Part I §9.3), with dark-ground adaptations recorded per route (404 hover Terracotta, Part V).

## VI.5 Responsive system (site-wide)

Breakpoints ≥1024 / 768–1023 / <768 with 1440/768/375 reference canvases and 96/48/24 margins throughout (Part I §6). Header: inline nav (desktop/tablet) → wordmark + hamburger (mobile); the mobile menu's open-state *behaviour* remains the one unspecified shared-header item (Part I §9.4 → §VI.9). Footer: desktop component → recreated tablet/mobile forms, absent only on 404. Per-route responsive behaviour (stacking, crops, sticky elements, carousel/viewer, dropdowns) is governed by Parts I–V §X.5.

## VI.6 Image and asset requirements (outstanding supply)

- **Slug 3D (owner decision, this stage):** GLB models (web viewer) and transparent PNG renders (Penpot parity/QA) for **01 Raspberry Noir and 05 Citrus Ember slide 04** will be **added in implementation**; rubber-duck placeholders and their contained placements stand in Penpot meanwhile. No validation is blocked.
- **Photography:** all slots filled in Penpot (homepage, gallery, slug, Contact portrait). Slug photo alt texts approved verbatim (§§71–72, stored as implementation data); Contact final photo alt wording still to confirm (§VI.9).
- **OG/social:** content-route OG images + hosting undecided (§VI.9); the 404 route explicitly has **no** dedicated OG image.
- **D1 pattern (homepage Closing CTA):** the recreated similar pattern as placed stands unless the owner supplies the exact SVG tile (Part I §§7/9.6).
- **404:** no image assets (numerals are text).

## VI.7 Consolidated implementation directives (Vue 3 / SCSS)

Route Parts govern detail; the following are the site-wide directives that bind them together:

1. **Shared shell:** one layout with the light shared header/footer; dark header theme + no footer **only** on the 404 route; skip link to `<main tabindex="-1">`; semantic landmarks; route scroll/reset behaviour per Parts II–V.
2. **Tokens & components:** map the 14 colours / 10 typographies to SCSS variables; BEM naming; buttons/links/focus per the foundations interactive-states spec (Part I §8.3, §VI.4), including per-surface hover adaptations.
3. **Routing & hosting:** routes `/`, `/creations`, `/creations/:slug` (unknown slug → shared 404 in place, URL preserved — **not** a `/creations` link), `/contact`, `/privacy`, plus the catch-all 404; build emits root `404.html` served with actual HTTP 404 (Part V §V.7.8); titles via Unhead per route, `noindex` only on 404.
4. **Route behaviours:** follow Part II §II.8 (no-loop carousel, GLB viewer + gesture arbitration, loading/failure states), Part III §III.7 (submit-only validation, success only on HubSpot confirmation, distinct uncertain state, no draft storage), Part IV §IV.7 (scroll-spy, sticky offsets, dropdown focus rules), Part V §V.7 (entrance/reduced-motion, metadata), Part I §8 (homepage destinations: CTAs → `/creations`, Contact/Privacy header/footer links).
5. **Deployment-alignment gate (critical):** before launch, if the Contact form goes live via HubSpot or analytics is connected, the Privacy Policy statements (§§04–08/15: demonstrative form, no provider/analytics connected, six-month retention hypothetical) must be updated to match reality, and Contact consent/reassurance copy reverified against Privacy §03 (Parts III–IV).
6. **QA:** run each route Part's caveat matrix in a real browser (motion, network/timeout, scroll-spy, viewer gestures, HTTP-404 matrix, over-photo contrast spot-checks on the brightest slug text zones).

## VI.8 Reconciliations — stale items resolved at site-wide stage

- Part I §9 item 8 ("remaining routes not designed") — **closed**: all routes designed and validated (Parts II–V). Part I items 1–3 were already resolved in-document and stand.
- Part II §II.10 items 1–2 and §II.12 ("subject to the two fix approvals") — **resolved in-document** (§§68–72: unified no-loop dimming, Supporting labels, approved alt texts) and **re-audited this stage** (73-board carousel audit passes).
- Part III §III.9 items 1–2 — **closed in hi-fi** (§§87–91): email link is Espresso on every hi-fi board (verified by board this stage) and hi-fi form-state boards exist at all breakpoints; the old email colour remains only on wireframe reference boards, which implementation must not use.
- Part III §III.9 item 5 (Privacy verification) — **closed in substance**: the Privacy Policy now exists (Part IV); only the deployment-alignment decision remains (§VI.9).
- Creations-detail handoff unknown-slug wording (link to `/creations`) — **superseded** by the shared 404 with single `BACK TO HOME →` to `/` (owner §111, Part V); correct the source documents during implementation.
- "Shared header/footer unchanged" shorthand from Parts I–IV — **qualified**: footer is absent and the header is dark/non-sticky only on the 404 route (Part V); all other routes keep the shared header/footer system.

## VI.9 Consolidated open items requiring owner decision

**Decisions for implementation planning (owner):**
1. Production domain, canonicals, per-route SEO titles/meta descriptions, OG image(s) + hosting for content routes, and analytics provider (none on `/privacy` or the 404 per their specifications).
2. Contact deployment: contact email address (boards carry the `hello@cacaoatelier.com` placeholder), production domain, HubSpot account/form/identifiers, timeout/uncertain-submission mechanics, spam protection, final photo alt wording — and re-verification of consent copy against Privacy §03.
3. Privacy publication: set `Last updated` to the actual publication date if it differs from 26 December 2026; confirm `privacy@cacaoatelier.com` as plain text vs `mailto:`; confirm the deployment-alignment updates in §VI.7 item 5 if Contact/analytics go live.
4. Homepage carryovers: mobile-menu open behaviour specification (Part I §9.4); tablet Featured supporting images side-by-side as drawn (Part I §6) — confirm or stack; D1 exact SVG vs recreated similar pattern (as placed unless the owner supplies the exact tile); final footer small-print wording (component still carries "(wording proposed)").
5. 404 confirmations (Part V §V.9): entrance animation keep-vs-static after visual QA; heading levels (hidden H1 + visible H2 recommended); default social-metadata emission; ≥44px recovery-link hit area in code.

**Implementation-QA / code obligations (no new design decision needed):** Privacy desktop contents-link hit height ≥24px; Contact checkbox label-row ≥44px target; dropdown outside-scroll and external-link tab behaviours (Parts IV–V recommendations); slug brightest-zone over-photo contrast spot-checks; GitHub Pages `404.html` + HTTP-404 test matrix (Part V §V.7.8).

**Asset supply at implementation:** slug GLB + PNG 3D renders for 01/05 slide 04 (owner decision this stage — added in implementation, §VI.6); exact D1 SVG only if chosen under item 4.

**Optional cosmetic (no visual impact):** Part II §II.10 item 6 Penpot cleanup (stale title layer names, tablet-01 naming, mobile progress-fill measure) — defer unless desired.

No item above is a design defect; all routes are implementation-ready subject to these confirmations and asset supply.

## VI.10 Caveats (site-wide)

- Static boards cannot prove runtime behaviour anywhere (motion, network/timeout, scroll-spy, sticky positioning, viewer gestures, focus movement, reduced-motion rendering, HTTP status/routing) — each route Part §X.10/§X.7 specifies its QA matrix.
- Tablet/mobile header/footer artwork and the 404 dark header are recreated shapes, not component instances; future shared-artwork changes must be propagated manually at those breakpoints/route.
- Token internals were not directly readable through the plugin API; values are taken from the approved foundations, decision log and board inspection (Parts I–V).
- Penpot text-box measurements settle asynchronously after font changes (stale-read lesson, §113) — implementation should tune numeral glyph placement against rendered browsers, not Penpot box tops (Part V §V.7 item 3).
- Wireframe/exploration boards are references only; where wireframe and hi-fi boards differ (e.g. Contact email colour), the **hi-fi boards govern**.

## VI.11 Final completion report (site-wide)

Stages 0–6 are complete for the entire site: foundations and homepage (Part I), creations gallery, `/creations/:slug` template (Part II), `/contact` (Part III, with hi-fi fixes §§87–91), `/privacy` (Part IV) and the shared 404 route (Part V), consolidated by this final site-wide validation (Part VI). Every route's copy is verbatim-audited, contrast passes AA for text (with the recorded graphic/proposal notes), responsive behaviour is specified per route, and the targeted site-wide audits this stage (commerce-free file, carousel rule on 73 boards, Contact hi-fi email fix, shadow/radius inventory, shared-component counts) found no defects. The design phase is complete and the site is implementation-ready subject to the §VI.9 confirmations. Recommended next steps: (1) implementation planning — settle §VI.9 items 1–5 (domain/SEO/OG, HubSpot/analytics, Privacy deployment alignment, homepage carryovers, 404 confirmations); (2) build in Vue 3/SCSS following Parts I–VI, adding the slug 3D assets (GLB + PNG renders) in implementation; (3) run the per-route QA matrices (Part VI §VI.7 item 6), including the Privacy deployment-alignment check before any Contact/analytics go-live.
