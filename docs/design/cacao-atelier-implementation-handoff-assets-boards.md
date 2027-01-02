# Cacao Atelier — Implementation Handoff: Assets, Alt Texts & Board Index

Companions: master handoff (stack/tokens/shell) and routes handoff (per-route specs). Asset files live in the project `assets/images/` folder (34 files) and are copied/synced into the implementation repo per §1.

## 1. Asset manifest

Serve photographs from the project's `/assets` folder (owner decision §119): lazy-load below the fold, explicit aspect-ratio boxes, `object-fit: cover` crops per board. Check file weights at build start and generate responsive derivatives if any original is heavy — there are few images and no known blocker.

**Slug sets (confirmed present, Main / Additional / Macro):**

| Flavour (slug) | Main | Additional | Macro |
|---|---|---|---|
| 01 Raspberry Noir | `raspberry-noir-1.jpeg` | `raspberry-noir-1-additional.jpeg` | `raspberry-noir-1-macro.jpeg` |
| 02 Pistachio Rose | `pistachio-rose-5.jpeg` | `pistachio-rose-additional.jpeg` | `pistachio-rose-macro.jpeg` |
| 03 Passion Fruit Caramel | `passionfruit-caramel-4.jpg` | `passionfruit-caramel-additional.jpeg` | `passionfruit-caramel-macro.jpeg` |
| 04 Matcha Sesame | `matcha-sesame-2.jpeg` | `matcha-sesame-additional.jpeg` | `matcha-sesame-macro.jpeg` |
| 05 Citrus Ember | `citrus-ember-1.jpg` | `citrus-ember-additional.jpeg` | `citrus-ember-macro.jpeg` |
| 06 Smoked Tea Caramel | `smoked-tea-caramel-1.jpeg` | `smoked-tea-caramel-additional.jpeg` | `smoked-tea-caramel-macro.jpeg` |

**Confirmed other slots:** Contact portrait — `cacao-atelier-box-hands-portrait-2.jpeg` (720×780; desktop exact-fit, tablet/mobile cover-crops). Home Featured (3 flavours) — the same Main files as the slug sets above (visually confirmed in Penpot). Home Hero still life and Craft process — owner-supplied photos already placed in Penpot; candidates present in the folder include `hero-img-5.jpeg` (hero) and `cacao-atelier-box-hands-*.jpeg` process shots. **At build start, map each Penpot fill to its source file by exporting/inspecting the boards; do not guess from filenames alone.**

**Do not ship unless assigned:** `cacao_atelier_brand_colour_reference.png`, `guide.jpeg`, spare `cacao-atelier-box*` / `cacao-atelier-box-hands*` variants (incl. `cacao-atelier-box-hands-portrait.jpeg`, `cacao-atelier-box-complete*.jpeg`).

**Added in implementation (owner-supplied):** `public/3d/raspberry-noir.glb` + `raspberry-noir.png` (poster), `public/3d/citrus-ember.glb` + `citrus-ember.png` (§120). Compress/decimate GLBs for web. Favicon and any OG image: only if/when the owner decides at launch (404: no OG image ever).

## 2. Approved alt-text register (verbatim — do not paraphrase)

Style (owner §71): one visual sentence, no filenames, no "image of" prefix, sighted content only.

**Creation photos (slug slides; also Gallery + Home Featured reuse the Main texts):**
- 01 Raspberry Noir — Main: "Cracked dark chocolate sphere revealing glossy red raspberry filling, a fresh raspberry beside it" · Additional: "Top-down view of two dark chocolate spheres, one cracked open to red filling, surrounded by fresh raspberries" · Macro: "Close-up of glossy red raspberry filling with seeds, oozing from cracked dark chocolate"
- 02 Pistachio Rose — Main: "Cluster of dark chocolate pieces with one halved to show pale green filling, pistachios and rose petals scattered beside" · Additional: "Top-down view of dark chocolate pieces with one halved to show pale green filling, pistachios and rose petals beside" · Macro: "Close-up of smooth pale green filling with chopped pistachio pieces, a rose petal at the edge"
- 03 Passion Fruit Caramel — Main: "Halved faceted dark chocolate dome with golden passion fruit filling, beside a halved passion fruit and a caramel ribbon" · Additional: "Top-down view of faceted dark chocolate domes on gold, one halved to show golden filling, a caramel ribbon across" · Macro: "Close-up of golden passion fruit filling with dark seeds, dripping from cracked dark chocolate"
- 04 Matcha Sesame — Main: "Halved dark chocolate showing green filling over a crumbly base, whole coated pieces behind" · Additional: "Top-down view of three coated chocolate pieces, one halved to reveal green filling" · Macro: "Close-up of green filling and sesame-crumb base inside dark chocolate"
- 05 Citrus Ember — Main: "Halved dark chocolate with golden citrus filling, orange peel curls behind it" · Additional: "Top-down view of dark chocolate pieces with one halved to show golden filling, orange peel curls scattered above" · Macro: "Close-up of golden citrus filling flecked with zest inside dark chocolate"
- 06 Smoked Tea Caramel — Main: "Halved square of dark chocolate with flowing caramel filling, loose tea leaves scattered on wood" · Additional: "Top-down view of square dark chocolate pieces, one broken to show caramel, loose tea leaves scattered" · Macro: "Close-up of smooth caramel filling inside dark chocolate, loose tea leaves below"

**Homepage:** Hero — "Dark chocolate spheres and a flowing chocolate ribbon on a pale surface, with scattered cocoa crumbs and a broken piece" · Craft — "A chocolatier in a white uniform, cap, mask and black gloves sorting cacao beans spread on a tray, a bowl of beans beside them" · Featured — reuse the three slug Main texts above (same assets).

**Contact:** "A gloved hand placing a chocolate into an open box of six chocolates, with a flavour card beside it"

**Decorative (no alt / `aria-hidden`):** 404 numerals, Closing CTA D1 pattern, logo artwork (the home link itself needs an accessible name, e.g. "Cacao Atelier"). 3D slides: accessible names/instructions from the boards (`DRAG TO ROTATE · SCROLL / PINCH TO ZOOM`), not photo alt.

## 3. Board-reference index (Penpot `Cacao Atelier - Design`)

Export/compare from these boards; hi-fi governs over wireframes/explorations.

- **Design Foundations:** Colour Palette, Typography, Spacing/Grid/Radii, Buttons & Links specimens; `Shared — Header (Proposed)` 1440×88 + `Shared — Footer (Proposed)` 1440×280 components (final small print `© 2026 Cacao Atelier — fictional portfolio concept`); `Foundations — Interactive States (Proposed)` (hover/focus/pressed authority).
- **Home:** desktop `Home — Header/Hero/Philosophy/Featured Creations/Craft/Closing CTA/Footer — Hi-fi v1` (1440×88/900/800/900/800/800/280); tablet/mobile counterparts `Home — <Section> — Tablet v1` / `Mobile v1`.
- **Creations:** `Creations - Desktop Hi-fi` 1440×3320 · Tablet 768×4300 · Mobile 375×3250.
- **Creation Detail:** per flavour × breakpoint (desktop 1440×900, tablet 768×1024, mobile 375×1039–1080 by flavour) × slide — Main (Slide 01), Additional (02), Macro (03), 3D (04, flavours 01/05 only, rubber-duck placeholder marks placement), plus mobile `01 … (Slide 01 Scrolled - Sticky)` 375×812 and desktop states (Loading Overlay, Media Failure/Retry, Unsupported 3D, 3D Slide). Naming pattern: `Creation Detail - <Breakpoint> Hi-fi — <Flavour> (<Slide>)`.
- **Contact:** mains Desktop 1440×2028 / Tablet 768×2007 / Mobile 375×2531 + per-breakpoint states (Validation Errors, Sending, Successful Submission, Submission Failure, Uncertain Submission, FAQ Expanded).
- **Privacy:** Desktop 1440×12000; Tablet 768×10325 (+ State Active §07, State Dropdown Open); Mobile 375×15087 (+ same states). Wireframes on the same page hold superseded copy — reference only.
- **404:** Desktop 1440×900, Tablet 768×816, Mobile 375×763 + Link Focus-visible state at each breakpoint.
- **Exploration pages** (Visual Exploration — Home/Creations/Creation Detail/Contact/Privacy): selected concepts only where the route Part says so; otherwise records of rejected directions — do not implement from them.

## 4. Copy source map

| Content | Single source (copy verbatim from here) |
|---|---|
| Homepage section copy | Penpot Home hi-fi boards (Part I inventory); brand context in `cacao-atelier-design-handoff-revised.md` |
| Gallery names/descriptors | Penpot Creations hi-fi boards + creation data (routes doc §2) |
| Slug flavour copy | `cacao-atelier-creations-detail-llm-handoff.md` §20 + boards (Part II §II.3) |
| Contact intro/fields/FAQ/states microcopy | `cacao-atelier-handoff-contact-page.md` §§3/6/8/11 + approved validation microcopy (decision log §§75–76; Part III) |
| Privacy policy (all §§01–15) | `cacao-atelier-privacy-route-design-handoff.md` §9 **as revised 27 Dec 2026** (HubSpot wording; boards §122) |
| 404 copy | Routes doc §6 (short; also 404 handoff §5) |
| Alt texts | §2 of this document |

## 5. Acceptance checklist (summary — detail in plan §8 / route Parts)

Build passes lint/typecheck/unit/component tests · all routes prerender + `404.html` emitted · slug matrices (counters, no-loop, viewer fallbacks, unknown slug) · Contact mocked-HubSpot state machine · Privacy anchors/scroll-spy/dropdown/focus · 404 hosting matrix incl. deployed HTTP 404 · axe zero critical/high + keyboard journeys · visual diffs vs hi-fi boards at 1440/768/375 signed off · no analytics anywhere · footer absent only on 404 · small print exactly `© 2026 Cacao Atelier — fictional portfolio concept`.
