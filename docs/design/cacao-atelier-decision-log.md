# Cacao Atelier — Decision Log

**Last updated:** 2026-12-15
**Status:** Stage 2 approved by the owner. Stage 3 (visual direction exploration) in progress on a dedicated exploration page: Hero selected (Concept A — Editorial Ivory), Philosophy selected (Concept B — Rose Whisper), Featured Creations selected as a mix of Concepts A + C (see §12). Craft selected (Concept B — Rose Atelier Split); Closing CTA selected as a mix (B colours + A typography); Pattern D1 selected (owner-adjusted) — all five homepage sections now have selected directions. Owner approved the Stage 3 summary and requested Stage 4. Stage 4 foundations and homepage high-fidelity frames created (proposals in §13) foundations approved by the owner (2026-12-15); hi-fi homepage, tablet and mobile frames completed and verified (§14); Stage 6 validation and handoff complete (§15); footer seal restored, interactive states specified and Closing CTA contrast fixed (§16) — all findings resolved; remaining public pages not yet designed.
**Penpot changes by the assistant:** created the `Wireframe Kit` page with five local wireframe components, plus `Home — Hero — Wireframe v1`, `Home — Philosophy — Wireframe v1`, `Home — Featured Creations — Wireframe v1`, `Home — Craft — Wireframe v1` and `Home — Closing CTA — Wireframe v1`. Verified structurally and by visual export. Stage 3 exploration boards were then created on the `Visual Exploration — Home` page (per-section concepts, the Featured A+C mix, the CTA Mix B+A boards, and the D1 pattern board; the owner adjusted the D1 pattern groups in Penpot). Stage 4 then created the `Design Foundations` page (proposed colours/tokens/typographies/spacing/buttons and shared header/footer components) and the high-fidelity homepage stack on `Home`. Earlier inspection was read-only; the file and page renames listed in §9 were made by the owner.

## Purpose

This is the single reference for decisions made during onboarding and Stage 1. It does **not** replace the source documents. Read it alongside:

- `cacao-atelier-design-handoff-revised.md` — source of truth for brand, scope, approved homepage decisions, content assumptions and technical constraints.
- `cacao-atelier-ai-penpot-design-plan-revised.md` — the design lifecycle and approval gates.

Labels:

- **From docs** — already approved in the revised documents; treat as a constraint.
- **Decision** — agreed between owner and assistant.
- **Proposal** — suggested; still needs approval at its gate.
- **Verified** — confirmed by read-only Penpot inspection.

---

## 1. Source documents

- **Decision:** the **revised** documents in the project `docs` folder are canonical. Copies in `Downloads` are not the reference.
- Minor note: the plan refers to `cacao-atelier-design-handoff.md`, but the actual canonical file is `cacao-atelier-design-handoff-revised.md`.

---

## 2. Approved in the docs (constraints)

- **From docs:** fictional experimental chocolatier **portfolio**, not a shop. Motto: "The unexpected is worth tasting." Modern, artistic, experimental, approachable, premium but not stiff.
- **From docs:** no cart, checkout, payments, accounts, orders, inventory, prices, ratings or purchase controls.
- **From docs:** routes `/`, `/creations`, `/creations/:slug`, `/contact`, `/privacy`, not-found.
- **From docs:** homepage sections in order, each its own component: **Hero, Philosophy, Featured Creations, Craft, Closing CTA**. Structures and alternating visual rhythm are approved.
- **From docs:** hero imagery direction approved — minimalist dramatic luxury editorial chocolate still life, ~16:9, negative space for headline and CTA, with an explicit avoid-list (no galleries, pedestals, installations, clutter, packaging, kitchen scenes).
- **From docs:** palette family (cream/ivory, cocoa/espresso, terracotta, muted pink, dusty rose) and type pairing idea (expressive editorial display + legible sans-serif) agreed **in direction only**; exact values remain open.
- **From docs:** technical stack — Vue 3, TypeScript, Vite, vite-ssg, Vue Router, TresJS, SCSS/BEM, pnpm, Vitest, Vue Test Utils, ESLint, Prettier, Unhead, HubSpot Forms API, GitHub Pages. No Pinia initially.
- **From docs:** no invented copy, facts, claims, assets or features; responsive rather than shrunken desktop; accessibility, contrast, keyboard, reduced motion.
- **From docs:** workflow Stage 0 → 6, one stage/page/section at a time, approval gate at every stage.

---

## 3. Workspace and structure decisions

- **Decision:** one Penpot page per **route**, plus support pages that are not routes. Planned pages: `Design Foundations`, `Design References`, `Home`, `Creations`, `Creation Detail`, `Contact`, `Privacy`, `Not Found`, and a small `Wireframe Kit` page.
- **Decision:** **stages vs routes → option A** — each stage's frames stay on the route page, named e.g. `Home — Hero — Wireframe v1`, rather than a separate page per stage.
- **Decision:** mobile/tablet frames sit next to their desktop equivalents on the same page, e.g. `Home — Hero — Mobile`.
- **Decision / verified:** tokens are **file-level**, so every page in the file shares them. No export is needed while work stays in one file. Sharing with other files would require publishing the file as a team library, connecting it, setting it as token source and activating token sets — not needed now.
- **Decision:** build **our own minimal wireframe kit** rather than connecting the `Drafts / Wireframing kit v1.1` file. That kit was inspected read-only: 66 generic app/UI components with a mismatched palette (dark blue, white, red, green, yellow). It will not be linked into our file.
- **Verified / updated 2026-12-14:** the wireframe primitives now exist on the `Wireframe Kit` page as five local components — Section Frame, Headline, Body Text, CTA Button, Image Placeholder. Colours and typographies remain empty; no external library is connected.

---

## 4. Content decisions and supplied copy

Use the copy below **verbatim**; do not invent, reword or add claims.

- **Decision:** Featured Creations leads with **Raspberry Noir** (3D treatment takes priority).
- **Decision:** the two supporting featured items are non-3D photography: **Pistachio Rose** and **Passion Fruit Caramel** (delegated choice, changeable).
- **Decision:** images and the 3D render will be provided later. Wireframes use grey placeholders. Imagery becomes a real dependency at Stage 4; it will be raised again then.
- **Decision:** copy for other routes will be supplied when those pages are reached.

### Homepage copy (owner-supplied, Stage 1)

| Section | Copy |
|---|---|
| Hero headline | "The unexpected is worth tasting" |
| Hero CTA | "Explore our creations" → `/creations` (decided 2026-12-14) |
| Philosophy headline | "Beyond the Expected." |
| Philosophy body | "We create made-to-order chocolates that turn unexpected flavours into unique experiences. Thoughtfully crafted for each client, every creation is an opportunity to make someone feel truly special." |
| Featured — Raspberry Noir | "Tart raspberry meets the deep, rich intensity of dark chocolate." |
| Featured — Pistachio Rose | "Delicate rose notes blend with the buttery richness of pistachio." |
| Featured — Passion Fruit Caramel | "Bright, tangy passion fruit meets smooth, golden caramel." |
| Craft headline | "Crafted with Passion. Refined with Purpose." |
| Craft body | "Our chocolatiers are passionate about all things cacao, bringing curiosity, care, and dedication to every creation. From selecting the finest ingredients to the final finishing touches, every step is thoughtfully and meticulously carried out to ensure each chocolate is crafted to perfection." |
| Closing CTA headline | "Curiosity tastes different." |
| Closing CTA supporting | "Discover unexpected flavour combinations and creations that challenge the familiar." |
| Closing CTA button | "Explore our creations" (from docs) |

Note: the owner originally wrote "Curiosity taste different" when confirming. On 2026-12-14 the owner confirmed that **"Curiosity tastes different."** is the intended wording, matching the design handoff. Use this verbatim for the Closing CTA headline; the flag is resolved.

Note: on 2026-12-14 the owner chose **"Explore our creations"** for the Hero CTA, linking to `/creations`. This reuses approved copy; the Hero wireframe label was updated from the neutral placeholder. The destination is recorded in the Penpot layer name because Penpot URL interactions require an absolute URL, and no site domain has been supplied.

---

## 5. Design references

- **Decision:** reference analysis belongs in **Stage 1**, before wireframing — not Stage 0.
- Folder: `cacao-atelier-web-design/design-references/homepage`, containing `hero/cofactr-hero-section-fc45fca003.webp`, `philosophy/bayshore-about-section-e4e4701c3b.webp`, `cta/cta-recommendation.jfif`. No Featured Creations or Craft references; owner confirmed the documentation is sufficient for those.
- Classified Adopt / Adapt / Avoid / Conflicts; nothing copied wholesale.

### Owner clarifications

- **Hero (cofactr):** likes the **design and layout, not the industry**; agreed with the Adopt / Adapt / Avoid classification. Adopt full-bleed image with negative space for headline and CTA, and scale contrast; adapt the hairline rule; avoid industrial subject, cool tones, bright green accent, tech nav pill and multi-column text strip.
- **Philosophy (bayshore):** likes the **50/50 split, whitespace and clean typography**. Adopt split headline/copy layout, no second image, light background, understated link; adapt the vertical hairline rule; avoid long paragraphs and corporate/legal tone.
- **Decision (2026-12-14):** flip the Philosophy columns — body copy left, headline right. The owner noted that Hero, Philosophy and Featured Creations all placed their main focus on the left; the flip gives the section a right-side focal point and improves visual contrast.
- **Closing CTA (Nugali):** likes the **symmetry**; colour follows the plan (deep cocoa/espresso). Adopt centred composition, expressive serif, warm palette, short centred rule; avoid the bottom photo strip, Nugali's wordmark/monogram and "awarded internationally" claims (conflicts with the no-invented-claims rule).
- **Featured / Craft:** follow the documentation only.

---

## 6. Responsive targets and breakpoints

- **Decision:** targets are **desktop, tablet, mobile**.

| Target | Width range | Reference canvas | Notes |
|---|---|---|---|
| Mobile | 320–767px | 375px wide | Single column, stack sections, touch targets ≥44px, shorter headlines |
| Tablet | 768–1023px | 768px wide | Two columns where practical, simplify Featured composition, Craft split may stack |
| Desktop | 1024px and up | 1440px wide | Full asymmetric layout, centred content, max width ~1200–1280px |

- **Proposal (Stage 5 approval):** breakpoints at **768px** and **1024px** (matches Tailwind; Bootstrap adds 576/992/1200; Material uses 600/1024). Desktop designed first at Stage 2 with brief responsive notes; full tablet/mobile frames at Stage 5.

---

## 7. Logo

- **Decision:** use **column A / CLASSIC SEAL** ("Refined · balanced · timeless") from the "Logo Exploration" page. `AGENTS.md` now records this as the project logo.
- **Decision (confirmed 2026-12-14):** columns **B–F** on the same page (B Open Seal, C Integrated Seal, D Bean & Leaf — labelled "SAMPLE ONLY · not approved", E Standalone Emblem, F New Emblem in a Structure) are explorations only. They do not supersede column A and are not approved for use.
- **Verified / inspected read-only:**
  - **A1 Primary Seal** — circular double-ring seal, cacao pod, CACAO/ATELIER in elegant serif. Intended as the centred brand mark.
  - **A2 Horizontal Lockup** — pod + divider + wordmark. Intended for the header/nav.
  - **A5 Dark Background** — cream artwork on deep cocoa. Intended for the dark Closing CTA.
- These existing designs will not be modified.

---

## 8. Typography direction for the Closing CTA

- **Proposal (Stage 3/4 approval):** keep one consistent type pairing across the homepage (one expressive editorial display face + one legible sans-serif). Give the display face its largest, boldest treatment in the Closing CTA; do **not** introduce a separate typeface just for this section, as that would fragment the brand.
- **From docs / confirmed:** the CTA includes a clear button/link to `/creations` — "Explore our creations".

---

## 9. Verified current Penpot state

- **File:** "Cacao Atelier - Design" (id `50300f4a-74fd-8190-8009-17ee71c65424`). Renamed by the owner.
- **Pages:** "Home", "Logo Exploration", "Wireframe Kit", "Visual Exploration — Home" and "Design Foundations" (the last three created by the assistant). "Home" and "Logo Exploration" were renamed/created by the owner.
- **Local components:** five wireframe primitives (see §3) plus `Shared — Header (Proposed)`, `Shared — Footer (Proposed)` and `Logo — A2 Horizontal Lockup` (created when the A2 board was componentised at the owner's direction to use Column A artwork in the header; visuals unchanged). **Colours:** 14 proposed Stage 4 colours. **Typographies:** 10 proposed (`P4 …`). **Tokens:** `Stage 4 Proposed` set (active, 14 colour tokens). No external library connected.
- The "Home" page holds the five Stage 2 wireframes plus the Stage 4 hi-fi stack (Header, Hero, Philosophy, Featured Creations, Craft, Closing CTA, Footer — `… — Hi-fi v1`). "Logo Exploration" is left untouched.

---

## 10. Open items (not yet decided)

- Exact colour values — **proposed** at Stage 4 (§13), pending gate approval.
- Exact typography families, weights and type scale — **proposed** at Stage 4 (§13), pending gate approval.
- How to supply the hero still life, the Raspberry Noir 3D render and other creation photography.
- Copy for `/creations`, `/creations/:slug`, `/contact`, `/privacy` and not-found (to be supplied at those pages).
- **Resolved 2026-12-14:** the wireframe primitives are five local components — Section Frame, Headline, Body Text, CTA Button, Image Placeholder.
- **Resolved 2026-12-15:** the §8 CTA typography proposal is embodied in the selected direction — one Cormorant Garamond + Inter pairing, with the display face at its largest treatment in the Closing CTA (88 / 600). Site-wide type scale and weights remain Stage 4.
- Responsive breakpoints approval (Stage 5 gate).

---

## 11. Status and gates

- Stage 0 complete: project understanding, workspace inventory, foundations, issues/questions, recommended sequence.
- Stage 1 complete: requirements/content summary, reference analysis, owner-supplied copy, resolved questions.
- Stage 2 approved by the owner (who requested Stage 3). Stage 3 summary approved by the owner (who requested Stage 4). Stage 4 approved by the owner (foundations, hi-fi homepage, all imagery, fonts, tokens, header/footer components complete). Stage 5 complete: tablet (768px) and mobile (375px) frames created and verified for all 7 homepage sections (Header, Hero, Philosophy, Featured Creations, Craft, Closing CTA, Footer). Stage 6 validation and handoff complete; all findings resolved (§15–16).

---

## 12. Stage 3 visual exploration — proposals and selections

Concepts below began as proposals for owner selection; selections recorded inline are owner-approved per-section directions. None of these colours, type sizes or pairings are yet approved site-wide Stage 4 design tokens.

- **Page:** `Visual Exploration — Home` holds three Hero concepts. All preserve the approved Hero structure (image-led field, headline left, CTA below) and use only supplied copy.
- **Proposal A — Editorial Ivory:** ivory `#F5EEE2` field, espresso `#3B2417` text, Cormorant Garamond 600 at 88px, outline CTA. Quiet and refined.
- **Proposal B — Espresso Drama:** espresso `#3B2417` field, cream `#F5EEE2` text, Cormorant Garamond 700 at 96px, solid light CTA. Most dramatic contrast.
- **Proposal C — Rose Atelier:** muted pink `#E8D5D0` field, cocoa `#4A2E1E` text, terracotta `#C07A5B` CTA, Cormorant Garamond 500 at 84px. Warmest and most artistic.
- **Shared proposal:** Cormorant Garamond for display with Inter for supporting text. Not approved; the Closing CTA typography proposal in §8 remains at its Stage 3/4 gate.
- **Imagery:** grey placeholders throughout — the real hero still life is a Stage 4 dependency.
- **Selected 2026-12-14:** **Concept A — Editorial Ivory** for the Hero section. Its palette and Cormorant Garamond + Inter pairing are the working direction for this section; site-wide tokens remain a Stage 4 decision.
- **Process decision 2026-12-14:** select visual direction **per section**; treat the homepage as a single direction only if a clear advantage appears. To avoid fragmenting the brand, the Cormorant Garamond + Inter pairing will be held constant across section concepts unless the owner says otherwise.
- **Philosophy — proposals, not selected:** three concepts on the same page, all keeping the flipped layout (body left, headline right) and no image:
  - A — Ivory Quiet: ivory `#F5EEE2`, espresso `#3B2417`, display 64 / 600, fine neutral hairline.
  - B — Rose Whisper: muted pink `#E8D5D0`, cocoa `#4A2E1E`, display 72 / 500, terracotta hairline.
  - C — Cream & Terracotta: warm cream `#FAF6EF`, espresso `#3B2417`, display 60 / 700, heavier 3px terracotta rule.
- **Selected 2026-12-14:** **Concept B — Rose Whisper** for the Philosophy section. Working direction: muted pink `#E8D5D0`, cocoa `#4A2E1E`, Cormorant Garamond 72 / 500 display with Inter body, terracotta `#C07A5B` hairline. Not site-wide tokens.
- **Featured Creations — proposals, not selected (rebuilt 2026-12-15, superseding the first set):** three concepts keeping the approved asymmetric showcase (one dominant image, two supporting, Raspberry Noir leading, verbatim descriptors, "Explore all creations" link), with no ecommerce cues. The first creation attempt failed on an invalid colour value and left partial boards; those were removed and rebuilt cleanly.
  - A — Editorial Gallery: ivory `#F5EEE2`, espresso `#3B2417`, no cards — clean minimal gallery, names in Cormorant Garamond 32 / 600 (dominant) and 22 / 600 (supporting), neutral image fields `#E9E0D1` with `#D9CDBB` stroke, dark underlined link.
  - B — Subtle Card Panels: warm ground `#EFE7DA`, cream panels `#FAF6EF` with `#DDD2BE` stroke containing image + name + descriptor, names 28 / 600 and 21 / 600, darker terracotta `#9E5A38` underlined link.
  - C — Immersive Dark Spotlight: espresso `#3B2417`, spotlight panels `#4A2E1E`, image fields `#654631`, cream type, names 36 / 600 and 24 / 600, terracotta `#C07A5B` accent rule above the dominant name, cream underlined link.
- **Selected 2026-12-15 (owner-directed mix):** **Concept A openness + Concept C terracotta accent** for Featured Creations, built and visually checked as `Featured Creations — Selected Mix A+C — Editorial Gallery, Terracotta Accent`. Working direction: ivory `#F5EEE2`, espresso `#3B2417`, no cards; Cormorant Garamond names 32 / 600 (dominant) and 22 / 600 (supporting) with Inter descriptors; terracotta `#C07A5B` accent rules above each creation name (56×3 dominant, 40×3 supporting); espresso underlined link. Supporting images shortened slightly (210px tall) to accommodate the rules. Not site-wide tokens.
- **Raspberry Noir (2026-12-16):** candidate 1 selected (`raspberry-noir-1.jpeg`) — refined single truffle with clean negative space, best matching the editorial premium direction. Placed in dominant 720×520 slot.
- **Pistachio Rose (2026-12-16):** candidate 3 selected (`pistachio-rose-3.jpeg`) — cluster with clean left negative space, survives 2.21:1 crop without destructive slicing. Placed in supporting 464×210 slot.
- **Passion Fruit Caramel (2026-12-16):** owner-supplied image placed in supporting 464×210 slot.
- **Craft — proposals, not selected:** three concepts keeping the approved editorial split (process image + verbatim headline/body), all with a terracotta `#C07A5B` accent rule above the headline, continuing the Featured mix motif:
  - A — Ivory Editorial Split: ivory `#F5EEE2`, espresso `#3B2417`, headline 48 / 600, text left / image right (image field `#E9E0D1`).
  - B — Rose Atelier Split: muted pink `#E8D5D0`, cocoa `#4A2E1E`, headline 52 / 500, text left / image right (image field `#D8C0BC`).
  - C — Espresso Spotlight Reversed: espresso `#3B2417`, cream `#F5EEE2`, headline 56 / 600, image left / text right — a layout variant offered for the owner's left/right contrast preference; image field `#654631`.
- **Selected 2026-12-15:** **Concept B — Rose Atelier Split** for the Craft section. Working direction: muted pink `#E8D5D0`, cocoa `#4A2E1E`, Cormorant Garamond 52 / 500 headline with Inter body, text left / process image right, terracotta `#C07A5B` accent rule above the headline. Not site-wide tokens.
- **Closing CTA — proposals, not selected:** three concepts keeping the approved centred, typography-led composition on a deep background (verbatim headline/supporting/button, short centred rule, no large image). All use Cormorant Garamond at its largest treatment, per the §8 proposal, which remains pending until the owner selects:
  - A — Espresso Classic: espresso `#3B2417`, cream `#F5EEE2`, headline 88 / 600, terracotta accent rule, solid light button with espresso label.
  - B — Deep Cocoa Drama: deep cocoa `#241509`, cream type, headline 104 / 700, cream rule, solid terracotta button with cream label.
  - C — Twilight Rose: dusky rose-cocoa `#4A2A26`, cream type, italic headline 84 / 500, cream rule, outline button with cream label.
- **Selected 2026-12-15 (owner-directed mix, pattern pending):** **colours of Concept B + typography of Concept A** for the Closing CTA. Working direction: deep cocoa `#241509`, cream `#F5EEE2` headline/rule, supporting `#E8D9C8`, terracotta `#C07A5B` button with cream label; headline Cormorant Garamond 88 / 600, supporting Inter 20, button label Inter 18 / 500. The owner also requested a subtle abstract wave-line SVG pattern in the upper-left and lower-right corners that must not distract from the CTA; the section is **not final** until a pattern variant is chosen.
- **Wave-pattern experiments — proposals, not selected:** four boards of the mix above (pattern groups behind all text, cream strokes, mirrored to the lower-right corner):
  - Base — no pattern (reference).
  - V1 — Whisper Waves: 8 hairlines, 1.5px, 14% cream opacity, wide spacing.
  - V2 — Contour Waves: 10 hairlines, 2px, 22% opacity, denser spacing.
  - V3 — Fading Waves: 9 hairlines, 1.75px, opacity fades 26% → 6% across the lines.
- **User pattern reference (2026-12-15) — proposals, not selected:** the owner supplied `pattern(2).svg` — a 63×63.6 seamless tile (`#2B2B31` ground, one `#ECC94B` filled path of continuous looping curves) — and asked for a similar pattern flowing dynamically with curves (not horizontal) in the upper-left/lower-right. The exact file could not be read from Downloads (outside the workspace; permission denied), so an exact-tile variant is pending the owner copying it to `design-references/closing-cta/pattern.svg`. Meanwhile three recoloured recreations (cream strokes at low opacity, behind all text, mirrored to the lower-right) were built on the Mix B+A boards: D1 wavy corner contours (closest to the reference spirit), D2 S-curve streamlines (innermost lines loop at the corner), D3 diagonal wavy bands (line ends exposed). The exact motif and yellow colour were not copied; opacity/colour adapted to the brand. Section not final.
- **Selected 2026-12-15:** **Pattern D1 — Corner Contours** for the Closing CTA, completing the section direction (Mix B+A colours/typography + D1 pattern). **Owner adjustments made in Penpot and verified by inspection:** upper-left group shifted to (−66, −66) relative to the board (510×472); lower-right group at (+974, +400) relative to the board (556×490), flipped both axes; strokes unchanged (cream `#F5EEE2`, 1.75px, opacity fading 0.20 inner → 0.13 outer, 10 contour paths per corner, behind all text). All other CTA elements unchanged. This is the recreated similar pattern, not the exact supplied tile.

### Stage 3 selections summary (complete 2026-12-15, pending gate approval)

- **Hero — Concept A, Editorial Ivory:** ivory `#F5EEE2` field, espresso `#3B2417` text, Cormorant Garamond 88 / 600 headline, outline CTA ("Explore our creations" → `/creations`), full-bleed image field with negative space.
- **Philosophy — Concept B, Rose Whisper:** muted pink `#E8D5D0`, cocoa `#4A2E1E`, headline right / body left (flipped), Cormorant Garamond 72 / 500, terracotta `#C07A5B` vertical hairline, no image.
- **Featured Creations — Mix A+C:** ivory `#F5EEE2`, no cards, espresso type; Cormorant Garamond names 32 / 600 dominant and 22 / 600 supporting with Inter descriptors; terracotta accent rules above each name (56×3 / 40×3); asymmetric showcase, Raspberry Noir dominant.
- **Craft — Concept B, Rose Atelier Split:** muted pink `#E8D5D0`, cocoa `#4A2E1E`, Cormorant Garamond 52 / 500 headline, Inter body, text left / process image right, terracotta accent rule above the headline.
- **Closing CTA — Mix B+A + Pattern D1:** deep cocoa `#241509`, cream `#F5EEE2`, supporting `#E8D9C8`, terracotta button; headline Cormorant Garamond 88 / 600, supporting Inter 20, button label Inter 18 / 500; D1 wavy corner contours (cream, 1.75px, 0.20→0.13 opacity, owner's Penpot adjustments applied) in the upper-left and lower-right, behind all text.
- **Shared system emerging:** one pairing throughout (Cormorant Garamond display + Inter supporting); ground rhythm ivory → rose → ivory → rose → deep cocoa; terracotta `#C07A5B` as the recurring accent (Featured rules, Craft rule, CTA button); alternating left/right focal points ending in a centred close.
- **Still open for Stage 4:** exact site-wide tokens (colours, type scale/weights, spacing, grid), real imagery (hero still life, Raspberry Noir 3D, creation photography, Craft process image), shared header/footer, and component definitions. Responsive breakpoints remain a Stage 5 gate.

---

## 13. Stage 4 — foundations and homepage high-fidelity (proposals pending gate approval)

Everything in this section was created at the owner's request to proceed to Stage 4. Values are **proposals derived from the selected Stage 3 directions**, presented for approval at the Stage 4 gate — not final tokens.

- **Page:** `Design Foundations` — colour palette (14 swatches), typography specimens (10), spacing/grid/radii, and button/link specimens, plus shared header/footer boards.
- **Library colours (14):** Background Ivory `#F5EEE2`, Rose `#E8D5D0`, Deep Cocoa `#241509`; Text Espresso `#3B2417`, Cocoa `#4A2E1E`, Cream `#F5EEE2`, Muted on Light `#6B584A`, Muted on Rose `#5E423A`, Supporting on Dark `#E8D9C8`; Accent Terracotta `#C07A5B`; field strokes `#D9CDBB` / `#C4A8A2`; image fields `#E9E0D1` (unifies the Hero's `#E8DFD2`) / `#D8C0BC`.
- **Token set:** `Stage 4 Proposed` (active) with 14 `color.*` tokens mirroring the library colours.
- **Typographies (10, `P4 …`):** Cormorant Garamond Display 88/600, Section 72/500, Section 52/500, Card 32/600, Card 22/600; Inter Body 20/400, Body 18/400, Descriptor 16/400, Descriptor 14/400, Button 18/500 (line heights 1.08–1.55 as recorded on the page). Note: applying three typographies initially rendered specimens in the wrong font; specimens and assets were corrected and re-verified visually.
- **Spacing/grid/radii proposals:** 8pt-based scale 8/16/24/32/48/64/96; desktop margins 96, content width 1248; radius 0 (sharp) for buttons and image fields per the selected concepts; no shadows.
- **Buttons/links proposals:** 300×64 buttons — outline espresso on light, terracotta solid on dark, light solid; underlined text links (espresso / darker terracotta `#9E5A38` on light grounds). Forms deferred to the Contact page stage.
- **Shared header/footer:** `Shared — Header (Proposed)` (88px, ivory, Creations/Contact nav) and `Shared — Footer (Proposed)` (deep cocoa, motto, Creations/Contact/Privacy links, proposed small print) created as components and instanced on the hi-fi homepage. **Updated 2026-12-15 at the owner's direction:** the typographic placeholders were replaced with real Column A artwork — A2 Horizontal Lockup in the header (242×64 content scale) and A5 Dark Background seal centred in the footer (113×108), both behind the existing nav/motto layout (footer wordmark removed; motto/links/rule/small print shifted down). Implementation notes: Penpot blocks cross-page shape moves, SVG-import scaling distorted the artwork, and a component instance's SVG-imported contents did not scale, so the artwork was recreated leaf-by-leaf (transformed paths, ellipses, scaled texts) inside the header/footer component mains from read-only inspection of the originals; the Home instances synced correctly (verified by leaf counts 13/17) although the export tool cannot export instance boards. A2 was componentised as `Logo — A2 Horizontal Lockup` (no visual change on the Logo page; top-level count unchanged at 54); A5 was copied read-only and not componentised. A grey-fill artefact on the recreated A5 rings was caught on export and fixed (fills cleared).
- **Homepage high-fidelity stack (`Home`, contiguous from y=5000):** Header (component instance), Hero, Philosophy, Featured Creations, Craft, Closing CTA, Footer (component instance), each named `… — Hi-fi v1` and built to the selected Stage 3 specs. All created boards and the foundations specimens were verified by visual export.
- **CTA pattern:** D1 contours recreated at the owner's adjusted geometry — upper-left at (−66, −66), 510×472; lower-right flipped at (+974, +400) with natural 510×510 bounds (the exploration board's 556×490 stretch could not be reproduced exactly through group resize without breaking the flip; position, flip, strokes and opacity match).
- **Imagery placed (2026-12-16):** Hero still life (`hero-section.jfif`), Raspberry Noir (`raspberry-noir-1.jpeg`), Pistachio Rose (`pistachio-rose-3.jpeg`), Passion Fruit Caramel (file name not recorded) — all dropped into Penpot by the owner and verified. Remaining supply: Craft process image.
- **Owner approval 2026-12-15:** colour palette, typography, spacing/grid/radii and buttons/links approved as proposed. Header/footer approved in direction with real Column A artwork (implemented as above). The hi-fi homepage frames remain pending gate approval before Stage 5.
- **Imagery progress (2026-12-16):** Hero, Raspberry Noir, Pistachio Rose, Passion Fruit Caramel placed by owner in Penpot; verified. **Craft process image placed 2026-12-16** — verified in `Home — Craft — Hi-fi v1` (584×520). All homepage imagery is now complete.
- **Token refinement (2026-12-16):** created `color.background.cocoa` (#4A2E1E) for the footer background; the footer component main and Home instance were updated to use it instead of `color.text.cocoa`. The token system now cleanly separates background vs. text cocoa.
- **Font legibility update (2026-12-16):** increased small fonts for readability:
  - Header nav (Creations/Contact): 16px → **18px** Inter 500
  - Header logo ATELIER: 10.9px → **14px** Cormorant SC 500 (owner updated to match footer)
  - Footer seal ATELIER: 10px → **14px** Cormorant SC 500
  Applied to both component mains and Home instances; verified structurally on Home page instances.
- **Footer seal correction (2026-12-15):** after the owner's adjustment on the `Home` footer instance, verification found the A5 seal centred at x=420 instead of 720, shifted 10px down, with grey `#B1B2B5` ring fills reintroduced. Fixed in both the component main and the Home instance: seal re-centred at x=720 (matching motto, rule and small print), vertical offset restored, ring fills cleared, and ATELIER enlarged 6.1 → 10px (Cormorant SC 500, centred; 3px gap below CACAO, 24px inside the outer ring) while CACAO remains 18.8px Cormorant Garamond 600. Verified structurally and by visual export of the main; the export tool still cannot export component-instance boards.

---

## 14. Stage 5 — Responsive design (2026-12-16)

- **Breakpoints:** 768px (tablet) and 375px (mobile), matching the approved Stage 1 proposal. Desktop designed at 1440px.
- **Pages/frames created on `Home` page** (below desktop stack): 7 tablet frames (768px) and 7 mobile frames (375px) for Header, Hero, Philosophy, Featured Creations, Craft, Closing CTA, Footer.
- **Adaptation strategy per section:**
  - **Header:** Desktop (logo left, nav right) → Tablet (logo left, nav right, reduced spacing) → Mobile (logo + hamburger, nav collapses).
  - **Hero:** Full-bleed image maintained, headline 88→60→36px, CTA outline button preserved, negative space preserved.
  - **Philosophy:** Desktop 50/50 split → Tablet stacked (body above headline, centered rule) → Mobile stacked, hairline horizontal, headline 32px.
  - **Featured Creations:** Desktop asymmetric (1 dominant + 2 supporting) → Tablet dominant full-width, supporting side-by-side → Mobile fully stacked, all images full-width.
  - **Craft:** Desktop split (text left, image right) → Tablet/Mobile stacked (image above text), headline 40/28px.
  - **Closing CTA:** Centered layout preserved, headline 88→56→32px, pattern simplified, button full-width on mobile.
  - **Footer:** Desktop 3-col nav → Tablet centered 3-col → Mobile stacked nav in a card, logo centred.
- **Type scale:** Progressive reduction (display 88→60→36px, section 72→48→32px, body 18→16→16px, button 18→16→16px).
- **Spacing:** 96px desktop margins → 48px tablet → 24px mobile; vertical rhythm preserved proportionally.
- **Images:** Full-bleed maintained at each breakpoint, aspect ratios adapted (Hero 16:10 → 16:10 → 16:10; Featured dominant 1.38:1 maintained).
- **Pattern D1:** Corner contours simplified at each breakpoint (10→7→5 contours), opacity range narrowed.
- **Header nav:** Desktop inline → Tablet inline reduced → Mobile hamburger (placeholder).
- **Footer nav:** Desktop row → Tablet row → Mobile stacked nav in card.
- **Remaining:** Pattern horizontal rule in Philosophy becomes vertical/horizontal appropriately; Featured Creations supporting images stack on mobile; CTA pattern simplified to 5 contours on mobile.
- **Not yet decided:** Exact hamburger menu interaction, exact tablet/mobile breakpoint media query syntax for implementation, whether Featured Creations supporting images stack or stay side-by-side on tablet (current: side-by-side).
- **Correction (2026-12-16, Stage 5 paused):** the first-pass Stage 5 creation code left 48 duplicate text/rectangle shapes loose at the `Home` page origin (created during board building, never appended to their boards), rendering as overlapping text over the wireframe boards in the canvas — board-only exports looked clean, which masked it. All 48 strays were removed and verified (26 boards intact; one unrelated pre-existing loose `Group` at the footer kept untouched). Tablet Header/Hero/Philosophy/Featured/Craft were then rebuilt individually; Tablet Closing CTA rebuild failed on a script error and its first-attempt board (y≈13860) still needs rebuilding. Mobile boards from the first pass still need individual verification before Stage 5 resumes. Position fix applied to `Home — Hero — Tablet v1` only (2026-12-16, owner-approved): its four children were shifted +10580 in Y into the board (image field, headline, CTA button and its label, which followed its parent), verified by export; no other boards or previous work were changed. Remaining tablet/mobile boards still need the same per-board position check and fix. **Tablet fix completed 2026-12-16 (owner-approved):** Header, Philosophy, Featured Creations, Craft, Closing CTA and Footer tablet boards had their misplaced top-level children shifted by their board Y offsets (far-above children only; CTA pattern groups left in place), Header nav overflow corrected, CTA headline/supporting text added (missing from first attempt), and header/footer logo groups repaired (transparent fills, ellipse rings/pods, widened centred texts). All six tablet boards verified by visual export. Tablet imagery/logo update (2026-12-16, owner-applied, verified by inspection + visual export): photos placed in Hero, Featured Creations (×3) and Craft tablet slots; header logo replaced with true A2 leaf artwork (pod paths, divider, CACAO/ATELIER) and footer logo with grouped A5 seal artwork (ellipse rings, pod paths, CACAO 18.8px Cormorant Garamond, ATELIER 13px Cormorant SC, centred). Mobile boards fixed and verified 2026-12-16: all 7 mobile frames had their far-off children shifted into their boards; missing text restored (Craft headline/body, CTA headline/supporting, Featured names/descriptors, Footer motto/nav/small print); logo boards rebuilt with ellipse artwork and correct offsets. All 7 verified by visual export. Owner layout update verified 2026-12-16 (inspection + visual export of all 7 mobile boards): header uses real A2 wordmark artwork (CACAO/ATELIER) with a 24×11 hamburger line icon; images now placed in Hero, Featured Creations (×3) and Craft; Philosophy restructured as headline → centred rule → body (nested in a board); footer uses real A5 seal group artwork and a single-line nav row; Closing CTA centering/pattern preserved. All mobile boards render correctly.
- **Tablet Philosophy layout change (2026-12-16, owner-approved Option 1):** the original full-width stacked layout was replaced with an adapted 50/50 split at 768px — body copy in a 300px left column (Inter 16/400), headline in a 310px right column (Cormorant Garamond 44/500, breaking "Beyond the / Expected." over two lines), vertical terracotta `#C07A5B` hairline at x=384. Board height kept at 720px per owner decision. This preserves the desktop's flipped body-left/headline-right focus and the page's left/right rhythm. Verified by visual export.

---

## 15. Stage 6 — Validation and handoff (2026-12-16)

- **Deliverable:** `cacao-atelier-stage6-validation-handoff.md` created in `docs/` — full validation checklist, Penpot inventory, tokens, component inventory/states, responsive layouts, image/crop guidance, interaction notes, Vue 3/SCSS implementation guidance, open items, caveats and final completion report. **Read-only stage: no Penpot design changes were made.**
- **Inspected:** file/pages/library (14 colours, 10 typographies, 8 components; `Stage 4 Proposed` token set per earlier record — token internals not readable via current plugin API); all 7 desktop hi-fi boards exported and visually reviewed; tablet/mobile boards verified earlier after owner edits; 18 WCAG contrast pairs computed; touch-target dimensions measured; hidden-layer flags and page-level stray shapes scanned.
- **Passed:** brand clarity (real Column A A2/A5 artwork), hierarchy, section purpose, visual rhythm (ivory → rose → ivory → rose → deep cocoa), balance, image direction, portfolio-not-ecommerce character, responsiveness (1440/768/375), and Vue 3/SCSS implementation feasibility. All text pairs pass WCAG AA except one.
- **Finding 1 — resolved by owner 2026-12-16:** the hidden A5 layers on `Home — Footer — Hi-fi v1` were removed and replaced with a visible `Logo` group; verified by structural inspection and visual export (seal renders correctly).
- **Finding 2 — resolved 2026-12-16 (owner-approved fix):** the **Closing CTA** solid button (not the Hero outline button, which always passed at 12.55:1) was changed from terracotta `#C07A5B` (2.95:1) to dark terracotta `#9E5A38` (4.58:1 with cream label, WCAG AA) on `Home — Closing CTA — Hi-fi v1`, `… — Tablet v1` and `… — Mobile v1`; the `Foundations — Buttons & Links` specimen and the states board's default/focus samples were also updated, with Hover → espresso `#3B2417` and Pressed → deep cocoa `#241509` to keep the states distinct. Verified by visual export of all affected boards. Decorative terracotta `#C07A5B` accent rules are unchanged.
- **Other open items:** ~~focus/hover/active states~~ addressed in §16; mobile hamburger behaviour unspecified (visual states now specified, interaction behaviour still open); tablet Featured supporting images currently side-by-side (vs stacked); exact supplied D1 SVG not available (approved similar recreation retained); footer small print still marked "(wording proposed)"; other routes not designed and their copy not supplied.
- **Touch targets:** buttons ≥44px at all breakpoints; mobile hamburger (24×11) and footer nav links (100×20) need invisible ≥44×44px hit areas in code.
- **Structural note:** one pre-existing loose `Group` near the desktop footer (≈666, 9305) left untouched, as in prior stages.
- **Status:** Stage 6 validation complete and all findings resolved. Homepage implementation-ready. Stage 1 for `/creations` complete; Stage 2 wireframes complete (desktop/tablet/mobile); Stage 3 visual exploration complete — **Concept 2: Rose Atelier selected** with owner spacing adjustments. Stage 4 hi-fi for `/creations` complete across desktop, tablet and mobile (Concept 2 Rose Atelier, images in place, CTAs centred on #9E5A38, verified). **Owner approved 2026-12-19.** Next route `/creations/:slug`: owner template recommendation recorded (§20); all six detailed descriptions to be developed before template design.

---

## 18. Stage 3 — Visual exploration for `/creations` (2026-12-18)

- **Created:** `Visual Exploration — Creations` page with three materially different desktop concepts (1440×3320), each showing the full page flow (B–G) using the approved wireframe structure:
  
  **Concept 1: Editorial Ivory**
  - Ground: Ivory `#F5EEE2` throughout
  - Text: Espresso `#3B2417` headings, Cocoa `#4A2E1E` body, Muted `#6B584A` supporting
  - Accent: Terracotta `#C07A5B` (flavour descriptors, rules, CTAs)
  - Images: Ivory image fields `#E9E0D1`, stroke `#D9CDBB`
  - Feel: Clean, refined, magazine-like, generous whitespace — closest to the Home page's Hero/Featured aesthetic

  **Concept 2: Rose Atelier**
  - Ground: Rose `#E8D5D0` for main sections, alternating Ivory `#F5EEE2` cards for 02/03/05
  - Text: Cocoa `#4A2E1E` headings, Muted on Rose `#5E423A` body
  - Accent: Terracotta `#C07A5B`
  - Images: Rose image fields `#D8C0BC`, stroke `#C4A8A2`
  - Feel: Warm, inviting, atelier-like — alternating grounds create visual rhythm; matches Home's Philosophy/Craft rose sections

  **Concept 3: Deep Cocoa Drama**
  - Ground: Deep Cocoa `#241509` throughout
  - Text: Cream `#F5EEE2` headings, Supporting on Dark `#E8D9C8` body, Muted `#D8C9BC` eyebrow
  - Accent: Terracotta `#C07A5B`
  - Images: Espresso `#3B2417` fields (cards and full-width)
  - Feel: Bold, immersive, premium — matches Home's Closing CTA deep cocoa section; dramatic contrast

- **Shared across all concepts:**
  - Typography: Cormorant Garamond (display/headings) + Inter (descriptors, body, CTAs)
  - Creation numbers 01–06, uppercase flavour descriptors, "Discover the creation →" CTAs
  - All six creations represented in the approved wireframe sequence (B→C→D→E→F→G)
  - Terracotta `#C07A5B` as the consistent accent across all three
  - Image placeholders at the approved varied ratios (1.7:1, 1.2:1, 2.25:1, 2.6:1)

- **Verified:** all three concept boards exported and visually inspected on `Visual Exploration — Creations` page (x=0, 1600, 3200)

- **Next gate:** owner selects or combines a direction before Stage 4 high-fidelity design

### Owner selection (2026-12-18): **Concept 2 — Rose Atelier** selected for the Creations page.
- **Owner spacing adjustments (verified by inspection):** fixed overlapping sections from the initial draft and added consistent ~60–65px vertical gaps between all six creation sections:
  - 01 (Raspberry Noir) ends ~860 → 02/03 start at ~924 (gap ~64px)
  - 02/03 end ~1344 → 04 starts at ~1407 (gap ~63px)
  - 04 ends ~1727 → 05 starts at ~1794 (gap ~67px)
  - 05 ends ~2174 → 06 starts at ~2236 (gap ~62px)
- The original draft had overlapping sections (02/03 at 620 overlapped with 01 ending at 860; 06 at 1740 overlapped with 05 ending at 1840). The owner's adjustments create clean editorial rhythm.
- Board height remains 3320; content now ends at ~3060 with ~260px bottom margin.
- **Next:** Stage 4 high-fidelity design for the Creations page using Concept 2 as the approved direction.

---

## 19. Stage 4 — High-fidelity design for `/creations` (2026-12-18)

- **Desktop hi-fi created:** `Creations - Desktop Hi-fi` (1440×3320, 49 layers) on the `Creations` page, implementing Concept 2 (Rose Atelier) with owner-approved spacing.
- **Ground:** Rose `#E8D5D0` throughout; Ivory `#F5EEE2` cards for 02/03/05.
- **Text:** Cocoa `#4A2E1E` headings (Cormorant Garamond), Muted Rose `#5E423A` body/descriptions (Inter), Terracotta `#C07A5B` descriptors/CTAs.
- **Images:** Rose image fields `#D8C0BC` with Rose stroke `#C4A8A2`; Ivory cards with Ivory stroke `#D9CDBB`.
- **CTAs:** Terracotta buttons with Cream `#F5EEE2` labels (Inter 14/12, 500).
- **Structure (matching approved wireframe + Concept 2 + owner spacing):**
  - B - Intro (y=136-296)
  - 01 Raspberry Noir: image left (720×520), text right with CTA (y=340-556)
  - 02/03: ivory cards on rose ground, side-by-side (y=924, gap ~64px from 01)
  - 04 Matcha Sesame: text left, image right (y=1407, gap ~63px from 02/03)
  - 05 Citrus Ember: ivory card on rose, image left/text right (y=1794, gap ~67px from 04)
  - 06 Smoked Tea Caramel: full-width image, text below (y=2236, gap ~62px from 05)
- **Verified:** exported and visually inspected.
- **Next:** Tablet and mobile hi-fi adaptations, then Stage 5 responsive gate, then Stage 6.
- **Owner-reported duplicate (2026-12-18):** the owner reported two `Creations - Desktop Hi-fi` boards plus a loose Text layer from the initial creation attempt and said they would delete the extra board and text. Read-only re-inspection at that point showed only one `Creations - Desktop Hi-fi` board (1440×3320, 49 children, at page y=4940) and no loose top-level text on the Creations page.
- **CTA alignment verified (2026-12-18):** all six CTA label text boxes are geometrically centred on their buttons (centre delta 0px horizontally and vertically), but every label has `align: left` inside an inset box (20px inset on 260×48 buttons; 16px inset on 240×40 buttons), so the rendered "Discover the creation" glyphs sit left-of-centre with empty space on the right — confirmed by structural inspection and visual export. Labels are sibling texts on the board, not children of the button rectangles. **Fix applied (2026-12-18, owner-approved):** all six CTA label boxes widened to their button widths, x set to button x, alignment set to centre (vertical y/height unchanged). CTA fill also changed from terracotta `#C07A5B` to dark terracotta `#9E5A38` for WCAG AA contrast (4.58:1 with cream label), consistent with the homepage fix. Both changes verified by structural inspection and visual export.
- **Owner CTA refinements (2026-12-18, verified by inspection + export):** (1) vertical text centring applied via `verticalAlign: center` on labels 01–05; (2) 02 and 03 CTA buttons/labels moved up 18px (button relY 1308 → 1290, label relY 1318 → 1300) so both sit fully inside their Ivory cards (cards span relY 924–1344; buttons now 1290–1330). **One inconsistency noted:** label 06 still has `verticalAlign: null` while 01–05 are `center`; its label box is geometrically centred on the button (centre delta 0px) but the glyphs may sit high. Flagged to the owner; not changed without approval.
- **All six creation images placed (2026-12-19, verified by structural inspection + visual export):** every image field on `Creations - Desktop Hi-fi` now contains a real photo (no grey placeholders). Sizes: 01 720×520 (1.38:1), 02 432×210 (2.06:1), 03 432×210 (2.06:1), 04 720×320 (2.25:1), 05 448×280 (1.6:1), 06 1248×480 (2.6:1).
- **Tablet hi-fi created (2026-12-19):** `Creations - Tablet Hi-fi` (768×4300, 48 layers) on the `Creations` page at y=9500, Concept 2 (Rose ground, Ivory cards for 02/03), all sections stacked vertically (image above text; 04 text above image to preserve the desktop alternation). Image sizes: 01 672×487 (1.38:1), 02/03 card images 640×311 (2.06:1, matching desktop card ratio), 04 672×299 (2.25:1), 05 672×420 (1.6:1), 06 672×258 (2.6:1). **Image fills copied from the desktop hi-fi fields** (local file upload via `uploadMediaUrl` file:// still fails with "http error"); mapping by filename + visual check: `raspberry-noir-1.jpeg`→01, `pistachio-rose-5.jpeg`→02, `passionfruit-caramel-4.jpg`→03, `matcha-sesame-2.jpeg`→04, `citrus-ember-1.jpg`→05, `smoked-tea-caramel-1.jpeg`→06. All CTA labels centred horizontally (`align: center`) and vertically (`verticalAlign: center`) on `#9E5A38` buttons (centre delta 0px). No overflow outside the board. Verified by structural inspection and visual export.
- **Mobile hi-fi created (2026-12-19):** `Creations - Mobile Hi-fi` (375×3250, 48 layers) on the `Creations` page at y=14400, Concept 2, all sections stacked (24px margins, 327px content). Image sizes keep desktop ratios: 01 327×237 (1.38:1), 02/03 card images 295×143 (2.06:1), 04 327×145 (2.25:1), 05 327×204 (1.6:1), 06 327×126 (2.6:1); image fills copied from desktop fields. All CTA buttons 240×44 (≥44px touch target) with labels centred both axes on `#9E5A38`; 02/03 CTAs fully inside their cards. No overflow. Verified by structural inspection and visual export. **Stage 4 hi-fi for `/creations` is now complete across desktop, tablet and mobile.**

---

## 17. Stage 2 — Wireframes for `/creations` (2026-12-17)

- **Superseded:** the first Stage 2 attempt (three small boards: desktop/tablet/mobile, dominant + two supporting, names beneath images) was rejected by the owner and deleted from the `Creations` page. The owner supplied a detailed layout prompt plus two reference screenshots (`Screenshot_853.png`, `Screenshot_854.png`, now in `assets/images/`) and directed that the prompt governs this route.
- **Copy change from prompt (supersedes earlier Stage 1 copy for this route):** the prompt uses the headline "A World of Unexpected Flavours." (British spelling + period) and a longer supporting line ending "...to create something worth discovering."; it adds uppercase flavour descriptors (e.g. "DARK CHOCOLATE / RASPBERRY") and a "Discover the creation" action on each creation. Earlier Stage 1 headline/support line are therefore not used on this page. All six creation short descriptions remain the approved verbatim copy.
- **New desktop wireframe created:** `Creations / Desktop / Wireframe` (1440×3320, 50 layers) on the empty `Creations` page, rendered in grayscale with plain text and grey image placeholders (no final colours, typography styling, shadows or decoration), per the prompt.
- **Layout (per prompt + reference images), desktop:**
  - A — shared header placeholder (reuse approved homepage header)
  - B — compact typography-led intro (eyebrow "THE COLLECTION", heading, supporting line, rule)
  - C — 01 Raspberry Noir: large landscape image (720×420, ~1.7:1) left, text right
  - D — 02/03 Pistachio Rose & Passion Fruit Caramel: two equal columns with near-square images (560×480 each)
  - E — 04 Matcha Sesame: text left, wide panorama image right (720×320, ~2.25:1) — varied from 01
  - F — 05 Citrus Ember: compact wide image left (480×280, ~1.7:1), text right — contrasting arrangement
  - G — 06 Smoked Tea Caramel: full-width closing landscape image (1248×480, ~2.6:1), text below
  - H — shared footer placeholder (reuse approved homepage footer)
- **Numbers 01–06 included** on each creation (owner decision).
- **"Discover the creation →" actions included** on all six (owner overrode earlier "no CTA" decision — follow the prompt).
- **Image ratios follow the two reference screenshots** (large landscape → near-square pair → wide panorama → compact wide → wide close), not the earlier 720×520/464×210 set. Placeholders only; user supplies final images.
- Verified by visual export. Tablet and mobile wireframes intentionally not created yet — owner asked to focus on desktop first.
- **Gate:** owner review of the desktop wireframe before tablet/mobile or any visual exploration.
- **Tablet wireframe created (2026-12-17):** `Creations / Tablet / Wireframe` (768×4500 after fix, 50 layers) on the `Creations` page, grayscale placeholders, same section order (A–H) and reading flow as desktop. Adaptations: all sections stacked vertically; dominant image above text; 02/03 no longer side-by-side but stacked sequentially; wide images scale to full width (672px); spacing reduced; copy identical.
- **Footer fix (2026-12-17):** the initial tablet board height (4200) cut off the footer; extended to 4500 to include the shared footer placeholder. Verified by export — footer now inside board.
- **Mobile wireframe created (2026-12-18):** `Creations / Mobile / Wireframe` (375×5800, 50 layers) on the `Creations` page, grayscale placeholders, same section order (A–H) and reading flow. All sections stacked vertically; image placeholders scale to 327px width (24px margins); numbers 01–06, flavour descriptors, "Discover the creation →" actions on all six. Footer inside board at relY 3100. Verified by export.
- **Owner mobile adjustments (2026-12-18, verified by inspection):** board height compressed from 5800 → 3247; "B" intro section spacing increased — supporting text moved +16px, intro rule moved +60px; all subsequent creation sections compressed upward proportionally. Footer now at relY 3160 inside 3247px board. Structural inspection confirms changes applied correctly.
- **Structure used:** Handoff-approved asymmetric editorial showcase — one dominant large image + two smaller supporting images alongside, unequal proportions, generous whitespace, minimal creation names and flavour descriptors.
- **Copy applied (verbatim from Stage 1):**
  - Headline: N/A (this page has no headline; the headline is on the `/creations` gallery overview, which is the page we just wired)
  - Actually, the Creations page we wired is the gallery of 6 creations; each card has a name and descriptor beneath the image.
  - Raspberry Noir: "Raspberry Noir" + "Tart raspberry meets the deep, rich intensity of dark chocolate."
  - Pistachio Rose: "Pistachio Rose" + "Delicate rose notes blend with the buttery richness of pistachio."
  - Passion Fruit Caramel: "Passion Fruit Caramel" + "Bright, tangy passion fruit meets smooth, golden caramel."
  - (Matcha Sesame, Citrus Ember, Smoked Tea Caramel would follow in the same pattern; the wireframe shows the first three as a placeholder set.)
- **CTA:** None on this page (as approved in Stage 1).
- **Link:** None (CTA "none" approved; no "Explore all creations" link on this page).
- **Token set used:** 14 colours (library, file-level), 10 typographies (Cormorant Garamond display + Inter support), IVORY ground, ESPRESSO names/descriptors, MUTED supporting text.
- **Visual rhythm:** This page is image-led throughout (all 6 creations are photos); the homepage alternates image-led/typography-led, but the creations gallery is a single section showing the portfolio.
- **No new colours or fonts introduced** — every element uses an approved Stage 4 token.
- The wireframes are low-fidelity (grey placeholder fills, text-only names/descriptors) so the owner can review layout before adding final imagery.
- **No Penpot design changes** to existing pages — the new `Creations` page and its three wireframe boards were created fresh.
- **First draft** — owner can review and request layout refinements (dominant size, supporting proportions, name/desc positioning, addition of Matcha Sesame/Citrus Ember/Smoked Tea Car cards).
- **Next stage:** Stage 3 — visual direction exploration for the Creations page ( concepts, strengths/trade-offs, recommendation), gate owner approval before Stage 4.

---

## 16. Interactive states — focus / hover / press (2026-12-16, owner-directed)

- **Created:** `Foundations — Interactive States (Proposed)` on the `Design Foundations` page at (0, 3500), 1440×1440, 87 layers. Verified by visual export (first draft had an invisible caption and overlapping nav labels; rebuilt with corrected spacing and re-verified).
- **States defined** for the hero outline CTA, Closing CTA solid button, "Explore all creations" text link, header nav links, footer nav links and the mobile hamburger: **Default / Hover / Focus-visible / Pressed** (some links omit Pressed where redundant).
- **Focus-visible token:** 2px ring with 2px offset — **espresso `#3B2417` on ivory/rose** (12.55:1 / 10.24:1), **cream `#F5EEE2` on cocoa/deep cocoa** (10.71:1 / 15.35:1). Terracotta is not used for focus rings because it only reaches 2.95:1 on ivory and 2.41:1 on rose.
- **Hover (updated after the contrast fix):** Hero outline button fills Rose `#E8D5D0` with a 2px espresso border; solid CTA (now `#9E5A38` by default) darkens to espresso `#3B2417`; text/header links darken to `#9E5A38`; footer links lighten to supporting `#E8D9C8`; hamburger lines darken to `#9E5A38`.
- **Pressed (updated):** the solid CTA fills deep cocoa `#241509`; the outline CTA fills espresso `#3B2417` with cream label; links stay in their darker token.
- **Touch note:** the hamburger icon is 24×11 visually but code must provide a ≥44×44px invisible hit area; footer nav links (100×20) also need ≥44px hit areas via padding.
- **No new colours or fonts introduced** — every state uses an approved Stage 4 token.
- The states board is a **reference spec for implementation**; it does not change any approved component's default visual. The Closing CTA default contrast remains the single open decision.

---

## 20. Next route — `/creations/:slug` (Creation Detail): template recommendation & copy-first sequencing (2026-12-19)

- **Owner recommendation recorded:** one reusable template for all six creations:
  1. **Creation introduction** — large title, short introduction, prominent image.
  2. **Flavour story** — editorial text paired with a supporting image or visual detail.
  3. **Tasting notes** — restrained presentation of flavour characteristics and key ingredients.
  4. **Next creation** — simple navigation link to another creation.
- **Content caution (owner):** Cacao Atelier is a fictional portfolio brand; detailed copy should be developed as creative flavour concepts and must not present unverified ingredients, production methods, or tasting claims as established facts.
- **Sequencing decision (owner recommendation):** develop all six detailed descriptions **before** designing the `/creations/:slug` template, so the design accommodates the actual content rather than forcing writing into a predetermined layout.
- **Status:** proposal recorded. No Penpot changes made. Stage 1 for this route cannot be signed off until the six detailed descriptions (flavour story + tasting notes per creation) are supplied or drafted-and-approved. Existing approved short descriptors and gallery images remain the starting copy/assets.
- **Owner rulings (2026-12-19):** (1) develop descriptions one flavour at a time, assistant to suggest drafts for owner approval; (2) tasting notes as a short list of terms; (3) add 1–2 additional photos per flavour plus the existing gallery photo; (4) flavours with 3D treatments (Raspberry Noir, Citrus Ember) use the 3D render as the first prominent image on the detail page; (5) "Next creation" links loop sequentially (01→02→…→06→01).
- **01 Raspberry Noir — detailed description APPROVED (2026-12-19, owner: "That is good"):** "A study in contrast. The brightness of raspberry meets the depth of dark chocolate — vivid, tart fruit folded into a rich, enveloping base. Each piece is conceived as a moment of tension between sharpness and smoothness, finishing with a lingering berry warmth that invites a second taste." Tasting notes: Dark chocolate · Raspberry · Tart · Rich · Lingering berry warmth. Prominent image: 3D render.
- **02 Pistachio Rose — detailed description APPROVED (2026-12-19, owner: "that is good"):** "Softness, layered. The gentle roundness of pistachio meets the delicate perfume of rose — a quiet pairing that unfolds slowly rather than announcing itself. Buttery and smooth at first taste, finishing with a faint floral echo." Tasting notes: Pistachio · Rose · Buttery · Delicate floral · Smooth. Prominent image: existing photo.
- **03 Passion Fruit Caramel — detailed description APPROVED (2026-12-19, owner: "that is good"):** "Sunshine, softened. Vivid passion fruit brings a bright, tangy sparkle that melts into smooth, golden caramel. The contrast is immediate — lively fruit giving way to mellow sweetness — leaving a warm, golden finish." Tasting notes: Passion Fruit · Caramel · Bright · Tangy · Golden. Prominent image: existing photo.
- **04 Matcha Sesame — detailed description APPROVED (2026-12-19, owner: "good"):** "Earth and warmth. Green matcha lends a calm, earthy depth, while toasted sesame adds a warm, nutty roundness beneath. The pairing is grounded and gentle — vegetal notes softened by toasted richness, finishing in quiet balance." Tasting notes: Matcha · Toasted Sesame · Earthy · Nutty · Warm. Prominent image: existing photo.
- **05 Citrus Ember — detailed description APPROVED (2026-12-19, owner: "good"):** "Light, then warmth. Bright citrus cuts through rich dark chocolate with an immediate, refreshing clarity — and underneath, a subtle hint of heat slowly unfolds. Sparkling at first, lingering with a gentle ember glow." Tasting notes: Citrus · Dark Chocolate · Bright · Hint of Heat · Warming Finish. Prominent image: 3D render.
- **06 Smoked Tea Caramel — detailed description APPROVED (2026-12-19, owner: "that is good"):** "Smoke and sweetness. Delicate smoky tea twists through the deep sweetness of salted caramel — dark, mellow and quietly complex. Each taste moves from gentle smoke to rounded caramel warmth, lingering like the last sip of tea." Tasting notes: Smoked Tea · Salted Caramel · Smoky · Deep · Mellow. Prominent image: existing photo. **All six detailed descriptions + tasting notes are now owner-approved** — Stage 1 copy for `/creations/:slug` is complete, pending the additional per-flavour images (1–2 photos per flavour plus existing photo; 3D renders for 01/05 prominent images).
- **Detail-page image template APPROVED (2026-12-19):** three images per flavour — **Main** (prominent; existing gallery photo, or 3D render for 01/05) + **Additional** (same subject, different point of view) + **Macro** (extreme close-up texture detail). For Raspberry Noir: the top-down flat-lay was accepted as the Additional; a low side-profile backup was rejected as too similar in POV to the existing hero photo and replaced with the extreme macro (cracked filling filling the frame, landscape) as the Macro. The same Main+Additional+Macro pattern will be applied to flavours 02–06, developed one flavour at a time.
- **02 Pistachio Rose images accepted (2026-12-19):** owner generated the Additional (top-down) and Macro prompts; both came out "decent". Proceeding to 03 Passion Fruit Caramel with the same pattern.
- **03 Passion Fruit Caramel image prompts accepted/moving on (2026-12-19):** owner proceeded to the next flavour after receiving the Additional (top-down) + Macro prompts. Proceeding to 04 Matcha Sesame.
- **04 Matcha Sesame image prompts accepted/moving on (2026-12-19):** owner proceeded to the next flavour after receiving the Additional (top-down) + Macro prompts. Proceeding to 05 Citrus Ember (3D prominent).
- **05 Citrus Ember image prompts accepted/moving on (2026-12-19):** owner proceeded to the next flavour after receiving the Main (3D render) + Additional (top-down photo) + Macro prompts. Assistant clarified it has no image-generation tool; owner generates images externally from the prompts and supplies them in `assets/images`/Penpot for review. Proceeding to 06 Smoked Tea Caramel.
- **06 Smoked Tea Caramel image prompts given (2026-12-19):** Additional (top-down flat lay) + Macro prompts supplied, owner moving on. **Owner will supply the 3D models** (via Meshy AI image-to-3D from the existing photos, agent mode with prompt + reference) for the 3D flavours' prominent images, plus the generated Additional/Macro photos, into `assets/images`/Penpot for review. Assistant has no image-generation tool; prompt + review workflow continues.

---

## 21. `/creations/:slug` Stage 2 structural wireframe built from route handoff (2026-12-20)

- **Owner supplied route handoff** (`cacao-atelier-creations-detail-llm-handoff.md` + PDF rendering of the same content). Treated as authoritative for route structure. Per handoff §12 (explicit override of the PDF's §5 "Gate 1–4" labels), the work follows the existing Stage 0–6 plan and is tracked as **Stage 2**, not a parallel gate system.
- **Authoritative sources reconciled (per AGENTS.md §2):** `cacao-atelier-design-handoff-revised.md`, `cacao-atelier-ai-penpot-design-plan-revised.md`, this decision log, `cacao-atelier-creations-detail-llm-handoff.md`, and `cacao-atelier-stage6-validation-handoff.md` (supplemental). Approved §20 copy used verbatim (handoff's shortened example descriptor not used).
- **Conflicts flagged for owner confirmation at the Stage 2 review (handoff position built; reversible):**
  1. **Creation navigation:** handoff = Previous/Next text links with **no wrap-around** (unavailable direction omitted/disabled at boundaries) — conflicts with the §20 owner ruling that "Next creation" **loops 06→01**. Built per handoff (exemplar 01 shows Previous unavailable); needs owner confirmation.
  2. **3D scope/position:** handoff = four flavours (01 Raspberry Noir, 03 Passion Fruit Caramel, 04 Matcha Sesame, 05 Citrus Ember) get a working 3D render as a **fourth slide after the three photographs**; 02/06 photography-only — conflicts with §20 (3D only for 01/05, as first/prominent image). Built per handoff.
  3. **Typography:** handoff §1/§4 names **Bodoni Moda** for display — conflicts with Stage 4 approved foundations (Cormorant Garamond + Inter `P4` typographies) and with the handoff's own "reuse established typography" instruction. Built with established Cormorant Garamond; Bodoni adoption would be a foundation change needing explicit approval.
  4. **Header:** handoff diagrams show a minimal transparent header (logo + `BACK TO CREATIONS` only). Built as labelled placeholder zones referencing reuse of the shared header component; whether full site nav is intentionally omitted on this route is unresolved.
- **Assets status:** `assets/images` now holds 19 files — Main + Additional + Macro photographs for all six flavours. **No 3D asset files present yet** for any flavour (owner to supply via Meshy). Wireframe stage uses clearly labelled placeholders with intended filenames; no local-file import attempted (structural stage).
- **Penpot work created (new page `Creation Detail`; no approved prior work altered):** four exact-named frames — `Creation Detail — Desktop — 1440×900`, `Creation Detail — Laptop — 1366×768`, `Creation Detail — Tablet — 768×1024`, `Creation Detail — Mobile — 375×812` (mobile board physically 375×980, extended so the scrolling content + shared-footer placeholder remain visible; image section = 560px ≈ 69% of the 812px first viewport, noted on the page) — exemplar **01 Raspberry Noir** with approved descriptor/detailed description/tasting notes, transparent header zones, stationary lower-left copy (desktop/tablet overlay) / content-below-image (mobile), counter + progress + `← PREV`/`NEXT →` controls, Previous/Next Creation strip, **no closing CTA**, shared footer referenced not duplicated. Representative state clones (desktop): 3D slide as last slide (04/04, NEXT disabled), loading overlay (`PREPARING THE EXPERIENCE`), media failure/TRY AGAIN, unsupported-3D three-slide version (01/03). First-slide state = Desktop frame itself (01/04, PREV disabled).
- **Verification:** structural check (no shapes outside board bounds on any frame) + visual export inspection of all 8 boards; two collisions found and fixed (tablet PREV control vs copy panel; desktop tasting-notes flush with panel edge) plus a 3D-state label wrap fixed and re-exported clean.
- **Status:** Stage 2 structural wireframe complete, **awaiting owner review/approval**. Do not proceed to Stage 3 (visual direction, incl. provisional curved halftone gradient) until owner approves and resolves the conflicts above.

---

## 22. `/creations/:slug` — owner rulings on §21 conflicts (2026-12-20)

- **(1) No loop — CONFIRMED:** creation navigation and carousel do not wrap around; unavailable directions are disabled/omitted at collection and slide boundaries. The Stage 2 wireframe was already built this way; no Penpot change needed. This supersedes the §20 loop ruling.
- **(2) 3D scope — CONFIRMED AS NARROWED:** a working 3D render is a **fourth slide for Raspberry Noir (01) and Citrus Ember (05) only**. Passion Fruit Caramel (03) and Matcha Sesame (04) are photography-only (three slides), superseding handoff §9 for those two flavours. The Raspberry Noir exemplar frames and 3D state board are unaffected; media-sequence notes in Penpot updated to state "4 3D (Raspberry Noir & Citrus Ember only)" and re-verified by export.
- **(3) Typography — CONFIRMED:** established Stage 4 typography (**Cormorant Garamond + Inter**, `P4` typographies/tokens) is used; Bodoni Moda from the handoff is **not adopted**.
- **Full site nav — DECIDED (2026-12-20): keep the minimal transparent header** (logo → `/`, `BACK TO CREATIONS` → `/creations`) as built. Owner noted the shared footer already links to Contact. Assistant recommendation adopted: focused immersive route with complete exits via logo/back/previous-next; full nav would duplicate the Creations link and add clutter, tab stops, and a hamburger layer over the media stage. No visual Penpot change needed; header layer names updated to record the minimal-header decision.
- **Status:** all Stage 2 decisions confirmed (rulings (1)–(3) + minimal header). Stage 2 wireframe stands as built; proceeding to Stage 3 awaits the owner's explicit go-ahead at the stage gate.
- **Header logo — PLACED (2026-12-20):** A2 Horizontal Lockup artwork (from the Logo Exploration component source) now sits in the header of all frames at established header scale (desktop/laptop/state clones 242×64 at 0.639 scale; tablet 0.54; mobile 0.36), replacing the placeholder "CACAO ATELIER" text; `BACK TO CREATIONS` vertically centred on the lockup. Penpot component instances do not scale via the API (tested — renders unscaled with its board fill) and cross-page cloning of source shapes is blocked, so the artwork was recreated natively from the A2 source paths/texts — identical shapes and espresso colours, grouped per board, verified by export on desktop/laptop/tablet/mobile. Over-photography contrast treatment (scrim behind header, or a cream variant) remains a Stage 3 visual decision; approved artwork colours were not altered.

---

## 23. `/creations/:slug` Stage 3 visual direction exploration (2026-12-20)

- **Owner go-ahead given ("Let's proceed to stage 3").** New Penpot page `Visual Exploration — Creation Detail` created with three proposed desktop concepts (1440×900, exemplar 01 Raspberry Noir, Stage 2 structure preserved in all: minimal header with A2 lockup, full-bleed media stage, stationary lower-left copy, lower-right counter/progress/controls, Previous/Next strip, no closing CTA, shared footer referenced not duplicated):
  - **Concept A — Editorial Ivory (Proposed):** ivory header band scrim + ivory copy panel (88%), espresso type (P4 Section 52), terracotta title rule/progress/hairline, subtle arc bands suggesting the halftone sweep. Standard espresso logo.
  - **Concept B — Deep Cocoa Drama (Proposed):** immersive dark treatment — deep-cocoa header scrim (60%) with **cream logo variant** (proposed recolour, not approved artwork), stepped deep-cocoa bottom scrims simulating a gradient, larger display type (P4 Section 72; body reduced to Inter 15 to fit), cream/supporting-on-dark type, dot halftone sweep arcs (63 dots, provisional), deep-cocoa strip.
  - **Concept C — Rose Atelier (Proposed):** rose header band + rose Previous/Next strip framing the photo, ivory copy panel (94%), cocoa headings with muted-rose body (P4 Section 52 / Descriptor 16), terracotta accents, terracotta arc bands. Standard espresso logo. Continues the approved `/creations` Concept 2 Rose Atelier direction.
- **Photography in concepts:** existing Raspberry Noir Main photo fill copied from the Creations desktop hi-fi 01 field, cropped by a clipping stage board (no distortion). Additional/Macro photos are in `assets/images` but **not yet in Penpot** (no Additional/Macro-named image shapes in file); 3D assets also not yet supplied — carousel slide 2/3/4 hi-fi states therefore remain for Stage 4 once those assets are placed in Penpot by the owner (assistant cannot import local files).
- **Verification:** all three boards exported and visually inspected. Fixes applied during review: Concept B detailed-text/tasting-label collision (body size reduced), B scrim changed from one abrupt step to three gradient steps (still a stepped simulation — smooth gradient is Stage 4 work), B halftone dots strengthened/re-layered. Concept A build hit a layout-wait timeout but saved correctly and verified by export.
- **Limitations:** halftone representations are provisional placeholders (arcs/dots) to be refined against actual photography in Stage 4 per handoff; Concept B's cream lockup would need explicit approval as a variant.
- **Assistant recommendation:** **Concept C as the base** — strongest continuity with the approved `/creations` Rose Atelier gallery the visitor arrives from, copy readable over any flavour photography via the near-opaque ivory panel, standard espresso logo retained, and a natural mobile content surface. Optional hybrid: borrow Concept B's P4 Section 72 title scale and refined dot halftone.
- **Status:** Stage 3 concepts complete, **awaiting owner selection or combination**. Stage 4 (hi-fi) not started.

---

## 24. Concept B — owner update preserved + text colour hierarchy (2026-12-20)

- Owner leans toward Concept B and personally updated board B in Penpot (halftone/elements now the owner's version). Assistant preserved all owner updates and changed only text fills, per owner request that the copy read as "one big block of text."
- **Colour hierarchy applied on Concept B only** (existing palette colours, no new values, no font/layout/copy changes): small labels — Collection label, Tasting notes label, Previous/Next Creation labels — recoloured to **Terracotta `#C07A5B`**; Detailed description softened to **muted `#D8C9BC`** so it recedes; retained **Cream `#F5EEE2`** for the creation title, tasting-notes list and Next Creation name (destination), and **Supporting on Dark `#E8D9C8`** for the flavour descriptor. Verified by visual export.
- **Status:** still awaiting formal owner selection/combination of the Stage 3 direction (B is the current lean, not yet recorded as selected). Stage 4 not started.

---

## 25. Concept B — owner changes verified (2026-12-20, read-only verification)

- **Method:** structural inspection + visual export of board `Creation Detail — Concept B — Deep Cocoa Drama (Proposed)`; no assistant modifications made.
- **Structure:** 1440×900 board intact, 35 descendant shapes, no text-shape overlaps, no out-of-bounds shapes except the Main photograph's intentional crop overflow inside its clipping stage board. Header (cream A2 lockup on cocoa scrim) and copy hierarchy render cleanly.
- **Owner changes detected vs. §24 state:** Collection label and Previous/Next Creation labels are back to **Cream `#F5EEE2`** (terracotta retained only on the Tasting notes label); Detailed description remains muted `#D8C9BC`, descriptor Supporting `#E8D9C8`, title/tasting list/Next name Cream. Owner's scrim simplification intact: full-width scrim steps 1–2 removed, step 3 narrowed to a controls backing block (x=1132, w=308, behind counter/controls).
- **Observations (no changes made):** (1) the narrowed controls-backing block has a visible straight left edge against the photography; (2) **no halftone element is currently present in Concept B** — prior dot/mask attempts were owner-removed, so the handoff's curved halftone gradient remains outstanding if B is selected.
- **Status:** Concept B verified as currently built; still awaiting formal Stage 3 selection.

---

## 26. Stage 3 selection — Concept B selected; halftone dropped (2026-12-20)

- **Owner decision:** "drop the halftone gradient and use concept B." **Concept B — Deep Cocoa Drama is the selected Stage 3 direction** for `/creations/:slug` (supersedes the assistant's §23 recommendation of Concept C and the handoff's provisional curved halftone gradient; no halftone element is part of the selected design). The cream A2 logo variant is approved as part of the Concept B selection. Board renamed to `Creation Detail — Concept B — Deep Cocoa Drama (Selected)` and its page note updated accordingly.
- **Verification of owner's latest B changes (read-only + export, no design changes by assistant beyond the rename/note):** the only delta vs. the §25 verified state is the controls-backing shape converted from a solid block to a **linear gradient** (x=1043, y=742, w=397, h=110; deep cocoa opacity 0 at left → 0.45 at 38% → right edge), which softens its left edge over the photography (its top rect edge remains a straight boundary). All text content, fonts, colours and positions are unchanged from §25; 35 descendant shapes; no text overlaps; only the intentional Main-photo crop overflow inside its clipping stage board. No halftone shapes present, consistent with the drop decision.
- **Stage 3 gate passed.** Next is Stage 4 hi-fi (desktop first, per workflow), to start on owner go-ahead once the Additional/Macro photographs and 3D assets (01/05) are placed in Penpot by the owner (currently folder-only; assistant cannot import local files). No Stage 4 work started.
- **Deferred detail (owner, 2026-12-20):** soften the top edge of the controls-backing gradient during Stage 4 hi-fi (currently a straight horizontal boundary at y=742 behind the carousel counter). No change made now.

---

## 27. Stage 4 desktop hi-fi built — Concept B exemplar (2026-12-20)

- **Owner go-ahead given ("proceed to stage 4, focus on desktop first").** Assets checked first: no Additional/Macro/3D images are in Penpot yet (only the six existing Main photos and older Home assets exist in-file), so the hi-fi build reused the existing Raspberry Noir Main photo fill from the Creations desktop hi-fi 01 field. Slides 2–4 fills will be mapped from the same in-file assets once the owner drops them into Penpot.
- **Created on the `Creation Detail` page:** `Creation Detail - Desktop Hi-fi` (1440×900, exemplar 01 Raspberry Noir, slide 01), built faithfully from the owner's current Concept B — deep-cocoa header scrim with cream A2 lockup, copy panel and §24/§25 colour hierarchy (cream eyebrow/strip labels, terracotta tasting label, muted detailed text, supporting descriptor), P4 Section 72 title, no halftone. The deferred §26 detail is done: the controls-backing top edge is softened with two faint stepped gradient extensions (10%/22%) above the owner's 45% gradient.
- **Hi-fi state clones:** 3D Slide (04/04 last slide, **asset-pending** labelled stage), Loading Overlay (`PREPARING THE EXPERIENCE`), Media Failure / Retry (TRY AGAIN), Unsupported 3D (01/03).
- **Verification:** all five boards exported and visually inspected; main and states render as intended. Minor representation notes: stepped backing extensions show faint band boundaries in Penpot (smooth gradient in implementation); failure-state sublabel is low-contrast over the lightest photo area (state-spec representation).
- **Status:** Stage 4 desktop exemplar awaiting owner review. Remaining desktop Stage 4 work: the other five flavours' desktop hi-fi boards (approved copy + existing Main fills; template data swap) and slides 2–4 once Additional/Macro/3D assets are in Penpot. Tablet/mobile follow at Stage 5 after approval.

---

## 28. Stage 4 hi-fi — owner-requested fixes (2026-12-20)

- **Logo divider centred:** the A2 lockup's vertical divider now sits midway between the cacao pod artwork's right edge and the CACAO wordmark's left edge (computed per logo instance from the actual shapes), applied consistently to every logo on the `Creation Detail` page (Stage 2 wireframes + states, Stage 4 hi-fi + states) and the `Visual Exploration — Creation Detail` page (Concepts A/B/C). No other logo properties changed.
- **Media Failure state corrected:** the photograph was removed from `Creation Detail - Desktop Hi-fi - State Media Failure / Retry` (stage now plain deep cocoa, per "media could not load" semantics) and the TRY AGAIN button recoloured to Terracotta `#C07A5B` so it remains visible on the dark stage.
- **Verification:** visual exports of the hi-fi main board (divider centred between pod and wordmark) and the corrected failure state (no image, readable retry) inspected and clean. Note: Penpot shape export requires the shape's page to be active.
- **Status:** Stage 4 desktop exemplar fixes applied; awaiting owner review before the remaining five flavours' desktop boards.

---

## 29. Stage 4 desktop hi-fi — 02 Pistachio Rose built (2026-12-20)

- Built one flavour at a time per owner instruction, cloning the Raspberry Noir hi-fi board on the `Creation Detail` page: `Creation Detail - Desktop Hi-fi — 02 Pistachio Rose` (1440×900). Approved copy applied verbatim (descriptor "Delicate rose notes blend with the buttery richness of pistachio.", §20 detailed description and tasting notes). Photo-only flavour: counter `01 / 03`, progress 33%, both carousel directions enabled; strip Previous = Raspberry Noir, Next = Passion Fruit Caramel. Main photo fill reused from the Creations desktop hi-fi 02 field, aspect-preserved crop via the clipping stage board.
- **Verified** by visual export: no distortion, title/copy fit the panel, hierarchy and navigation correct.
- **Pending (all flavours):** Additional (slide 02) and Macro (slide 03) photo fills, plus 3D slide-04 fills for 01/05, once the owner drops those assets into Penpot. Remaining desktop boards: 03–06, next one at a time on owner go-ahead.
- **Per-flavour panel opacity (proposed/tested 2026-12-20):** owner asked whether the copy panel opacity should be reducible for photos whose subject sits on the left. Assistant tested 02 Pistachio Rose at 50% (from 66%): the halved piece/green centre becomes clearly visible through the panel and title remains strong, but descriptor/detailed text contrast drops over the busy crumbs behind the right side of the panel. Recommendation: support a per-flavour panel-opacity option in the template (default 66%; lower only where the subject sits under the panel, subject to per-flavour contrast validation at Stage 6). 02 board currently set to 50% as the test, pending owner confirmation (keep 50%, adjust to ~55–58%, or revert).

---

## 30. Template panel opacity — 55% for all flavours (2026-12-20)

- **Owner decision:** "I tried 55% on both Pistachio Rose and Raspberry Noir. The text is still readable. Let's go for 55% to all flavors." Verified owner set both main boards to 0.55; assistant aligned the four Raspberry hi-fi state clones (0.66 → 0.55) and normalised panel layer names. **Template panel opacity is uniformly 55% for all flavours** (supersedes the per-flavour option tested in §29); flavours 03–06 will be built at 55%. Per-flavour text-over-photo contrast remains a Stage 6 validation check.
- **Status:** Raspberry Noir + Pistachio Rose desktop hi-fi at 55% verified; remaining desktop flavours (03–06) to be built at 55% one at a time.

---

## 31. Stage 4 desktop hi-fi — 03 Passion Fruit Caramel built (2026-12-20)

- Built by cloning the 02 board: `Creation Detail - Desktop Hi-fi — 03 Passion Fruit Caramel` (1440×900) at 55% panel opacity. Approved copy verbatim (descriptor "Bright, tangy passion fruit meets smooth, golden caramel.", §20 detailed description and tasting notes). Photo-only flavour: counter `01 / 03`, progress 33%, both directions enabled; Previous = Pistachio Rose, Next = Matcha Sesame. Main photo fill reused from the Creations desktop hi-fi 03 field with aspect-preserved crop.
- **Template adaptation:** title set in P4 Section 52 (instead of 72) so the longer name fits one line within the copy measure — title size adapts to name length, max Section 72.
- **Verified** by visual export: no distortion, all copy fits the panel, and text remains readable at 55% over the bright golden photography. Slides 2–3 fills pending drop-in assets. Next flavour (04 Matcha Sesame) on owner go-ahead.

---

## 32. Stage 4 desktop hi-fi — 04 Matcha Sesame built (2026-12-20)

- Built by cloning the 03 board: `Creation Detail - Desktop Hi-fi — 04 Matcha Sesame` (1440×900) at 55% panel opacity. Approved copy verbatim — descriptor verified against the Creations desktop hi-fi "04 description" shape ("Earthy matcha meets the warm, nutty depth of toasted sesame."), §20 detailed description and tasting notes (Matcha · Toasted Sesame · Earthy · Nutty · Warm). Photo-only flavour: counter `01 / 03`, progress 33%; Previous = Passion Fruit Caramel, Next = Citrus Ember. Main photo fill reused from the Creations desktop hi-fi 04 field, aspect-preserved crop. Title restored to P4 Section 72 (short name fits one line).
- **Verified** by visual export: no distortion; the halved piece's green/sesame layers show through the panel top area while all copy remains readable. Slides 2–3 fills pending drop-in assets. Next flavour (05 Citrus Ember, 3D flavour) on owner go-ahead.

---

## 33. Owner crop moves on 02/03/04 — verified (2026-12-20)

- Owner repositioned the Main photograph on the 02, 03 and 04 desktop hi-fi boards; assistant verified read-only (structure + exports), no changes made. All moves preserve image aspect (rect aspect = image aspect, no distortion) and full stage coverage:
  - **02 Pistachio Rose:** photo offset moved right/up (relX −202, relY −125; was −433/−95).
  - **03 Passion Fruit Caramel:** moved right/up (relX −111, relY −180; was −206/−95). Bottom coverage margin is now only 11px beyond the stage bottom — safe, but further upward moves would expose the stage background.
  - **04 Matcha Sesame:** moved right (relX −227; was −452, relY unchanged −95).
- **Visual verification:** each halved-piece subject now sits clear of / above the copy panel (02 green centre above panel top, 03 halved dome fully visible, 04 halved piece beside the panel), and all copy remains readable at 55% panel opacity. These offsets are the reference crops for Stage 5 tablet/mobile adaptations.

---

## 34. Stage 4 desktop hi-fi — 05 Citrus Ember built (2026-12-20)

- Built by cloning the 04 board: `Creation Detail - Desktop Hi-fi — 05 Citrus Ember` (1440×900) at 55% panel opacity. Approved copy verbatim — descriptor verified against the Creations desktop hi-fi "05 description" shape, §20 detailed description and tasting notes (Citrus · Dark Chocolate · Bright · Hint of Heat · Warming Finish). **3D flavour:** counter `01 / 04`, progress 25%; Previous = Matcha Sesame, Next = Smoked Tea Caramel. Main photo fill reused from the Creations desktop hi-fi 05 field, aspect-preserved crop; title P4 Section 72.
- **Layout adaptation:** this descriptor wraps to two lines at Descriptor 16, which initially overlapped the detailed text. Fixed by shifting the lower copy down within the panel (descriptor y=658, detailed y=722, tasting label y=814, list y=832) — approved type scale preserved, re-export verified with no overlap. Same shifted layout to be used from the start for 06, whose descriptor also wraps.
- **Verified** by visual export (two passes). Slides 2–4 fills (Additional/Macro/3D) pending drop-in assets. Next flavour (06 Smoked Tea Caramel) on owner go-ahead.

---

## 35. Stage 4 desktop hi-fi — 06 Smoked Tea Caramel built; desktop set complete (2026-12-20)

- Built by cloning the 05 board: `Creation Detail - Desktop Hi-fi — 06 Smoked Tea Caramel` (1440×900) at 55% panel opacity. Approved copy verbatim — descriptor verified against the Creations desktop hi-fi "06 description" shape, §20 detailed description and tasting notes (Smoked Tea · Salted Caramel · Smoky · Deep · Mellow). Photo-only flavour: counter `01 / 03`, progress 33%; Previous = Citrus Ember, **Next Creation unavailable at 06** (muted, no wrap-around). Main photo fill reused from the Creations desktop hi-fi 06 field, aspect-preserved centre crop.
- **Layout adaptations (verified by re-export):** title "Smoked Tea Caramel" wraps at Section 72, so set at **P4 Section 52** for one line (same name-length adaptation as 03); lower copy compressed within the panel for the two-line descriptor + four-line detailed text (descriptor y=650, detailed y=706, tasting label y=804, list y=822), no overlaps.
- **Desktop Stage 4 main boards now complete for all six flavours** (01 Raspberry Noir + 02–06 built this session), all at 55% panel opacity with owner-verified crop positions on 02/03/04. Slides 2–4 fills (Additional/Macro for all; 3D for 01/05) pending drop-in assets in Penpot.
- **Status:** desktop hi-fi set awaiting owner review/approval; tablet/mobile follow at Stage 5 after approval.

---

## 36. Dropped Additional/Macro assets mapped to hi-fi slides 02–03 (2026-12-20)

- Owner dropped 12 photographs into the `Creation Detail` page (loose rectangles at the page edge, descriptively named): Additional + Macro for all six flavours. **No 3D renders are in the file yet** — the Raspberry 3D state remains asset-pending and Citrus Ember has no slide-04 board yet.
- **Mapping applied:** for each flavour, cloned its desktop hi-fi main board into **Slide 02 (Additional)** and **Slide 03 (Macro)** boards placed beside the main board (x=1480 / x=2960 at the flavour's row Y), with the dropped image fill assigned by filename (`<slug>-additional`, `<slug>-macro`), aspect-preserved cover crop centred in the clipping stage board, stationary copy unchanged, and carousel state updated per slide (counter `02/04`…, progress fraction, PREV enabled from slide 02, NEXT disabled on slide 03 for photo-only flavours). A counter formatting bug ("002") was caught on export and fixed on all 12 boards.
- The owner's dropped loose shapes were left in place at the page edge as the asset source.
- **Verified** by visual export (01 Slide 02 incl. the portrait-orientation Raspberry Additional cover-cropped cleanly, 03 Slide 03 Macro, 06 Slide 02). All six flavours now have desktop hi-fi slides 01–03; slide 04 (3D) awaits the Meshy renders for 01/05.

---

## 37. 3D placeholder — rubber duck render on both slide-04 boards (2026-12-21)

- **GLB in Penpot:** confirmed Penpot has no 3D-model shape type (2D shapes only — frame/group/rect/circle/path/text/image/bool/svg-raw), so GLB files cannot be embedded as rotatable objects in the design. Workflow: transparent PNG renders in Penpot for hi-fi; GLB reserved for the implemented WebGL viewer.
- **Duck placeholder placed:** owner dropped a transparent rubber-duck render (`rubber-duck`, 4267×4267) on the Creation Detail page. It now stands in for both final 3D renders: (1) Raspberry Noir `State 3D Slide (04 / 04, rubber-duck placeholder)` — pending-stage fill replaced with the duck contained at 620×620 (rel. 620,90) on the deep-cocoa stage, placeholder texts replaced with the "Drag to rotate · Scroll / pinch to zoom" instruction below the object; (2) new `05 Citrus Ember (Slide 04 3D - rubber-duck placeholder)` board beside its Slide 03, same placement/counter/progress/NEXT-disabled state.
- **Verified** by visual export of both boards: duck anchored centre-right in the same stage position, copy stationary and readable, instruction clear of the counter.
- **Status:** all desktop hi-fi slides 01–04 now represented for the two 3D flavours (04 = duck placeholder until final Meshy PNG renders are dropped in; GLB files retained for implementation). Desktop Stage 4 set complete pending owner approval.

---

## 38. Stage 5 tablet hi-fi — exemplar 01 Raspberry Noir built (2026-12-21)

- Owner go-ahead for Stage 5 tablet. Exemplar built first to lock the tablet pattern: `Creation Detail - Tablet Hi-fi — 01 Raspberry Noir (Slide 01)` (768×1024) on the `Creation Detail` page. Concept B overlay composition retained (not the mobile content-below structure): full-bleed stage 768×960, header scrim with cream A2 lockup at 0.54 scale (divider centred), copy panel x=32 w=520 at template 55% opacity, title P4 Section 52, descriptor P4 Descriptor 16 (wraps 2 lines at 472 measure), detailed Inter 15, tasting label terracotta/list cream, controls lower-right on a softened gradient backing with PREV/NEXT clear of the panel (collision fix carried over from Stage 2), Previous/Next strip 64px at the bottom, no closing CTA, shared footer follows.
- **Verified** by visual export (two passes): centred-cover crop of the Main photo (no distortion), all copy fits the panel with no overlaps (a 4px downward shift of descriptor/detailed/tasting cleared the title descender from the descriptor line). Tablet title scale is Section 52 across flavours for measure consistency.
- **Remaining tablet boards (13):** flavours 02–06 slides 01–03 plus slide 04 (duck placeholder) for 01/05, following this exemplar pattern (per-flavour copy/photos, owner crop positions on desktop mains as reference; tablet crops centred by default, owner may reposition). To be built on owner go-ahead.

---

## 39. Tablet exemplar — owner single-background change verified (2026-12-21)

- **Owner change:** replaced the two separate translucent backgrounds (copy panel x=32/w=520 + gradient controls backing) with a **single full-width translucent background**: the `Copy panel` shape is now x=0, w=768, y=600, h=340, solid Deep Cocoa `#241509` at 55% (no gradient fill on the shape); the two gradient backing rectangles were removed (descendants 36 → 34).
- **Verification (read-only + export, no assistant changes):** unified band renders cleanly — counter/progress/PREV/NEXT now sit on the same 55% background as the copy and remain readable; all text content, fonts, colours and positions unchanged from §38 and fit within the band; no text overlaps; only the intentional Main-photo crop overflow inside its clipping stage board.
- **Observation:** the band's top edge is now a straight horizontal seam across the full stage width (visible across the subject/photo), where the desktop backing top was softened — accepted as the owner's design choice for tablet.
- **Template update:** remaining tablet boards will use this single full-width background pattern instead of panel + separate controls backing.

---

## 40. Stage 5 tablet — Raspberry Noir slides 02–04 built (2026-12-21)

- Built by cloning the verified tablet slide-01 exemplar (single-background pattern, §39): **Slide 02 Additional** (portrait photo cover-cropped 768×961, counter 02/04), **Slide 03 Macro** (landscape cover-cropped 1440×960, counter 03/04), **Slide 04 3D rubber-duck placeholder** (contained 480×480 at rel. 144,80 above the band, instruction below it, counter 04/04, NEXT disabled). Copy stationary and unchanged across slides; PREV enabled from slide 02.
- **Asset sourcing note:** the owner's dropped loose photo shapes are no longer on the page, so slide fills were mapped from the desktop hi-fi slide boards' existing fills (same in-file media) rather than the dropped shapes.
- **Issues caught on export and fixed:** initial slide-04 duck (540px) was clipped by the band and its instruction text collided with the title — duck resized/repositioned above the band and instruction moved into the gap; re-export clean.
- **Verified** by visual export of all three slides (02 portrait cover, 03 macro fill, 04 duck placement/instruction). Remaining tablet boards: flavours 02–06 (slides 01–03) and 05 slide 04, following this pattern.

---

## 41. Board arrangement convention — horizontal + grouped annotations (2026-12-21)

- **Owner instruction:** new boards to be arranged horizontally, and each board grouped together with its accompanying notes/headings/labels.
- **Raspberry Noir tablet fixed accordingly:** the four tablet boards (slides 01–04) are now grouped — Slide 01 with its Stage 5 heading/subheading/footer note, Slide 02 with the slides heading + slide label, Slides 03/04 with their slide labels — and arranged in one horizontal row at y=10200 (x=0 / 848 / 1696 / 2544, 80px gaps). A naming collision during grouping (Stage 2 wireframe's identically-named "Tablet footer note") was corrected: that note was moved back to the page root and the tablet hi-fi footer note grouped instead; all boards aligned and Slide 02 re-export verified.
- **Going forward:** all new hi-fi boards (tablet remaining flavours, then mobile) will be laid out horizontally per flavour row (slide 01 → 02 → 03 → 04 left to right) and grouped with their headings/labels/notes.

---

## 42. Stage 5 tablet — 02 Pistachio Rose built (2026-12-21)

- Built under the §41 convention: horizontal row at y=11380 (slides 01–03 at x=0/848/1696), each board grouped with its heading/label/notes. Approved copy verbatim (descriptor/detailed/tasting notes). Photo-only flavour: counters `01–03 / 03` with progress fractions, NEXT disabled on slide 03; Previous = Raspberry Noir, Next = Passion Fruit Caramel. Single full-width background pattern, 55% panel opacity, title Section 52.
- **Asset sourcing:** slide fills mapped from the desktop hi-fi slide boards' existing fills (the originally dropped loose shapes are no longer on the page). Photo crops are centred cover defaults for tablet — owner may reposition per flavour as done on desktop.
- **Issues caught on verification and fixed:** (1) counters initially formatted "001" — corrected to "01" format on all three boards; (2) the detailed-description shape in clones carried its text content as its name (inherited from source), so name-based edits missed it and Raspberry copy initially remained — fixed by content match on all three boards, and the source shape name restored to `Detailed description (approved verbatim)` for future clones. Slide 01 re-export verified correct (copy, counter, crop).
- **Status:** tablet 01 (slides 01–04) and 02 (slides 01–03) complete. Remaining tablet boards: flavours 03–06 slides 01–03 plus 05 slide 04, on owner go-ahead.

---

## 43. Owner crop moves on 02 tablet slides 01/03 — verified (2026-12-21)

- Owner repositioned the Main photograph on tablet Slide 01 (relX −677 → **−585**, relY 0 unchanged) and the Macro photograph on Slide 03 (relX −336 → **−407**, relY 0 unchanged); sizes untouched. Verified read-only + exports: rect aspect still equals image aspect on both (no distortion), stage coverage full on both, shape counts unchanged (34), copy/counters untouched.
- **Visual check:** Slide 01 now crops tighter on the cluster (halved piece at the left frame edge, green centre visible above the band); Slide 03 macro texture (green filling, pistachio pieces) centres right. All copy remains readable at 55% band opacity. These offsets are the reference crops for the remaining tablet boards and mobile adaptations.

---

## 44. Stage 5 tablet — 03 Passion Fruit Caramel built (2026-12-21)

- Built under the §41 convention (horizontal grouped row at y=12600, x=0/848/1696): `Creation Detail - Tablet Hi-fi — 03 Passion Fruit Caramel` slides 01–03, cloned per-slide from the 02 tablet boards (extracted to page root before grouping, since clones inherit the source board's group parent). Approved copy verbatim (descriptor "Bright, tangy passion fruit meets smooth, golden caramel.", §20 detailed/tasting notes). Photo-only: counters 01–03/03 with progress fractions, NEXT disabled on slide 03; Previous = Pistachio Rose, Next = Matcha Sesame. Single-background pattern, title Section 52. Fills mapped from desktop slide boards (slides 02–03) and the Creations 03 field (slide 01), aspect-preserved cover crops centred by default.
- **Verified** by visual export (slides 01 and 03): no distortion, all copy fits/readable over the bright gold photography. Note slide 01's halved dome sits at the left frame edge under the centred crop — owner may reposition as done for 02. Next flavour (04 Matcha Sesame) on owner go-ahead.

---

## 45. Owner crop moves on 03 tablet slides 01–03 — verified (2026-12-21)

- Owner repositioned the photographs on all three Passion Fruit Caramel tablet boards (horizontal moves only, sizes unchanged): Slide 01 relX −469 → **−277**, Slide 02 relX −336 → **−315**, Slide 03 relX −336 → **−303**. Verified read-only + exports of all three: rect aspects still equal image aspects (no distortion), stage coverage full on all three, copy/counters untouched.
- **Visual check:** Slide 01's halved dome is now fully in frame with its filling visible above the band; Slide 02's top-down domes/caramel ribbon compose well; Slide 03's seeds centre in the macro. These offsets are the reference crops for mobile adaptations.

---

## 46. Stage 5 tablet — 04 Matcha Sesame built (2026-12-21)

- Built under the §41 convention (horizontal grouped row at y=13800, x=0/848/1696): `Creation Detail - Tablet Hi-fi — 04 Matcha Sesame` slides 01–03, cloned per-slide from the 03 tablet boards and extracted to page root before grouping. Approved copy verbatim (descriptor "Earthy matcha meets the warm, nutty depth of toasted sesame.", §20 detailed/tasting notes). Photo-only: counters 01–03/03, NEXT disabled on slide 03; Previous = Passion Fruit Caramel, Next = Citrus Ember. Single-background pattern, title Section 52. Fills mapped from desktop slide boards (slides 02–03) and the Creations 04 field (slide 01), aspect-preserved centred cover crops (owner may reposition).
- **Verified** by visual export (slides 01 and 03): no distortion, descriptor's two-line wrap fits the shifted layout, all copy readable, macro green/sesame texture fills the frame. Next flavour (05 Citrus Ember incl. slide-04 duck placeholder, following the Raspberry tablet pattern) on owner go-ahead.

---

## 47. Stage 5 tablet — 05 Citrus Ember built (2026-12-21)

- Built under the §41 convention (horizontal grouped row at y=15000, x=0/848/1696/2544): `Creation Detail - Tablet Hi-fi — 05 Citrus Ember` slides 01–04, cloned per-slide from the 04 tablet boards (slide 04 cloned from the Raspberry tablet duck board, inheriting its placement/instruction) and extracted to page root before grouping. Approved copy verbatim (descriptor "Bright citrus and a subtle hint of heat unfold against rich dark chocolate.", §20 detailed/tasting notes). **3D flavour:** counters `01–04 / 04` with progress fractions, NEXT disabled only on slide 04; Previous = Matcha Sesame, Next = Smoked Tea Caramel. Single-background pattern, title Section 52. Fills mapped from desktop slide boards (slides 02–03) and the Creations 05 field (slide 01), aspect-preserved centred cover crops.
- **Verified** by visual export (slides 01 and 04): halved pod centred behind the band top with filling visible, descriptor's two-line wrap fits the layout, duck placeholder anchored above the band with instruction clear. Next flavour (06 Smoked Tea Caramel, final tablet flavour) on owner go-ahead.

---

## 48. Stage 5 tablet — 06 Smoked Tea Caramel built; tablet set complete (2026-12-21)

- Built under the §41 convention (horizontal grouped row at y=16200, x=0/848/1696): `Creation Detail - Tablet Hi-fi — 06 Smoked Tea Caramel` slides 01–03, cloned per-slide from the 05 tablet boards and extracted to page root before grouping. Approved copy verbatim (descriptor verified against the Creations desktop hi-fi "06 description" shape, §20 detailed/tasting notes). Photo-only: counters 01–03/03, NEXT disabled on slide 03; Previous = Citrus Ember, **Next unavailable at 06** (muted, no wrap). Single-background pattern, title Section 52. Fills mapped from desktop slide boards (slides 02–03) and the Creations 06 field (slide 01), aspect-preserved centred cover crops.
- **Verified** by visual export (slides 01 and 03): no distortion, all copy fits/readable. Note slide 01's centred portrait crop from the panoramic (2.6:1) photo leaves the halved square at the left frame edge — owner may reposition as with earlier flavours.
- **Tablet set now complete:** 01 slides 01–04 + 02–06 slides 01–03 (19 boards), all grouped horizontally per flavour. Mobile boards (375 wide, image section + content below per Stage 2 pattern) remain as the next Stage 5 step on owner go-ahead.

---

## 49. Owner crop move on 06 tablet Slide 01 — verified (2026-12-21)

- Owner repositioned the Slide 01 photograph on `Creation Detail - Tablet Hi-fi — 06 Smoked Tea Caramel (Slide 01 Main)`: relX −864 → **−535** (relY 0, size 2496×960 unchanged). Verified read-only + export: rect aspect still equals image aspect (2.6, no distortion), stage coverage full, copy/counters untouched.
- **Visual check:** the halved square with its caramel centre is now fully in frame above the band, whole squares centre/right — a clear improvement over the centred crop. Offset recorded as the reference crop for mobile adaptation.

---

## 60. Stage 5 mobile — 03 Passion Fruit Caramel built (2026-12-21)

- Built under the §41 convention (horizontal grouped row at y=19940, x=0/455/910): `Creation Detail - Mobile Hi-fi — 03 Passion Fruit Caramel` slides 01–03, cloned per-slide from the 02 mobile boards and extracted to page root before grouping. Approved copy verbatim (descriptor "Bright, tangy passion fruit meets smooth, golden caramel.", §20 detailed/tasting notes). Photo-only: counters 01–03/03; Previous/Next buttons Pistachio Rose / Matcha Sesame. Single-background pattern, title Card 32. Section spacing set by relative gaps from actual line counts (descriptor 2 lines, detailed 4 lines, list 1 line → tasting label y=874, list y=892, buttons y=932). Fills mapped from desktop slide boards (slides 02–03) and the Creations 03 field (slide 01), centred cover crops.
- **Bug caught on export and fixed:** the detailed-text prefix search again matched the "Detailed description label" shape first (mobile label collision, cf. §57) — full text landed in the label while the body kept Pistachio copy. Fixed by exact shape names on all three boards; Slide 01 re-export verified clean. Future mobile builds must use the exact detailed shape name from the start.
- **Status:** mobile 01 (slides 01–04 + scrolled), 02 and 03 (slides 01–03) complete. Remaining: 04–06 slides 01–03 plus 05 slide 04, on owner go-ahead.

---

## 61. Owner crop/height adjustments on 03 mobile — verified (2026-12-21)

- Owner repositioned Slide 01 photo (relX −310 → **−177**) and Slide 02 photo (relX −232 → **−148**), Slide 03 unchanged (relX −232), and reduced all three boards' height **1080 → 1039** (39px margin below the Previous/Next buttons). Verified read-only + exports of all three: sizes/aspects unchanged (no distortion), stage coverage full, copy/counters/buttons untouched.
- **Visual check:** Slide 01's halved dome with filling is now fully in frame; Slide 02's halved piece and caramel ribbon sit fully in frame at lower left; Slide 03 unchanged. Board height convention going forward: fit to content end + ~39px margin rather than a uniform extended height.

---

## 50. Stage 5 mobile hi-fi — exemplar 01 Raspberry Noir Slide 01 built (2026-12-21)

- Built first per owner instruction ("render 1 slide first"): `Creation Detail - Mobile Hi-fi — 01 Raspberry Noir (Slide 01)` (375×960 board — extended beyond the 812px first viewport per the Stage 2 mobile pattern so scrolling content remains in-frame), grouped with its heading/subheading/footer note. Structure: image section 375×560 (65–75% of first viewport ≈ 69%) with transparent header (deep scrim, cream A2 lockup at 0.36 mobile scale with centred divider, BACK TO CREATIONS) and carousel controls overlaying the image bottom-right on a softened gradient backing; scrolling content below on solid Deep Cocoa (Concept B surface): collection label, terracotta rule, P4 Card Name 32 title, Descriptor 16 flavour line, DETAILED DESCRIPTION label (terracotta) + Inter 13 detailed text, TASTING NOTES label + list, Previous/Next Creation links. No closing CTA; shared footer follows below the board (not drawn).
- **Issue caught on export and fixed:** the controls-backing gradient rects were initially positioned off-board (x=455 on a 375-wide board), leaving counter/PREV/NEXT exposed over the light photo area — repositioned to x=120/w=255 behind the controls and re-export verified readable.
- **Verified** by visual export (two passes): centred cover crop (no distortion), all copy fits the extended board, hierarchy mirrors desktop/tablet colour system.
- **Remaining mobile boards (16):** 01 slides 02–04 (incl. duck placeholder slide 04) and 02–06 slides 01–03, following this exemplar pattern (horizontal grouped rows per flavour), on owner go-ahead.

---

## 51. Mobile exemplar — owner issues addressed (2026-12-21)

- **Spacing:** content breathing room increased on the mobile board (extended height 960 → 1080): larger gaps between collection/rule/title/descriptor/detailed/tasting sections and detailed line-height 1.5 → 1.65. Verified no overlaps and all copy fits within the extended board.
- **Previous/Next as buttons (mobile only):** the scrolling-content text rows were replaced with real button containers — espresso fill, terracotta outline, centred label + creation name with direction arrows (Previous disabled-styled at 01: reduced opacity/muted). This signals tappability distinctly from body copy on mobile. Desktop/tablet keep the handoff-specified minimal text-link strip (no button containers) unchanged.
- **Header centering:** the A2 lockup and BACK TO CREATIONS are now centred on the same axis within the 64px header scrim (lockup relY=14/h=36, BACK centred at 32), computed from actual shape bounds.
- **Verified** by visual export of the mobile board: spacing, button affordance and header alignment all read correctly.

---

## 52. Mobile sticky stage functionality (2026-12-21)

- **Owner-requested behaviour (mobile only):** on scroll, the image section and its controls become `position: sticky` pinned at the top while only the description/content scrolls — accommodating phones with smaller screen heights. Desktop/tablet unchanged (full-bleed overlay, no sticky behaviour).
- **Implementation pattern (for Stage 6/code):** page scrolls normally; the stage (image + header + carousel controls) is `position: sticky; top: 0; z-index` above the content, with height `min(560px, 62dvh)` so the stage scales down on short viewports leaving a usable content window; the content section follows in flow with a solid Deep Cocoa background (`position: relative`, lower z-index) and scrolls through the remaining viewport height. No internal nested scroller and no image shrink animation.
- **Penpot representation:** new board `Creation Detail - Mobile Hi-fi — 01 Raspberry Noir (Slide 01 Scrolled - Sticky)` (375×812 viewport) beside the initial-state board, grouped with its heading: sticky stage 503px tall (62dvh of 812) with re-covered photo, header and controls overlay, content scrolled up beneath it (tasting notes/buttons below the fold). Verified by visual export.
- **Status:** sticky behaviour is template-wide for mobile; remaining mobile boards (01 slides 02–04, 02–06 slides 01–03) will be built in the initial state following the §50/§51 pattern, with the scrolled state documented here rather than duplicated per slide. Final 3D renders for slide 04 remain pending (duck placeholder in use).

---

## 53. Mobile carousel touch targets (2026-12-21)

- **Assessment:** the mobile PREV/NEXT image controls as drawn (11px text in ~18px boxes) are **not large enough as tappable targets** — below Apple's 44pt guideline and WCAG 2.5.8's 24px minimum. The glyph size itself is fine aesthetically; the target *area* is the issue.
- **Fix applied in Penpot spec:** transparent hit-area rectangles (44px high, text-width wide: PREV 80×44, NEXT 116×44, 4px apart) centred on each control on both mobile boards (initial + scrolled/sticky), named as implementation hit areas with no visual fill — export verified visually unchanged. Implementation will give these buttons `min-height: 44px` padding around the existing text.
- **Note for Stage 6:** desktop/tablet text controls (12px in 20px boxes) should likewise receive ≥24px target padding in code, though mouse input is less sensitive than touch.

---

## 54. Stage 5 mobile — Raspberry Noir slides 02–04 built (2026-12-21)

- Built the remaining Raspberry Noir mobile slides following the §50/§51/§52/§53 exemplar (initial state, horizontal grouped row beside Slide 01 at x=910/1365/1820, y=17400): **Slide 02 Additional** (portrait photo cover-cropped 448×560, counter 02/04), **Slide 03 Macro** (cover-cropped 840×560, counter 03/04), **Slide 04 3D rubber-duck placeholder** (contained 380×380 above the content band with instruction below it, counter 04/04, NEXT disabled). Copy stationary/unchanged across slides; 44px touch hit areas inherited from the Slide 01 clone; fills mapped from the desktop slide boards / duck shape. Clones extracted to page root before grouping (per §41 convention).
- **Verified** by visual export of all three slides: portrait Additional crops cleanly, Macro filling/droplet frame the stage, duck anchored with instruction clear of the counter.
- **Status:** Raspberry Noir mobile complete (slides 01–04 + scrolled sticky state). Remaining mobile boards: flavours 02–06 slides 01–03 plus 05 slide 04 (15 boards), on owner go-ahead.

---

## 55. 3D slide gesture arbitration — PREV/NEXT vs rotate/zoom (2026-12-21)

- **Owner concern:** users rotating/scaling the 3D object on slide 04 might accidentally trigger PREV/NEXT. **Resolution (implementation behaviour, per handoff §§3/8):** on the 3D slide, the stage's drag/pinch/wheel gestures are captured by the 3D viewer (rotate / zoom, `touch-action: none` on the canvas) and carousel swipe navigation is disabled for that slide — a rotate drag can never change the slide. PREV/NEXT remain ordinary tap/click buttons in the stage corner, away from the object's centre where rotation drags naturally start; activating them requires a tap, and press-drag-release outside the button does not activate it. Wheel zoom applies only while the pointer is over the 3D canvas (page scroll unaffected elsewhere), and keyboard slide arrows remain available on photo slides.
- This arbitration is implementation behaviour only — no Penpot layout change (controls stay in the stage corner, separated from the centred object; see mobile Slide 04 board).

---

## 56. Mobile Slide 04 instruction/counter spacing — owner move verified (2026-12-21)

- Owner moved the "DRAG TO ROTATE · SCROLL / PINCH TO ZOOM" instruction up on `Creation Detail - Mobile Hi-fi — 01 Raspberry Noir (Slide 04 3D - rubber-duck placeholder)` (relY 482 → **472**). Verified read-only + export: instruction box bottom 484 vs counter top 492 — **8px clear gap, no box overlap** (horizontal ranges overlap but rows are now separated); export shows instruction and `04 / 04` counter on distinct lines with the progress line and PREV/NEXT below. No other changes detected/made.

---

## 57. Stage 5 mobile — 02 Pistachio Rose built (2026-12-21)

- Built under the §41 convention (horizontal grouped row at y=18640, x=0/455/910): `Creation Detail - Mobile Hi-fi — 02 Pistachio Rose` slides 01–03, cloned per-slide from the Raspberry mobile boards and extracted to page root before grouping. Approved copy verbatim (descriptor "Delicate rose notes blend with the buttery richness of pistachio.", §20 detailed/tasting notes). Photo-only: counters 01–03/03, NEXT disabled on slide 03; Previous/Next buttons enabled (Raspberry Noir / Passion Fruit Caramel). Exemplar pattern incl. 44px touch hit areas inherited from clones; fills mapped from desktop slide boards (slides 02–03) and the Creations 02 field (slide 01), centred cover crops.
- **Bug caught on export and fixed:** the prefix search for the detailed text matched the "Detailed description label" shape first (mobile-only label), so the full text landed in the tiny label while the body shape kept Raspberry's copy. Fixed by exact shape names on all three boards (label restored, detailed set) and Slide 01 re-export verified. Future mobile builds must target the exact name `Detailed description (approved verbatim)`.
- **Verified** by visual export (Slide 01; Slides 02–03 same edits applied programmatically). Note Slide 01's centred crop leaves the halved piece at the left frame edge — owner may reposition. Next flavour (03 Passion Fruit Caramel) on owner go-ahead.

---

## 58. Mobile 02 description spacing normalised to Raspberry's rhythm (2026-12-21)

- **Owner flag:** description spacing on 02 mobile boards too wide vs Raspberry Noir. Diagnosis: detailed line-height was already identical on both (Inter 13 / 1.65); the visible difference was the fixed-position void before TASTING NOTES (~44px on 02 vs ~22px on 01) because 02's shorter paragraph (5 lines) ends higher at the same absolute Y positions.
- **Fix applied to all three 02 mobile boards:** Tasting notes label/list and both Previous/Next buttons (rects + texts) shifted up 22px, restoring Raspberry's relative section gaps (detailed→tasting ≈22px, list→buttons preserved). Verified by export of Slide 01.
- **Template lesson:** mobile section positions must be set by relative gaps from actual text line counts per flavour, not cloned absolute Y positions — flavours 03–06 mobile builds will compute spacing from each flavour's rendered line counts (descriptor/detailed/list wraps).

---

## 59. Owner crop moves on 02 mobile Slides 01/03 — verified (2026-12-21)

- Owner repositioned the photographs on `02 Pistachio Rose` mobile Slide 01 (relX −431 → **−327**) and Slide 03 Macro (relX −232 → **−286**); sizes unchanged. Verified read-only + exports: rect aspects still equal image aspects (no distortion), stage coverage full (sub-pixel height rounding only, no visible gap), copy/counters/buttons untouched.
- **Visual check:** Slide 01's halved piece is now fully in frame with its green centre visible above the band (previously cropped at the left edge); Slide 03's macro texture centres with the rose petal visible at lower left. Offsets recorded as reference crops for remaining mobile boards.

---

## 62. Stage 5 mobile — 04 Matcha Sesame built (2026-12-21)

- Built under the §41 convention (horizontal grouped row at y=21240, x=0/455/910): `Creation Detail - Mobile Hi-fi — 04 Matcha Sesame` slides 01–03, cloned per-slide from the 03 mobile boards and extracted to page root before grouping. Approved copy verbatim (descriptor "Earthy matcha meets the warm, nutty depth of toasted sesame.", §20 detailed/tasting notes: Matcha · Toasted Sesame · Earthy · Nutty · Warm). Photo-only: counters 01–03/03; Previous/Next buttons Passion Fruit Caramel / Citrus Ember. Fills mapped from the Creations 04 field (slide 01, `matcha-sesame-2.jpeg`, centred cover 1259×560) and desktop slide boards (slides 02–03, centred 840×560).
- **Spacing from measured line counts (§58 lesson applied from the start):** title 1 line, descriptor 2 lines, detailed **5 lines** (105px, vs 03's 4), tasting list 1 line → tasting label relY 895, buttons relY 953, boards fitted to **375×1060** (content end +39px margin). Exact detailed shape name used from the start — no label collision this time.
- **Carousel state correction:** the 03 source boards carried PREV text at 0.45 opacity inherited from the 01 first-slide clone. On 04, PREV (hit area + text) is enabled on all slides (per desktop pattern for flavours 02–06) and NEXT is dimmed only on slide 03.
- **Verified** by visual export of all three slides: Slide 01's halved piece with green filling frames fully and centrally under the centred crop; Slide 02 top-down composition centred; Slide 03 macro filling fills the frame, NEXT correctly dimmed. Aspects preserved, no distortion, full stage coverage.
- **Status:** mobile 01–04 complete. Remaining: 05 Citrus Ember slides 01–04 (incl. duck placeholder slide 04) and 06 Smoked Tea Caramel slides 01–03 (7 boards), on owner go-ahead.

---

## 63. Owner crop move on 04 mobile Slide 03 — verified (2026-12-21)

- Owner repositioned the Macro photograph on `04 Matcha Sesame` mobile Slide 03 (relX −232 → **−157**, +75px right); size unchanged (840×560). Slides 01 (−442) and 02 (−232) confirmed unchanged. Verified read-only + export: rect aspect still equals image aspect (1.5, no distortion), stage coverage full (sub-pixel rounding only, no visible gap), copy/counters/buttons untouched.
- **Visual check:** the halved dome's curved white-coated edge is now in frame at upper left with the green filling and sesame base centred — the macro reads as a formed piece rather than filling texture edge-to-edge. Offset recorded as the reference crop for this board.

---

## 64. Stage 5 mobile — 05 Citrus Ember built (2026-12-21)

- Built under the §41 convention (horizontal grouped row at y=22561, x=0/455/910/1365): `Creation Detail - Mobile Hi-fi — 05 Citrus Ember` slides 01–04, cloned per-slide from the 04 mobile boards (slides 01–03) and the Raspberry mobile duck board (slide 04, inheriting duck placement/instruction) and extracted to page root before grouping. Approved copy verbatim (descriptor "Bright citrus and a subtle hint of heat unfold against rich dark chocolate.", §20 detailed/tasting notes). **3D flavour:** counters 01–04/04 with progress fractions (40/80/120/160), PREV enabled on all slides, NEXT dimmed only on slide 04; Previous/Next buttons Matcha Sesame / Smoked Tea Caramel. Fills mapped from the Creations 05 field (slide 01, `citrus-ember-1.jpg`, centred cover 895×560) and desktop slide boards (slides 02–03, centred 840×560); rubber-duck placeholder contained on slide 04 as in 01.
- **Spacing from measured line counts:** title 1 line, descriptor 2 lines, detailed 4 lines (84px), tasting list **2 lines** (32px) → tasting label relY 874, buttons relY 948, boards fitted to **375×1055** (content end +39px margin). Exact detailed shape name used from the start.
- **Verified** by visual export of all four slides: Slide 01 halved piece centred with peel visible above; Slide 02 top-down centred; Slide 03 macro filling fills the frame with NEXT correctly still enabled; Slide 04 duck anchored with instruction clear of the `04 / 04` counter and NEXT dimmed. Aspects preserved, no distortion, full stage coverage.
- **Status:** mobile 01–05 complete. Remaining: 06 Smoked Tea Caramel slides 01–03 (3 boards), on owner go-ahead. Final 3D renders for 01/05 slide 04 still pending owner drop-in.

---

## 65. Stage 5 mobile — 06 Smoked Tea Caramel built; mobile set complete (2026-12-21)

- Built under the §41 convention (horizontal grouped row at y=23877, x=0/455/910): `Creation Detail - Mobile Hi-fi — 06 Smoked Tea Caramel` slides 01–03, cloned per-slide from the 05 mobile boards and extracted to page root before grouping. Approved copy verbatim (descriptor "Delicate smoky tea notes intertwine with the deep sweetness of salted caramel.", §20 detailed/tasting notes). Photo-only: counters 01–03/03 with progress fractions (53/107/160), PREV enabled on all slides, NEXT dimmed only on slide 03. Previous button = Citrus Ember (enabled); **Next button unavailable at 06** in the muted exemplar style (fill/stroke/text at 55%, value "(unavailable at 06)"), matching desktop/tablet. Fills mapped from the Creations 06 field (slide 01, `smoked-tea-caramel-1.jpeg` panorama, centred cover 1456×560) and desktop slide boards (slides 02–03, centred 840×560).
- **Spacing from measured line counts:** title 1 line, descriptor 2 lines, detailed 5 lines (105px), tasting list 1 line → tasting label relY 895, buttons relY 953, boards fitted to **375×1060** (content end +39px margin). Exact detailed shape name used from the start.
- **Verified** by visual export of all three slides: Slide 01 piece centred (halved piece at left frame edge under the centred panorama crop — owner may reposition); Slide 02 top-down pieces centred with cup at right edge; Slide 03 macro caramel filling fills the frame, NEXT correctly dimmed, Next Creation button correctly muted/unavailable. Aspects preserved, no distortion.
- **Status:** **mobile hi-fi set complete** — all six flavours (01 slides 01–04 + scrolled-sticky state, 05 slides 01–04 with duck placeholders, 02/03/04/06 slides 01–03). Awaiting owner review/approval of 06 (and the full mobile set); on approval, next is Stage 6 validation/handoff for the `/creations/:slug` route. Final 3D renders for 01/05 slide 04 still pending owner drop-in.

---

## 66. Owner crop moves on 06 mobile (all slides) — verified (2026-12-21)

- Owner repositioned all three photographs on `06 Smoked Tea Caramel` mobile: Slide 01 relX −540 → **−218** (+322 right), Slide 02 relX −232 → **−198** (+34), Slide 03 relX −232 → **−209** (+23); sizes unchanged. Verified read-only + exports of all three: rect aspects still equal image aspects (2.6 / 1.5 / 1.5, no distortion), stage coverage full (sub-pixel rounding only, no visible gap), copy/counters/buttons untouched.
- **Visual check:** Slide 01's halved piece with caramel filling is now fully in frame centre-right with tea leaves at left (previously cropped at the left edge under the centred panorama crop); Slide 02 composition essentially centred with the halved piece fully in frame at lower left; Slide 03 macro drip still lands above the counter line. Offsets recorded as the reference crops for this flavour.

---

## 67. Stage 6 validation & handoff — `/creations/:slug` route (2026-12-21)

- **Owner approved proceeding to Stage 6** after mobile completion (§65) and 06 crop verification (§66). Read-only validation — no Penpot changes made. Full handoff recorded as **Part II** of `cacao-atelier-stage6-validation-handoff.md` (existing file appended; no new stage file created), covering inspected scope, results table, approved inventory (64 hi-fi boards: desktop 23 incl. states, tablet 20, mobile 21), foundations, template/states, responsive layouts (incl. §52 sticky pattern), asset requirements, Vue 3/SCSS + GLB implementation notes, owner-approved deviations from the route handoff, open items, caveats, and the route completion report.
- **Programmatic audit results (all 60 flavour boards):** copy verbatim — **zero mismatches** vs approved desktop reference at every breakpoint (01 verified separately incl. tablet); photos present and undistorted everywhere; no hidden shapes; header (A2 lockup + BACK TO CREATIONS) on all 60 boards; no footer/closing-CTA boards (shared footer correctly not duplicated); mobile 44px hit areas present on all boards; desktop panel opacity audited 0.55 on all desktop mains; state boards verified (loading overlay text, TRY AGAIN failure, unsupported counter 01/03, desktop 3D-state PREV enabled).
- **Contrast computed:** cream/Deep Cocoa 15.35:1, descriptor 12.81, detailed 10.96, terracotta/Deep Cocoa 5.21 — AA pass; terracotta-on-espresso mobile button label **4.26:1** marginal fail for 10px text; 55%-panel over-photo contrast photo-dependent (8.72:1 mid-tone, 3.45:1 pure-white worst case).
- **Defects found (fix approvals requested, §II.10 items 1–2):** (1) mobile PREV text wrongly dimmed at 45% on 9 boards (01 slides 02–04, 02 all, 03 all) and NEXT text undimmed on last slide on 3 boards (01 slide 04, 02/03 slide 03) — inherited from clone sources; desktop/tablet correct; 04/05/06 mobile already correct. (2) button-label contrast option. Cosmetic notes: mobile progress fill 160px vs 144px track on last slides (implement as %), 35 stale title shape names, tablet-01 naming variant.
- **Outstanding non-Penpot items:** final 3D GLB/PNG renders for 01/05 slide 04 (duck placeholders stand in), photo alt texts/accessible names to supply, analytics provider + OG hosting decision, 1200×630 OG images to produce. `/contact`, `/privacy`, shared 404 route remain undesigned; final site-wide Stage 6 follows those routes.

---

## 68. Owner fix — mobile slide 01 PREV dimmed on 04/05/06 (2026-12-21)

- **Owner flag:** PREV not dimmed on slide 01 of 04 Matcha Sesame, 05 Citrus Ember and 06 Smoked Tea Caramel mobile boards. **Rule clarified:** carousel PREV is disabled/dimmed on slide 01 of every flavour (no previous slide; no loop), enabled from slide 02 onward.
- **Fix applied:** on `04/05/06` mobile Slide 01 boards, PREV text + 44px hit rectangle set to 45% opacity and renamed `Carousel PREV control — disabled at first slide` (+ hit area). NEXT untouched (enabled). Verified by export of all three: PREV clearly dimmed vs bright NEXT, matching the existing 01/02/03 mobile slide 01 pattern.
- **Consistency note:** mobile slide 01 PREV is now dimmed on all six flavours. The Stage 6 audit's remaining PREV defects are the inverse case on slides 02+ (01 slides 02–04, 02 all, 03 all still dimmed) — §II.10 item 1 approval still pending. Desktop/tablet slide 01 boards for flavours 02–06 currently show PREV *enabled* (built under the earlier "not first creation" rationale, e.g. desktop 02 shape name) — owner to confirm whether the slide-01-dimmed rule should also apply there before any change.

---

## 69. Stage 6 fix items 1–2 applied — mobile carousel states + button-label contrast (2026-12-21)

- **Owner approved fixing the flagged Stage 6 issues** (§II.10 items 1–2 of the Stage 6 handoff, Part II). Applied in Penpot:
  - **Item 1 — carousel opacities:** PREV undimmed (text + hit area to 100%, renamed "enabled") on mobile boards where it was wrongly dimmed on slides 02+: 01 slides 02/03/04, 02 slides 02/03, 03 slides 02/03 (slide 01 boards keep PREV dimmed per §68). NEXT text dimmed to 45% on last slides where only its hit rectangle was dimmed: 01 slide 04, 02 slide 03, 03 slide 03.
  - **Item 2 — button-label contrast:** enabled mobile Previous/Next button *labels* recoloured terracotta `#C07A5B` (4.26:1 on espresso) → Supporting `#E8D9C8` (option (a) of §II.10) on all 21 mobile boards (34 label shapes incl. 6 on 02/03 initially missed by name-based pass due to stale "disabled at 01" shape names — caught by fill-based sweep; those stale Previous label/value shapes on 02/03 also renamed to their correct enabled names). Unavailable buttons (01 Previous, 06 Next) keep their muted `#D8C9BC` at 55% styling.
- **Verified:** programmatic re-audit of all 21 mobile boards against the full expected matrix (slide-01 PREV dimmed / slides 02+ PREV enabled / last-slide NEXT dimmed / enabled labels `#E8D9C8` / unavailable labels unchanged) — **ALL PASS**; visual exports of 01 slide 04, 02 slide 03, 03 slide 02 confirm PREV bright, NEXT dimmed, cream labels readable against the cream values by size/weight.
- **Still open (unchanged):** desktop/tablet slide-01 PREV remains enabled for flavours 02–06 (§68 question — owner confirmation still needed before applying the dimmed rule there); final 3D assets, alt texts, analytics/OG decisions per §II.10 items 3–6. Stage 6 handoff §II.10 items 1–2 marked resolved.

---

## 70. Slide-01 PREV dimmed rule applied to desktop + tablet (2026-12-21)

- **Owner confirmed** the §68 consistency question: the slide-01 PREV-dimmed rule applies at every breakpoint. **Fix applied:** PREV text set to 45% opacity and renamed `Carousel PREV control — disabled at first slide` on the 10 desktop/tablet slide 01 boards where it was enabled under the earlier "not first creation" rationale — desktop 02/03/04/05/06 mains and tablet 02/03/04/05/06 Slide 01 boards. (01 desktop/tablet slide 01 already dimmed.)
- **Verified:** re-audit of **all 64 hi-fi boards** against the unified rule (slide 01 PREV dimmed / slides 02+ PREV enabled / last-slide NEXT dimmed / otherwise NEXT enabled, parsed from each board's counter) — **ALL PASS**, no skipped boards. Visual exports of desktop 04 Slide 01 and tablet 06 Slide 01 confirm PREV clearly dimmed vs bright NEXT.
- Carousel control states are now consistent template-wide across all breakpoints and flavours. Remaining §II.10 items 3–6 (3D assets, alt texts, analytics/OG hosting, cosmetic layer-name cleanup) unchanged.

---

## 71. Photo alt texts — DRAFT proposed, pending owner approval (2026-12-21)

- **Owner decision in principle:** alt text will be descriptive (one visual sentence per photo, no filenames, no "image of" prefix, visual content only — no ingredient/taste claims beyond what's seen), not filename-based (filenames include meaningless UUIDs in several cases). Draft below prepared by inspecting every source photo; **status: proposed draft, not yet approved** — owner to approve/edit, then recorded as approved implementation data (§II.10 item 4 of the Stage 6 handoff).
- **01 Raspberry Noir** — Main: "Cracked dark chocolate sphere revealing glossy red raspberry filling, a fresh raspberry beside it" · Additional: "Top-down view of two dark chocolate spheres, one cracked open to red filling, surrounded by fresh raspberries" · Macro: "Close-up of glossy red raspberry filling with seeds, oozing from cracked dark chocolate"
- **02 Pistachio Rose** — Main: "Cluster of dark chocolate pieces with one halved to show pale green filling, pistachios and rose petals scattered beside" · Additional: "Top-down view of dark chocolate pieces with one halved to show pale green filling, pistachios and rose petals beside" · Macro: "Close-up of smooth pale green filling with chopped pistachio pieces, a rose petal at the edge"
- **03 Passion Fruit Caramel** — Main: "Halved faceted dark chocolate dome with golden passion fruit filling, beside a halved passion fruit and a caramel ribbon" · Additional: "Top-down view of faceted dark chocolate domes on gold, one halved to show golden filling, a caramel ribbon across" · Macro: "Close-up of golden passion fruit filling with dark seeds, dripping from cracked dark chocolate"
- **04 Matcha Sesame** — Main: "Halved dark chocolate showing green filling over a crumbly base, whole coated pieces behind" · Additional: "Top-down view of three coated chocolate pieces, one halved to reveal green filling" · Macro: "Close-up of green filling and sesame-crumb base inside dark chocolate"
- **05 Citrus Ember** — Main: "Halved dark chocolate with golden citrus filling, orange peel curls behind it" · Additional: "Top-down view of dark chocolate pieces with one halved to show golden filling, orange peel curls scattered above" · Macro: "Close-up of golden citrus filling flecked with zest inside dark chocolate"
- **06 Smoked Tea Caramel** — Main: "Halved square of dark chocolate with flowing caramel filling, loose tea leaves scattered on wood" · Additional: "Top-down view of square dark chocolate pieces, one broken to show caramel, loose tea leaves scattered" · Macro: "Close-up of smooth caramel filling inside dark chocolate, loose tea leaves below"

---

## 72. Photo alt texts APPROVED (2026-12-21)

- **Owner approved:** "use these alt text" — the 18 draft alt texts in §71 are adopted verbatim as the approved alt text for the 18 creation photographs (3 per flavour), closing Stage 6 handoff §II.10 item 4 for photographs. Implementation will store each alt in the corresponding creation data object alongside its image (and switch alt per carousel slide); the 3D slides use accessible names/instructions from the boards (`DRAG TO ROTATE · SCROLL / PINCH TO ZOOM`) rather than photo alt text.

---

## 73. Stage 1 intake — Contact route handoff received (2026-12-22)

- **Owner supplied** `cacao-atelier-handoff-contact-page.md` (route specification approved; visual design not started). Read in full and reconciled against the decision log and Penpot. **No Penpot changes made at this stage.**
- **Penpot state:** no `Contact` page or contact boards exist yet (a `Contact` page was pre-planned, §Stage 0 decisions); `Shared — Header (Proposed)`, `Shared — Footer (Proposed)` components and `Foundations — Interactive States (Proposed)` exist on `Design Foundations` and will be reused (full shared header + mobile nav per handoff §15 — the minimal detail-page header at §461 was a route-specific exception and does not apply here). Form components were deferred to this route's stage (§Stage 4 foundations note) and are new design work within existing tokens.
- **Approved structure/copy received verbatim:** Introduction (`GET IN TOUCH` / "Let's start a conversation." / supporting line), main section (photo left + form right desktop; form first mobile), form heading `Send us an enquiry`, fields Name*/Email*/Enquiry type*/Subject (optional)/Message* (2,000-char counter)/privacy consent* with approved consent + reassurance copy, enquiry options (Custom Chocolate Enquiry / Collaboration / General Question / Other, no preselection, placeholder `Select an enquiry type`), `* Required fields`, email alternative (`Prefer email?` / `Write to us at hello@cacaoatelier.com →`, placeholder address, `mailto:` once confirmed), submit states (SEND ENQUIRY / SENDING…, success/failure/uncertain messages verbatim), FAQ (`GOOD TO KNOW` / "A few things you might be wondering." + 6 approved Q&As, accordion rules), SEO title/meta/canonical, analytics events (no PII). No closing CTA; shared footer immediately after FAQ.
- **Gaps/open items preserved (not silently resolved):** packaging photograph not yet supplied (placeholder frame until then, suggested alt text supplied); contact email + production domain to confirm; field-validation error microcopy and character-counter format not specified in the handoff (to draft for owner approval at Stage 2); privacy reassurance copy must be checked against the actual Privacy Policy before deployment (`/privacy` undesigned); HubSpot configuration, timeout/uncertain handling, spam protection, analytics provider, OG asset/hosting deferred to post-design implementation planning (handoff's "Stage 8" = beyond this project's Stage 0–6 design workflow, terminology noted); provisional: mobile submit-button width, tablet two-column vs stacked, final photo crop.
- **Next step (pending owner go-ahead):** Stage 2 structural wireframes — new Penpot page `Contact`, desktop/tablet/mobile frames plus form-state boards (validation errors, sending, success, failure, uncertain) and FAQ collapsed/expanded, using placeholder photo frame; then Stage 3 visual exploration for form/photo/FAQ treatment (handoff §19 leaves backgrounds, field appearance, button proportions open).

---

## 74. Stage 2 wireframes — Contact built (2026-12-22)

- **Owner approved proceeding to Stage 2.** New Penpot page `Contact` created with structural wireframes in the established Stage 2 style (brand palette, real approved copy, labelled placeholders), each board grouped with its heading/subheading annotations:
  - `Contact — Desktop — 1440×2028`: shared-header placeholder (88px, Creations/Contact nav with Contact current) → Introduction (eyebrow/heading/supporting copy) → main two-column section (photograph placeholder 520×560 left, email alternative beneath it; form right: heading, `* Required fields`, full-width Name / Email address / Enquiry type (placeholder `Select an enquiry type`, no preselection) / Subject (optional) / Message + `0 / 2,000` counter, privacy consent checkbox + copy + reassurance, SEND ENQUIRY button with width-provisional note) → FAQ (heading left, 6-question accordion collapsed with + icons right) → shared-footer placeholder (not redesigned).
  - `Contact — Tablet — 768×2072`: two-column main retained (photo 300 wide + form 340 wide, provisional per handoff §3.2/§12), FAQ stacked heading-over-accordion.
  - `Contact — Mobile — 375×2613`: order intro → form (full-width fields, provisional-width button) → photograph → email alternative → FAQ stacked → footer, per handoff §12.
  - **Six desktop state boards** (clones, row below): Validation Errors (red field borders + DRAFT error microcopy beside fields — Name "Please enter your name.", Email "Please enter your email address.", Enquiry type "Please select an enquiry type.", Message "Please enter a message.", Consent "Please confirm you have read and agree to the Privacy Policy." — **draft, pending owner approval**; an invalid-email-format variant is still to be drafted), Sending (`SENDING…` disabled/muted), Successful Submission (fields hidden/replaced by approved success message, focus/announcement note), Submission Failure (red banner with approved message, input preserved, fields shifted), Uncertain Submission (distinct amber banner, directs to email), FAQ Expanded (Q1 open with approved answer, minus icon, rows shifted).
- **Verified** by visual export of desktop, tablet, mobile, validation, success, failure, uncertain and FAQ-expanded boards. Enquiry-type placeholder text caught sitting on the label/input edge in exports and re-centred inside the input on all 9 boards. Two shift-logic errors in the state clones (FAQ answer position, failure/uncertain FAQ double-shift) caught by position audit and corrected before export.
- **Status:** Stage 2 complete pending owner review. Open for Stage 3: visual exploration of section backgrounds, form-field appearance, submit-button proportions/treatment, photo treatment/crop (asset still to be supplied), FAQ treatment, responsive adaptations (incl. tablet two-column confirmation) per handoff §19; draft validation microcopy approval (incl. email-format variant); email address confirmation.

---

## 75. Stage 2 review — owner decisions + submit-button centring fix (2026-12-22)

- **Owner approvals:** (1) draft validation microcopy (§74) approved as shown — an invalid-email-format variant message remains to be drafted (Stage 3); (2) tablet two-column main layout **kept** (provisional status removed); (3) owner will supply the packaging photograph (placeholder remains until then).
- **Fix applied — submit-button text vertical centring:** label re-centred by actual rendered label height against its button rect on all 9 Contact boards (desktop/state offset 16→20px in the 56px button; tablet/mobile 15→17px in the 52px buttons; FAQ-state 19px). Verified by re-export of the desktop board — SEND ENQUIRY now optically centred.
- **Header/footer artwork (owner question):** the Stage 2 header/footer are labelled text placeholders for structure only. Stage 4 hi-fi will replace them with the actual shared artwork as on previous routes — A2 Horizontal Lockup in the header (existing `Logo — A2 Horizontal Lockup` component / recreated at breakpoint scale) and the A5 seal in the deep-cocoa footer — not redesigned for Contact and not duplicated as new components.

---

## 76. Invalid-email-format validation message approved (2026-12-22)

- **Owner supplied** the invalid-format variant wording: "Please enter a valid email address" — adopted as **"Please enter a valid email address."** (final period added for consistency with the approved empty-field set in §75; owner to flag if unwelcome). Validation microcopy set is now complete: empty-field messages (§75) + this format variant, used when the email field is non-empty but malformed (the board shows the empty-field message; the variant is noted in the validation board's subheading, updated from "DRAFT" to "Approved").

---

## 77. Stage 3 visual exploration — Contact concepts built (2026-12-22)

- **Owner approved proceeding to Stage 3.** New Penpot page `Visual Exploration — Contact` created (page title + conformance subtitle: same Stage 2 structure and approved copy in all concepts, shared header/footer unchanged, photo placeholder pending owner supply, tablet/mobile to follow the selected concept at Stages 4–5). Three desktop concept boards (1440×2028, stacked with heading + note each, following the Creation Detail exploration precedent), all "(Proposed)" pending owner selection:
  - **Concept A — Editorial Ivory:** ivory throughout, rose `#E8D5D0` FAQ band, underline-only form fields (ivory fill, bottom rule per field), solid espresso submit. Calm continuity with Home/Creations ivory grounds.
  - **Concept B — Deep Cocoa Drama:** deep-cocoa main-section band (photograph + form + email on `#241509`, espresso inputs with cream/supporting text, dark-terracotta `#9E5A38` submit for AA cream contrast) between ivory introduction and FAQ; echoes Creation Detail Concept B.
  - **Concept C — Rose Atelier:** rose main + FAQ grounds, ivory form card (sharp corners, hairline stroke) with boxed white inputs, outline espresso submit; echoes the /creations Rose Atelier page.
- **Build note:** Penpot blocks cross-page board moves, so concepts were first restyled on staging clones, then recreated leaf-by-leaf on the exploration page from the serialised Stage 2 desktop shapes (the project's established workaround); staging clones on `Contact` were deleted after. Concept A photo-placeholder label recoloured for legibility on its light fill.
- **Verified** by visual export of all three concepts: A underline fields read clean and editorial; B dark section is high-drama with all form text legible and email link in terracotta on cocoa; C rose/card/outline-button composition holds together. Shared header/footer identical (unchanged) in all three, per the conformance note.
- **Status:** Stage 3 complete pending owner selection (single concept or an approved mix). On selection: Stage 4 desktop hi-fi on the `Contact` page (real shared header/footer artwork, photo placeholder until owner supply), then Stage 5 tablet/mobile preserving the approved tablet two-column layout (§75).

---

## 78. Stage 3 selection — Concept C Rose Atelier, FAQ on ivory (2026-12-22)

- **Owner selected Concept C — Rose Atelier**, with one amendment: **the FAQ section is ivory** (not rose). Applied on the exploration board: rose FAQ band removed (FAQ now sits on the board's ivory ground), FAQ dividers recoloured to Ivory Field Stroke `#D9CDBB`, board and heading renamed "(Selected)", concept note amended. Verified by export: rose main section (photo + ivory form card + outline submit) flows into ivory FAQ, then the shared deep-cocoa footer placeholder.
- **Selected direction summary:** ivory introduction; rose `#E8D5D0` main section with ivory form card (sharp corners, hairline), boxed white inputs, outline espresso SEND ENQUIRY; email alternative beneath the photograph on rose; ivory FAQ; shared header/footer unchanged. Concepts A/B remain on the exploration page as unselected references.
- **Next step (pending owner go-ahead):** Stage 4 desktop hi-fi on the `Contact` page — real shared header/footer artwork (A2/A5), photograph placeholder until owner supply, form states carried from Stage 2 wireframes restyled to Concept C; then Stage 5 tablet (two-column kept, §75) and mobile (form-first order).

---

## 79. Stage 4 — Contact desktop hi-fi built (2026-12-22)

- **Built** `Contact — Desktop Hi-fi` (1440×2028) on the `Contact` page below the Stage 2 boards, grouped with its headings: cloned from the Stage 2 desktop wireframe, Concept C selected treatment applied (rose main-section band, ivory form card, boxed white inputs, outline espresso SEND ENQUIRY with centred label, photo placeholder in Rose Image `#D8C0BC`), intro/form heading sizes set to foundation tokens (Section 52 / Card 32), wireframe annotation notes removed (submit-width note, email placeholder note — the placeholder *address* itself remains pending confirmation).
- **Real shared artwork:** Stage 2 header/footer placeholders replaced with instances of the actual `Shared — Header (Proposed)` (1440×88, A2 lockup + Creations/Contact nav) and `Shared — Footer (Proposed)` (1440×280, A5 seal + motto + nav + small print) components, placed flush at board top/bottom. Components used as-is (not duplicated/redesigned; footer small print still carries its existing "(wording proposed)" from the homepage stage).
- **Verified** by visual export: real header/footer render correctly inside the board; a layer-order bug (form card inserted below the rose band and thus hidden) was caught by audit and fixed (card raised above band, below form elements), re-export confirms the ivory card on rose. FAQ on ivory per §78.
- **Status:** Stage 4 main board complete pending owner review. Form-state hi-fi boards (validation/sending/success/failure/uncertain/FAQ-expanded, restyled to Concept C) are the next build step on owner go-ahead; photograph placeholder stands in until owner supply (§75).

---

## 80. Desktop hi-fi photo area enlarged (owner adjustment, 2026-12-22)

- **Owner feedback:** expected the photograph to cover more of its column's full height/width on `Contact — Desktop Hi-fi`, while keeping the email block below it (not full-bleed to the section bottom). **Applied:** photo placeholder height **560 → 688px** (520 wide, relY 392–1080, spanning alongside the form down to the consent area), placeholder labels re-centred in the taller area, email alternative block shifted down beneath it (heading relY 1104, link relY 1132; card bottom 1212 unchanged). Verified by re-export: photo now fills the left column substantially with the email block preserved below on the rose ground. When the real photograph is supplied it will cover-crop into this 520×688 area (implementation `object-fit: cover`); owner may fine-tune the rect.

---

## 81. Desktop hi-fi main section — 50/50 full-bleed split (owner proposal applied, 2026-12-22)

- **Owner proposed:** image and form 50/50, remove the paddings. **Applied to `Contact — Desktop Hi-fi` main section:** photograph now occupies the flush left half (**720×780** at rel (0,360) — full width from the page edge to centre, top of the rose band down to the email strip); ivory form card occupies the flush right half (**720×876** at rel (720,360)); no page margins or inter-column gap within the main section (margins retained for intro/FAQ/header/footer). Form elements shifted/widened into the new half (fields at relX 744, width 672; right-aligned note/counter on the new inner right edge; chevron re-pinned). Email alternative retained at the bottom of the photo column on the rose ground (heading relY 1156, link relY 1182, inset 48) per the §80 constraint that the photo not cover the entire bottom. Verified by re-export: clean split-screen with the card seam aligned to the photo edge.

---

## 82. Desktop photograph received + tablet hi-fi built (2026-12-22)

- **Owner supplied the photograph:** `cacao-atelier-box-hands-portrait-2.jpeg` (720×780) placed as the fill of the desktop photo rect (720×780, aspect-exact, placeholder labels removed). Verified by read-back + export: gloved hand placing a bonbon into the Cacao Atelier box with the flavour menu card at lower left — matches the handoff §4.1 direction. Suggested alt text (§4.3) to refine at implementation.
- **Tablet hi-fi built** `Contact — Tablet Hi-fi — 768×1987` on the `Contact` page (grouped with headings): Concept C at tablet scale with the desktop-proven mechanics — recreated shared header artwork at tablet scale (72px, A2 lockup + nav, leaf-by-leaf from `Home — Header — Tablet v1` shapes incl. path commands, the established cross-page workaround) and recreated tablet footer (Cocoa ground, A5 seal centred); intro at 48px margins; **50/50 full-bleed main split retained** per §81 (photo left 384 wide in a clipping sub-board, cover-cropped from the desktop photo at 642×695 centred; email strip at its bottom; ivory form card right with 336-wide fields, consent, centred outline SEND ENQUIRY); FAQ stacked full-width on ivory; footer.
- **Verified** by visual export of tablet board and re-export of desktop board with the real photo. Tablet submit label centred by measured height (+2px correction). Remaining Stage 5: mobile hi-fi (form-first order) on owner go-ahead.

---

## 83. Tablet footer fixes — seal/motto spacing + Contact accent (2026-12-22)

- **Owner flags on `Contact — Tablet Hi-fi`:** (1) add space between footer logo (A5 seal) and "The unexpected is worth tasting." — recreated tablet footer had only a 5px gap (seal bottom 115 → motto 120 in reference coordinates); (2) terracotta accent line under "Contact" not centred and too long (96px wide centred on the whole nav row).
- **Fixes applied:** motto/nav/rule/small-print shifted down 20px (seal→motto gap now 25px), footer ground height 260→280 and board height 1987→2007 (board renamed `768×2007`); accent rule resized 96→**48px** and centred under the Contact item (rule centre 380 = Contact text-box centre 380). An initial name-based move accidentally caught the identically-named *header* nav texts; caught by position audit and repaired by board zone (header nav restored to relY 24, footer nav at relY 1907) before export.
- **Verified** by position audit (header nav relY 24; footer nav relY 1907; rule 356–404 centred on Contact 330–430 box centre) and visual export: seal breathes above the motto, short terracotta accent sits centred under "Contact" only, header intact.

---

## 84. Mobile hi-fi built; owner tablet spacing adjustment verified (2026-12-22)

- **Owner adjustment verified (read-back):** tablet footer seal→motto gap reduced 25 → **19px** (motto relY 1861; accent rule moved up with the nav) — accepted as-is.
- **Mobile hi-fi built** `Contact — Mobile Hi-fi — 375×2614` on the `Contact` page (grouped with headings): recreated mobile shared header (64px, A2 lockup + hamburger, leaf-by-leaf from `Home — Header — Mobile v1`) and mobile footer (300px Cocoa, A5 seal/motto/nav/small print from `Home — Footer — Mobile v1`, incl. path commands); ivory introduction; rose main band in mobile order — **form first** on its ivory card (fields full-width inside the card, centred outline SEND ENQUIRY), then the photograph full-width at its exact source aspect (375×406, 12:13, clipping board, no crop distortion), then the email alternative on rose; ivory FAQ stacked with 76px accordion rows.
- **Verified** by visual export: header/footer artwork renders correctly at mobile scale, form-first order holds, photo shows the full box + menu card, consent/reassurance fit the card, FAQ questions wrap cleanly with plus targets clear. Submit label centred by measured height.

---

## 85. Mobile spacing adjustments — owner moves verified (2026-12-22)

- **Owner tightened mobile spacing; verified read-back + export:** intro heading→supporting gap reduced (supporting relY 214→183; heading is a single 37px line), supporting→band gap 62→31px (band relY 314→283); the whole form/photo/email block shifted up 31px with internal field spacing unchanged (82px field step, button centring preserved at 17px offset); FAQ block pulled up (eyebrow relY 1642→1611, heading→accordion gap tightened, rows still on a 76px step); footer block shifted up 83px with all recreated artwork shapes moving together (seal/motto/nav/rule/small-print internal spacing preserved). No overlaps; export confirms clean composition throughout. (Intro heading/supporting shapes now carry their text as layer names — Penpot's rename-on-edit behaviour, cosmetic only.)
- **Board trim (assistant fix):** footer bottom landed at relY 2531 while the board remained 2614 tall, leaving an 83px ivory tail below the cocoa footer. Board resized to **375×2531** and renamed accordingly, footer bottom now flush with the board end as on desktop/tablet.

---

## 86. Stage 6 validation & handoff — `/contact` route (2026-12-22)

- **Owner approved proceeding to Stage 6.** Read-only validation — no Penpot changes made. Full handoff recorded as **Part III** of `cacao-atelier-stage6-validation-handoff.md`: inspected scope, results table, approved inventory (desktop/tablet/mobile hi-fi + Stage 2 wireframes/states), foundations and new form components, responsive layouts, asset requirements, Vue 3/SCSS + HubSpot implementation notes, owner-approved deviations, open items, caveats, and route completion report.
- **Audit results:** all approved copy present verbatim on all three hi-fi boards (zero missing strings); owner photo aspects verified at all breakpoints (desktop 720×780 exact, tablet/mobile cover-crops at source aspect in clipping boards); mobile order verified by position (card 299 < photo 1087 < email 1509 < FAQ 1611); desktop real component instances confirmed; tablet/mobile header/footer recreations verified by export; form-state wireframe texts verified (approved validation set incl. invalid-format variant, sending/success/failure/uncertain messages, FAQ Q1 answer). Contrast computed for 12 pairs: all AA pass **except** email link dark-terracotta on rose (**3.74:1**).
- **Fixes flagged (§III.9 items 1–2):** (1) email link on rose fails AA — recommended Espresso underlined (10.24:1); (2) hi-fi form-state boards not yet built (wireframe-only). Also noted: 20px consent checkbox needs ≥44px label-row hit area in code; final alt-text wording, email address/domain confirmation, Privacy Policy verification, and HubSpot/analytics/OG implementation planning remain outstanding per the handoff.
- **Status:** Contact design implementation-ready subject to §III.9 items 1–2. Remaining routes: `/privacy` and shared 404, then final site-wide Stage 6.

---

## 87. Email-link contrast fixed + tablet hi-fi form states built (2026-12-22)

- **Owner approved the §III.9/§86 fixes, tablet states first.** (1) **Email-link contrast:** `Email alternative link` recoloured dark-terracotta → **Espresso `#3B2417` underlined** on all three hi-fi mains (desktop/tablet/mobile), resolving the 3.74:1-on-rose failure (Espresso on Rose = 10.24:1). Verified by read-back (fill + underline decoration) and exports. (2) **Tablet hi-fi state boards built** by cloning `Contact — Tablet Hi-fi` (row below mobile hi-fi, grouped with headings): Validation Errors (approved empty-field microcopy beside fields with red borders, fields cumulatively shifted +90px, card/band/board grown to 2097), Sending (`SENDING…` at 55% opacity), Successful Submission (form fields hidden, approved confirmation message in card), Submission Failure (red banner, fields shifted +72, board 2079), Uncertain Submission (amber banner, board 2079), FAQ Expanded (Q1 answer inserted, minus icon, rows shifted +76, board 2083).
- **Verified** by visual export of validation, failure and FAQ-expanded boards: error placement/spacing clean with no overlaps (consent error wraps above the shifted button), banners legible in-card, FAQ answer sits under Q1 with rows re-spaced below. Sending/success/uncertain follow the same cloned mechanics (uncertain banner mirrors failure geometry).
- **Status:** §III.9 items 1–2 closed for tablet. Remaining on owner go-ahead: desktop + mobile hi-fi state boards (same mechanics), then the route is fully implementation-ready; `/privacy` + shared 404 routes still to design before final site-wide Stage 6.

---

## 88. Owner position adjustments on tablet Success/Failure states — verified (2026-12-22)

- **Successful Submission board:** owner moved the confirmation message down (relY 360 → **395**; shape renamed by Penpot to its text content on edit). Heading bottom relY 380 → message top 395 (15px gap, previously overlapping the heading zone), message bottom 491 → behaviour note at 510. No overlaps; export clean.
- **Submission Failure board:** owner vertically centred the banner text in its banner (banner relY 404–468; text relY **418–454** = 14px padding top and bottom, was 412/8px top). Export confirms optical centring. No other positions changed on either board.

---

## 89. Desktop hi-fi form-state boards built (2026-12-22)

- **Built** six desktop state boards by cloning `Contact — Desktop Hi-fi` (real header/footer component instances clone and render correctly), row below the tablet states, grouped with headings: Validation Errors (2118 tall; approved microcopy with red borders, cumulative +18px field shifts, card/band/board grown), Sending (`SENDING…` at 55%), Successful Submission (fields hidden, approved message at relY 452 below the form heading with behaviour note), Submission Failure (2100; red banner with text pre-centred by measured height per §88 learning), Uncertain Submission (2100; amber banner likewise), FAQ Expanded (2112; Q1 answer inserted, minus icon, rows shifted +84).
- **Verified** by visual export of validation, failure and success boards: error messages sit cleanly under fields with the consent error above the shifted button, banner text optically centred, success message clear of the heading, email link Espresso-underlined on all. Sending/uncertain/FAQ follow the identical cloned mechanics verified on tablet (§87).

---

## 90. Uncertain-banner centring verified + enquiry-type placeholder centred (2026-12-22)

- **Owner adjustment verified — Desktop Uncertain Submission:** banner text (`We couldn't confirm whether your enquiry was received…`, single line at desktop width) now at relY 466–484 within the 440–508 banner = **26px top / 24px bottom padding**, vertically centred (shape renamed to its text content on edit). Export confirms optical centring.
- **Fix applied — enquiry-type placeholder centring:** placeholder text (and chevron) re-centred by measured height against the input box on **all 24 boards** carrying the field (desktop/tablet/mobile mains, wireframes and all hi-fi states; offsets were uniformly 14px, now 17–18px in the 52px desktop inputs and 15px in the 48px tablet/mobile inputs). Owner named desktop/tablet; the identical measured fix was applied to mobile/states for consistency. Verified by re-export of the desktop main — "Select an enquiry type" now sits mid-box.
- **Status:** hi-fi states complete for desktop + tablet. Remaining on owner go-ahead: mobile hi-fi state boards, after which Contact is fully implementation-ready (subject to §III.9 items 3–7 implementation-stage confirmations).
- **Status:** Stage 5 responsive set complete for the main layouts (desktop + tablet + mobile hi-fi). Remaining Contact builds on owner go-ahead: hi-fi form-state boards (validation/sending/success/failure/uncertain/FAQ-expanded) at desktop, then Stage 6 validation/handoff for the route.

---

## 91. Mobile hi-fi form-state boards built (2026-12-22)

- **Built** six mobile state boards by cloning `Contact — Mobile Hi-fi — 375×2531` (owner-tightened §85 geometry as base), row below the desktop states, grouped with headings: Validation Errors (2621 tall; approved microcopy with cumulative +18px field shifts, card/band/board grown +90, photograph/email re-pinned below the grown card at the original 16px gaps), Sending (`SENDING…` at 55%), Successful Submission (fields hidden, confirmation message in card), Submission Failure (2603; banner inserted above the first field with centred text, all below shifted +72), Uncertain Submission (2603; amber banner likewise), FAQ Expanded (2671; Q1 answer inserted with rows shifted +140).
- **Verified** by visual export of validation, failure and FAQ-expanded boards: error messages fit the 311px field width without overlaps (consent error wraps cleanly above the shifted button), photo/email re-pin correctly below the grown card in validation, failure banner text centred, FAQ answer fully visible between Q1 and Q2.
- **Status:** hi-fi form states now complete at all three breakpoints (desktop §89, tablet §87, mobile here), closing Stage 6 §III.9 item 2. The Contact route is implementation-ready subject only to the implementation-stage confirmations (§III.9 items 3–7: final alt wording, email/domain, Privacy Policy verification, HubSpot/analytics/OG planning). Remaining routes before final site-wide Stage 6: `/privacy` and shared 404.

---

## 92. Page layout fix — mobile state row moved below desktop states (2026-12-22)

- **Owner flag:** mobile boards were on top of desktop boards on the `Contact` page. Cause: the mobile hi-fi state row was placed at y=12086 (height ~2671, bottom ~14757) overlapping the desktop hi-fi state row at y=14271 across x=0–2480.
- **Fix applied:** all six `Contact Mobile State … + headings` groups moved down 4447px (boards now at y=16533, below the desktop states row bottom 16389). A page-wide top-level overlap audit then also flagged the Stage 2 desktop/tablet wireframe *heading text boxes* (1500/1700px wide, extending past the 1440 board into the tablet group) — trimmed both to 1440 (glyphs unaffected, no wrapping change). **Re-audit: no overlaps among any top-level groups/boards on the page.** Mobile validation board re-exported intact after the move.

---

## 93. Stage 1 intake — Privacy route handoff received (2026-12-26)

- **Owner supplied** `cacao-atelier-privacy-route-design-handoff.md` (content + primary layout decisions approved; §9 full policy copy verbatim baseline, §11 deliverables, §12 review checklist). Read in full and reconciled against the revised design handoff, the design plan, this log (§§86–92), the Contact handoff §6.6, Stage 6 Part III, and Penpot. **No Penpot changes made at this stage.**
- **Penpot state:** no `Privacy` page or privacy boards exist yet (11 pages: Home, Logo Exploration, Wireframe Kit, Visual Exploration — Home, Design Foundations, Creations, Visual Exploration — Creations, Creation Detail, Visual Exploration — Creation Detail, Contact, Visual Exploration — Contact). Foundations verified in-file: 14 library colours (all §2 values present, incl. Deep Cocoa `#241509`, Ivory `#F5EEE2`, Espresso `#3B2417`, Cocoa `#4A2E1E`, Muted on Light `#6B584A`, Supporting on Dark `#E8D9C8`, Terracotta `#C07A5B`, Ivory Field Stroke `#D9CDBB`), 10 typographies (Cormorant Garamond + Inter), spacing/grid board confirming **96px desktop margins / 1248 content width**, and `Shared — Header (Proposed)` (1440×88) / `Shared — Footer (Proposed)` (1440×280, Privacy in footer nav) components to reuse unchanged, as on Contact.
- **Approved structure/copy received verbatim:** Deep Cocoa introduction (eyebrow `CACAO ATELIER / PRIVACY`, H1 `Privacy Policy`, supporting sentence, `Last updated: [Date]`) → Warm Ivory document area → shared footer (no closing CTA). Desktop: sticky `On this page` contents (240px) + 64px gap + document column (760–800px), 15 numbered sections (01 Introduction … 15 About This Policy) with subsections 2.1–2.3 and 7.1–7.3, 7 enumerated lists, §06 muted distinct disclaimer (divider, no warning card), `Back to top ↑`. Mobile: sticky collapsed `On this page` control with opaque overlay dropdown (50–60vh, independently scrollable, outside-tap/Escape/select closes, not pushed-down), per §3.4. Full §9 copy incl. GitHub Pages/IP-log disclosure + GitHub Privacy Statement link, Philippine DPA 2012 (RA 10173) framing, 8 rights, NPC link, `privacy@cacaoatelier.com` (illustrative, not operational), hypothetical-vs-actual distinctions (§8.1: demonstrative form, no provider/analytics currently connected, six-month retention hypothetical-only).
- **Reconciliation vs Contact (Stage 6 §III.9 item 5 now closable in substance):** field lists align — Privacy §§02.1/04 list Name, Email address, Enquiry type, Subject, Message, matching the Contact form (Subject optional there; policy list carries no optional marker). **Two deployment-level divergences preserved, not silently resolved:** (1) Contact consent/reassurance copy ("only be used to respond to your enquiry") is narrower than Privacy §03's five purposes and multiple lawful bases — reassurance wording must be reverified/adjusted at implementation planning (§III.9 item 5 stays open until then, but the policy text it must be checked against now exists); (2) Privacy §§04–06/15 state the current form is demonstrative, transmits/stores nothing, with no provider or analytics connected — if Contact is implemented live via HubSpot/analytics per Part III §III.7, those Privacy statements (and §08) must be updated before deployment; design-stage both routes stand as approved.
- **Gaps/conflicts flagged for Stage 2 gate (not resolved here):** (1) **Workflow:** handoff status/§11 ask for hi-fi directly, but the design plan gates Stage 2 wireframes → Stage 3 → Stage 4 hi-fi; owner confirmation needed whether to follow the staged route as on prior routes (assistant recommendation: wireframe first — tablet geometry and desktop proportions below are unresolved and cheap to fix in wireframe, expensive in ~7000px-tall hi-fi copy boards) or waive to hi-fi. (2) **Desktop proportions:** sidebar 240 + gap 64 + document 760–800 = 1064–1104 ≠ approved 1248 content width (96px margins); 944px document would breach §5 comfortable line length — wireframe to propose a measured resolution (e.g. 800 document with the 144px remainder absorbed right/centred) for owner approval. (3) **Tablet (§3.3 deliberately open):** 672 content width cannot hold 240 sidebar + 64 gap + readable column (368 left) — wireframe to propose compact-nav options vs single-column. (4) **Active-section treatment** expressly open (§§1/4/12): terracotta marker is preferred-not-locked and §10 forbids colour-alone identification; terracotta *text* at nav size also risks AA (lighter than the 4.58:1 dark-terracotta) — direction to test in hi-fi: marker bar + weight/colour change. (5) `Last updated: [Date]` placeholder — no date invented; boards will carry the literal placeholder until owner supplies the date at implementation. (6) No SEO/meta/canonical/OG or analytics-event spec in this handoff (unlike Contact §§16–17) — to propose at Stage 6 (`Privacy Policy | Cacao Atelier` pattern) for owner confirmation, not assumed. (7) Email addresses in §11/§14 presented bold in the copy baseline; whether they render as `mailto:` links at implementation is an open note (address stated non-operational). (8) Board height: full verbatim copy makes single tall boards per breakpoint (desktop est. ~7000px+, mobile far taller) — verification will combine programmatic verbatim audit with per-section exports.
- **Next step (pending owner go-ahead):** Stage 2 wireframes on a new Penpot page `Privacy` — desktop/tablet/mobile mains (full §9 copy in place, sticky sidebar/control + mobile dropdown-collapsed and dropdown-open states, desktop + mobile active-section indications) with the proportion/tablet resolutions proposed for approval at the Stage 2 gate; Stage 3 only if a genuine visual-treatment choice emerges (foundations otherwise appear to cover this route), then Stages 4–5 hi-fi and route Stage 6.

---

## 94. Stage 1 decisions + Stage 2 wireframes — Privacy built (2026-12-26)

- **Owner decisions on the §93 flags:** (1) **Workflow:** staged route confirmed — wireframe → visual exploration → hi-fi (handoff's "ready for hi-fi" status line does not skip gates). (2) **Desktop proportions:** follow approved content width **1248 at 96px margins** — sidebar 240 + gap 64 + document **944** adopted for the wireframe (line-length trade-off visible in the export for the gate; §5 comfort to be revisited in hi-fi if owner prefers). (3) **Tablet:** single column (mobile pattern) if text would be too narrow beside a sidebar — **decision deferred to owner review of this wireframe**; wireframe shows the single-column proposal, with the rejected two-column arithmetic (672 content − 240 sidebar − 64 gap = 368px text) stated in its subheading. (4) **Active-section treatment:** apply whatever ensures AA contrast/accessibility; exact styling to be decided by owner **when seen in hi-fi** — wireframe active treatments (terracotta marker + semibold Deep Cocoa desktop; marker + current-section label in the mobile control) demonstrate mechanism only and are not locked. (5) **`[Date]` replaced with the actual date: `26 December 2026`** (long-form editorial format; implementation must set the then-actual publication date if launch differs).
- **Handoff prescription level (owner Q1):** the handoff *does* prescribe layout + colour per zone — Deep Cocoa intro / Warm Ivory document (§3.1), desktop grid proportions (§3.2), mobile control/dropdown behaviour in detail (§3.4), typography family assignment (§5), muted divider-only §15 (§6.1) — but not element-level hi-fi treatment (sizes, spacing rhythm, divider/list/link styling, intro internal spacing, active treatment expressly open, tablet expressly open). Stage 3 will therefore explore *treatments within the locked structure/colours*, not alternative structures.
- **Built** on new Penpot page `Privacy` (full §9 copy in place, bold lead-ins as semibold ranges, inline links underlined, shared header/footer as labelled placeholders, boards grouped with headings, columns desktop x0 / tablet x1560 / mobile x2448): `Privacy — Desktop Wireframe — 1440×9353` (sticky sidebar, §01 initially active), `Privacy — Tablet Wireframe — 768×9869` (single column, sticky compact control), `Privacy — Mobile Wireframe — 375×14215` (single column, sticky control), plus three state boards cloned below their mains: Desktop Active Section 07 (marker moved, §07 semibold Deep Cocoa, §01 muted), Mobile Active Section 07 (control label shows current section), Mobile Dropdown Open (opaque ivory panel, hairline stroke no shadow, 372px ≈55vh clipping board with all 15 items at 44px rows, §09 clipped at panel edge, scroll hint). All boards reflowed to actual text heights after build (desktop 10249→9353, tablet 10735→9869, mobile 15753→14215); post-reflow overlap audits clean and top-level group positions disjoint. (First desktop build's tool response timed out at the gateway but completed and saved server-side; verified by read-back before continuing.)
- **Verified** by full-board exports (desktop/tablet/mobile-active structure), a mid-document list crop (bold lead-in + bullet render correctly; wrapped lines currently flush to the bullet edge — hanging-indent refinement noted for hi-fi), the dropdown-panel crop, and read-backs (date present, §15/NPC/back-to-top present, desktop nav07 600/`#241509` + marker visible + old §01 marker hidden, mobile control label updated). Full programmatic verbatim audit deferred to route Stage 6, as on prior routes.
- **Status:** Stage 2 complete pending owner review. Gate decisions needed: (a) tablet single-column (as drawn) vs compact-sidebar alternative; (b) desktop 944px document line length acceptable vs rebalancing sidebar/gap/document within the same 1248; (c) go-ahead to Stage 3 treatment exploration (intro composition, document type scale/rhythm, divider/list/link styling, mobile dropdown styling, active-treatment candidates for hi-fi).

---

## 95. Stage 2 gate decisions — tablet single-column confirmed; desktop rebalanced narrower (2026-12-26)

- **Tablet (gate a): owner confirmed single column is better.** The §94 tablet wireframe stands as drawn (672px text column, sticky compact control); the compact-sidebar alternative is dropped.
- **Desktop (gate b): owner approved shortening the document lines, suggesting the `On this page` text size be increased so the right column narrows.** Applied on both desktop boards (main + Active Section 07 state) within the unchanged 1248 content width at 96px margins: **nav items 14 → 16px** (label 13 → 14px, sticky note 11 → 12px, all titles now one line in the wider column), **sidebar 240 → 352, gap 64 → 96, document 944 → 800** (document x relY 400 → 544; the handoff §3.2 target width, ≈89 chars/line at 18px Inter). Boards reflowed to actual heights after the resize (a first pass was interrupted by a gateway timeout and a stale-fixed-height issue; corrected by re-enabling auto-height and re-reflowing — no design content lost): **9353 → 10137px** on both boards, renamed accordingly, desktop subheading annotation updated. Verified by overlap audit (none), full-board export (narrower column, larger nav) and crops (nav §07 one line at 16px; §01 body wraps cleanly at 800px with no overflow). Mobile/tablet untouched (single-column controls already at 14px).
- **Status:** Stage 2 gate decisions closed. Remaining for Stage 3 go-ahead: treatment exploration within the locked structure (intro composition/spacing, document type scale and rhythm at the new 800px measure, divider/list/link styling incl. hanging indents, tablet/mobile dropdown styling, active-treatment candidates for owner selection in hi-fi per §94).

---

## 96. Last-updated font size 13 → 16 — verified + completed on state boards (2026-12-26)

- **Owner change:** `Last updated: 26 December 2026` font size 13 → **16** "on all views". **Audit of all 6 Privacy boards found the 3 mains (desktop/tablet/mobile) at 16px but the 3 state clones (Desktop Active, Mobile Active, Mobile Dropdown Open) still at 13px** — completed on the state boards to match the stated all-views intent (precedent §90), then re-audited: **all 6 boards now read 16px Inter, height 24px, one line**.
- **Fit verified:** the +4px height is absorbed by intro bottom padding (desktop 64 → 60px below the date; tablet/mobile 48 → 44px) with no position shifts and no overflow beyond the Deep Cocoa intro band on any board. Desktop date crop export confirms a single clean line (cream glyphs faint on the exporter's white ground; on the board's Deep Cocoa ground the Supporting-on-Dark colour is unchanged).

---

## 97. Dropdown scrollbar assumption confirmed + tablet state boards built (2026-12-26)

- **Owner query (mobile dropdown):** assumed a scrollbar inside the dropdown list when scrolling — **confirmed**: implementation (§3.4) is a native independently-scrollable region (`overflow-y: auto`); scrollbar visibility is platform-dependent (visible in desktop-class browsers, overlay/transient or hidden on touch) and must not be custom-drawn. To communicate this on the static board, a **scrollbar track + thumb annotation** was added inside both dropdown panels (named `… ANNOTATION (native scroll in code)`): mobile thumb ≈56% of track (8–9 of 15 rows visible per 372px panel), tablet ≈85% (560px panel) — proportions match panel/content heights. The pre-existing clipped-item + `scroll ↓` hint remain.
- **Owner flag (tablet states missing): correct** — handoff §11 listed desktop/mobile active and mobile dropdown states only, because tablet treatment was still open at handoff (§3.3); with single-column confirmed (§95) the tablet analogues are now built the same way: `Privacy — Tablet Wireframe — State Active Section 07 — 768×9869` (sticky control shows full current-section title — fits one line at tablet width) and `Privacy — Tablet Wireframe — State Dropdown Open — 768×9869` (opaque 672×560 ≈55vh overlay panel, 44px rows, own clipping-board scroll, §01 marker, scrollbar annotation, scroll hint), grouped with headings below the tablet main in the tablet column.
- **Verified:** exports of both dropdown panels (mobile §09 clipped at panel edge, tablet §14 clipped; thumbs seated in tracks), read-back of tablet-active control label (full §07 title, one line), and a page-level overlap audit that caught the Desktop Active group still at its pre-§95 position (main board grew 9353 → 10137, overlapping it by 688px) — group moved +784px, **re-audit: no overlaps among all 8 top-level groups**.

---

## 98. Intro eyebrow confirmed static — not a link (2026-12-26)

- **Owner decision:** `CACAO ATELIER / PRIVACY` is **not** turned into a link/breadcrumb — the shared header nav already covers navigation. Verified all 8 Privacy boards carry it as plain text (Inter 12/600 Terracotta, no underline/decoration), consistent with site-wide eyebrow labels and handoff §3.1 (eyebrow specified, no link behaviour). **No Penpot change required**; carries to Stage 3/hi-fi and implementation as a static label.

---

## 99. Stage 3 visual exploration — Privacy concepts built (2026-12-26)

- **Owner approved proceeding to Stage 3.** New Penpot page `Visual Exploration — Privacy` created (page title/subtitle explaining the excerpt approach). Because the handoff locks structure and zone colours (§94), the three concepts vary *treatment* within them — same 1248 grid (sidebar 352 + gap 96 + document 800), same Deep Cocoa intro / Warm Ivory document, same §9 copy — shown as desktop excerpt boards (intro + §§01–03 in full, incl. subsection/list/link samples, + labelled §15/Back-to-top closing sample; §§04–14 follow the selected rhythm at Stage 4). Shared header/footer as placeholders; active nav shown at §02 on all three to compare mechanisms; date at owner's 16px (§96).
  - **Concept A — Editorial Classic (Proposed, 1440×3737):** intro pad 80, H1 52, supporting 18/760; headings Cormorant 36, subheads Inter 15/600 sentence case, body 18/1.6, para gap 18, section gap 64; hairline `#D9CDBB` dividers; bullet lists; **terracotta 3px bar** + semibold active; dark-terracotta underlined links/Back-to-top.
  - **Concept B — Compact Reference (Proposed, 1440×3045):** intro pad 48, H1 44, supporting 16/680; headings Cormorant 28, **uppercase** Inter 13/600 subheads, body 16/1.55, para gap 12, section gap 40; stronger Cocoa dividers; en-dash lists; **terracotta underline** + semibold active; Espresso links.
  - **Concept C — Rose Atelier Document (Proposed, 1440×4046):** intro pad 96, H1 **72**, supporting 20/820, rose eyebrow; headings Cormorant 40, subheads 15/600, body 18/1.7, para gap 20, section gap 80; 2px Rose dividers; bullet lists; **wide rose bar** + semibold active (bar deliberately subtle on ivory — meaning carried by weight, §10-compliant); Espresso links.
- **Verified:** all boards reflowed to actual heights preserving each concept's rhythm parameters; within-board overlap audits NONE and page-level audit NONE; full-board exports confirm the three rhythms read distinctly (A generous/warm, B dense/index-like, C airy/dramatic), with bold list lead-ins, numbered-list structure, uppercase subheads (B) and underlined links rendering correctly. Link *colour* ranges are provisional in Penpot (underline confirmed; final link colour set directly at Stage 4).
- **Status:** Stage 3 complete pending owner selection (single concept or approved mix, per §78 precedent). Assistant recommendation: **Concept A** as primary (closest to the site's established editorial voice and the already-approved wireframe rhythm; its marker mechanism was validated in Stage 2), borrowing C's larger intro scale only if owner prefers more drama. On selection: Stage 4 desktop hi-fi on the `Privacy` page with full §9 copy, real shared header/footer artwork, and active-treatment finalised to owner's hi-fi review (§94).

---

## 100. Stage 3 selection — Concept C with owner amendments (2026-12-26)

- **Owner selected Concept C — Rose Atelier Document**, with three amendments borrowed from the other concepts: **subheads uppercase 13/600** (from B), **dividers stronger cocoa rules** (from B: `#4A2E1E` 1px), **active item terracotta bar + semibold** (from A: 3×18 `#C07A5B`). All other C treatments stand: intro pad 96, H1 72, supporting 20/820, rose eyebrow on Deep Cocoa, headings Cormorant 40, body 18/1.7, para gap 20, section gap 80, bullet lists, Espresso underlined links/Back-to-top, §15 muted.
- **Applied** on the exploration board (3 subheads resized/uppercased — stored characters unchanged, presentation via textTransform; 3 dividers recoloured cocoa 1px; rose bar replaced with terracotta 3×18), board reflowed (4046 → **4034**) and renamed `Privacy Concept C — Rose Atelier Document (Selected) — 1440×4034`, heading texts updated to record the selected mix. Concepts A/B remain on the page as unselected references.
- **Verified** by read-backs (subheads 13/600/`uppercase`, divider fill `#4A2E1E` h1, marker `#C07A5B` 3×18 visible) and exports (full board: cocoa rules and terracotta marker now clearly visible against the airy C rhythm; subhead crop confirms uppercase rendering).
- **Next step (pending owner go-ahead):** Stage 4 desktop hi-fi on the `Privacy` page — clone the desktop wireframe, apply the selected treatment (real `Shared — Header/Footer (Proposed)` component instances replacing placeholders, full §§01–15 copy in sequence, active treatment as selected), then Stage 5 tablet/mobile preserving the single-column layouts (§95).

---

## 101. Selected subheads resized 13 → 15px (2026-12-26)

- **Owner amendment:** subhead font size to **15** (uppercase 600 retained). Applied to the 3 subheads on the Selected Concept C board (2.1/2.2/2.3), board reflowed (4034 → **4043**, no overlaps). Verified by read-back (15/600/`uppercase`, h20, one line each) and crop export. Scope is the selected direction — Stage 4 hi-fi subheads will be 15px uppercase 600; unselected Concept B keeps its defined 13px as a reference.

---

## 102. Stage 4 — Privacy desktop hi-fi built (2026-12-26)

- **Owner approved proceeding to Stage 4.** Built `Privacy — Desktop Hi-fi — 1440×12031` on the `Privacy` page (desktop column below the wireframe states, grouped with headings) by cloning the desktop wireframe and applying the selected treatment (§§100–101): intro pad 96 with rose eyebrow, H1 Cormorant **72**, supporting 20/820, date 16px; headings Cormorant **40**, subheads **15/600 uppercase**, body 18/**1.7** (para gap 20, section gap 80), cocoa 1px dividers, bullet/numbered lists with semibold lead-ins, Espresso underlined links, muted §15, Espresso Back-to-top; nav at the §95 geometry (sidebar 352 + gap 96 + document 800, items 16px) with **§01 active** (terracotta bar + semibold) as the page-top state.
- **Real shared artwork:** placeholder header/footer replaced with instances of `Shared — Header (Proposed)` (1440×88 at board top) and `Shared — Footer (Proposed)` (1440×280, footer bottom flush with board end at relY 11751), verified via `component()` read-back. Wireframe annotation shapes (placeholder labels, nav sticky note) removed, per hi-fi precedent (§79).
- **Verified** by read-backs (eyebrow `#E8D5D0`, H1 72/h81, supporting 20/820, date 16, subhead 15/600/uppercase, divider `#4A2E1E`, marker terracotta visible, nav01 semibold, copy spot-checks for §§11/14/15 + Back-to-top present), overlap audit (NONE), and full-board + subhead-crop exports (real header/footer render correctly; all 15 sections in sequence). One builder error (undefined storage key at the end of the positioning pass) did not lose work — board/group saved and verified by read-back before continuing.
- **Status:** Stage 4 main board complete pending owner review. Next on go-ahead: Stage 5 tablet then mobile hi-fi (single-column layouts per §95, recreated shared header/footer artwork at breakpoint scale per Contacts precedent, dropdown-open/active states restyled to the selected treatment).

---

## 103. Privacy page audit — no accidental changes; one pre-existing Stage 2 bug found (2026-12-26)

- **Owner suspected accidental edits on the Privacy page; read-only audit run** (board inventory, page/within-board overlap audits, out-of-bounds check, date-size probes, and shape-name→text diffs across all 9 boards). **Result: no accidental changes detected.** All 9 boards match §102 records exactly (positions, sizes, name-height consistency, child counts 171/156/156/172/157/159/157/159/168), page overlaps NONE, date 16px on all boards, and document copy is **identical by shape name on every board** (desktop wireframe/active/hi-fi and tablet/mobile mains/clones) — no mistyped, moved-text, or deleted-copy changes.
- **One anomaly found — pre-existing, ours not owner's:** on the 6 tablet/mobile *wireframe* boards, the footer placeholder **label** sits far above its footer placeholder rect (tablet relY 8660 vs rect 9589, should be 9613; mobile 12313 vs 13915, should be 13939), overlapping §13 (tablet) / §12 (mobile) body text. The label is cream `#F5EEE2` on ivory, so it is effectively invisible in exports — wireframe annotation only, no design impact. Evidence it's a Stage 2 reflow bug rather than a recent accident: the offset is identical on clones created at Stage 2 and §97 (including mobile clones predating the owner's §96 editing session), desktop boards are correct (+24px), and the Stage 2 reflow audits masked it (footer-label pairs were in the intentional-exclusion list). Known harmless artifacts also confirmed pre-existing: mobile header/footer label + eyebrow/date text *boxes* (500/400px wide) extend past the 375px board edge while glyphs fit inside; mobile-open scroll-hint overlapping doc text in board coordinates is by design (panel occludes doc behind it).
- **Recommended fix (pending owner go-ahead):** move the footer placeholder label to footer-rect +24px on the 6 tablet/mobile wireframe boards. Hi-fi board unaffected (real footer component).

---

## 104. Footer placeholder labels repaired on tablet/mobile wireframes (2026-12-26)

- **Owner approved the §103 fix** ("add those footer"). Applied on all 6 affected boards (tablet main/active/dropdown-open, mobile main/active/dropdown-open): label moved to footer-rect **+24px** (tablet relY 8660 → 9613; mobile 12313 → 13939). No other shapes touched.
- **Verified:** re-audit shows the footer-label collisions gone on all 6 boards (only remaining text overlap page-wide is the by-design mobile-open scroll hint over occluded doc text), page-level overlaps NONE, board sizes/names unchanged.
- **Tablet/mobile hi-fi:** owner queried their absence — correct, they are Stage 5 work and not yet built (Stage 4 built desktop only, per the staged plan). Next step pending owner go-ahead: Stage 5 tablet hi-fi, then mobile hi-fi with dropdown/active states.

---

## 105. Stage 5 — Privacy tablet hi-fi built (2026-12-26)

- **Owner approved proceeding to Stage 5, tablet first.** Built `Privacy — Tablet Hi-fi — 768×10377` on the `Privacy` page (tablet column below the tablet wireframe states, grouped with headings) by cloning the tablet wireframe and applying the selected treatment with tablet adaptations: intro pad 64 with rose eyebrow, H1 **52**, supporting **18**/672, date 16px; headings Cormorant **32**, subheads **15/600 uppercase**, body 18/1.6 (para gap 16, section gap 64), cocoa dividers, muted §15, Espresso Back-to-top; single-column layout with the sticky `On this page` control (§95).
- **Recreated shared artwork:** placeholder header/footer replaced with leaf-by-leaf recreations serialised from Contact's approved tablet hi-fi zones (header 14 shapes incl. A2 pod paths with verbatim `commands` + set x/y; footer 19 shapes incl. A5 seal paths/ellipses/texts at the owner-tuned offsets — motto +134, small print +221 within the 280px Cocoa ground), per the established cross-page workaround. Footer ground flush with board bottom (relY 10097 + 280).
- **Verified** by read-backs (H1 52, supporting 18, subhead 15/600/uppercase, divider `#4A2E1E`, control label, header path positions 47,15 / 53,17 / 47,20 / 57,20 and seal paths at ground+20/22/24 — all matching source), copy spot-checks, page-overlap audit NONE (remaining within-board pair flags are intentional seal/header layering over grounds), and full-board + subhead-crop exports (recreated lockup, nav, seal and footer all render correctly). Note: pass 2's tool response timed out (504) and the plugin tab briefly suspended; the work completed and saved server-side, confirmed by read-back after the tab was woken.
- **Status:** tablet main hi-fi complete pending owner review. Remaining Stage 5: mobile hi-fi (single column, recreated mobile header/footer from Contact/Home mobile artwork, sticky control) plus mobile active + dropdown-open hi-fi states restyled to the selected treatment; tablet active/dropdown-open wireframe states have no hi-fi requirement unless owner directs (desktop precedent: states built for Contact at all breakpoints — confirm scope at mobile build).

---

## 106. Tablet hi-fi state boards built; intro date overlap fixed (2026-12-26)

- **Owner approved building tablet hi-fi states** (active + dropdown-open) for visual sign-off parity with mobile, accepting they are QA/reference boards feeding the Stage 6 handoff rather than separate code inputs (one responsive contents component in implementation). Built by cloning the tablet hi-fi main: `Privacy — Tablet Hi-fi — State Active Section 07 — 768×10377` (sticky control shows the full §07 title one line at 560px + terracotta marker) and `Privacy — Tablet Hi-fi — State Dropdown Open — 768×10377` (opaque 672×560 ≈55vh panel under the control, clipping-board list with all 15 items at 44px rows, §01 terracotta marker, hairline dividers, native-scrollbar track/thumb annotation, scroll hint; plus icon → minus), grouped with headings below the tablet hi-fi main.
- **Build incident (recovered):** the plugin session's in-memory storage (section copy data) was lost when the tab suspended, aborting the open-board build mid-way (active board had already saved complete). Repaired by completing the open board with hardcoded section titles; verified 15/15 items, panel 672×560, scrollbar shapes present.
- **Defect found in verification (corrects §105):** the §105 overlap audit masked the intro pair (date in the intentional-exclusion list); re-audit on the clones showed the tablet `Last updated` line overlapping the supporting text's last line by **17px on all three tablet hi-fi boards** (date positioned in pass 2 before the 18px supporting height settled: used 48px, actual 81px). **Fixed:** date moved to supporting-bottom +16px on main/active/open (relY 307 → 340, intro bottom padding now 31px, still inside the Deep Cocoa band). Desktop hi-fi intro verified unaffected (gap +20px).
- **Verified:** active label/marker read-backs, open panel/items/scrollbar read-backs, dropdown inner crop export (13 items visible, §14 clipped at panel edge, thumb seated in track), page overlaps NONE across 12 top-level groups.
- **Next step (pending owner go-ahead):** mobile hi-fi (375 single column, recreated mobile header/footer artwork, sticky control) + mobile active/dropdown-open hi-fi states mirroring tablet, completing Stage 5; then route Stage 6 validation (Part IV).

---

## 107. Control active marker removed — tablet hi-fi active + mobile active (2026-12-26)

- **Owner decision:** remove the terracotta bar beside the active item in the tablet hi-fi active state ("it does not do anything" — the control label already names the current section), and do the same in the mobile view. **Applied:** marker rect deleted from `Privacy — Tablet Hi-fi — State Active Section 07` and from `Privacy — Mobile Wireframe — State Active Section 07` (the current mobile active board); control labels verified intact on both (tablet full §07 title, mobile truncated form). Remaining-marker read-back: 0 on both boards.
- **Scope preserved:** desktop sidebar active marker (selected treatment, §§100/102) and the §01 markers inside dropdown-open panels are untouched — owner flagged only the active-state control bars. The forthcoming mobile hi-fi active state will omit the marker per this decision.

---

## 108. Stage 5 — Privacy mobile hi-fi + states built; Stage 5 complete (2026-12-26)

- **Owner approved proceeding to mobile hi-fi.** Built `Privacy — Mobile Hi-fi — 375×15269` (mobile column below the wireframe states, grouped) by cloning the mobile wireframe with the selected mobile adaptation: intro pad 48, H1 **32**, supporting **18**/327, date 16px; headings Cormorant **28**, subheads **15/600 uppercase** (wrap to 2 lines at 327px, expected), body 18/1.6 (para gap 16, section gap 64), cocoa dividers, muted §15, Espresso Back-to-top; single column with sticky control (intro→control gap 32).
- **Recreated mobile artwork** serialised from Contact's mobile hi-fi zones: header 7 shapes (CACAO/ATELIER wordmark, hamburger line-paths, hairline; board ivory fill serves as header ground at mobile) and footer 20 shapes (Cocoa ground 300px, A5 seal paths/ellipses/rings, motto +100, nav +141, terracotta rule +194, small print +233) — verbatim path `commands` + set x/y, as tablet.
- **Build defect found & repaired:** the pass-2 reflow's footer exclusion failed by object identity (Penpot returns fresh shape wrappers per access), so 17 footer shapes (x≥20) were also reflowed as doc shapes and double-moved ~1000px below the board. Caught by the post-build audit (doc count 161 vs expected 144 + footer zone shortfall); all 17 restored to their exact footer offsets (plus 4 same-name twins corrected individually) — final read-back: 20/20 footer shapes at exact source offsets, no strays below board.
- **Mobile hi-fi states:** `State Active Section 07` (control label `On this page · 07 Cookies…`, **no marker per §107** — verified 0 marker shapes) and `State Dropdown Open` (opaque 327×372 ≈55vh panel, clipping-board list 15 items at 44px rows, §01 terracotta marker retained in-list, scrollbar track/thumb annotation, scroll hint, plus→minus), both grouped below the mobile main. Dropdown crop export confirms §09 clipped at panel edge with thumb seated in track.
- **Verified:** intro gaps settled correct (16/24/16 — no date overlap recurrence), subhead/divider/control read-backs, copy spot-checks, full-board export (recreated header lockup/hamburger and seal footer render correctly), page overlaps NONE across 15 top-level groups.
- **Status:** Stage 5 complete (desktop + tablet + mobile hi-fi mains, desktop/tablet/mobile active & dropdown states as applicable). Next: route Stage 6 — read-only validation (full verbatim copy audit, contrast incl. selected treatments, sticky/anchor offsets) recorded as Part IV of the stage6 handoff, pending owner go-ahead.

---

## 109. Stage 6 validation & handoff — `/privacy` route (2026-12-26)

- **Owner approved proceeding to Stage 6.** Read-only validation — no Penpot design changes made. Full handoff recorded as **Part IV** of `cacao-atelier-stage6-validation-handoff.md`: inspected scope, results table, approved inventory (3 hi-fi mains + tablet/mobile hi-fi states, wireframes/states, Visual Exploration C Selected), foundations and new contents-navigation components, responsive layouts, asset requirements (none), Vue 3/SCSS implementation notes (landmarks/anchor ids, sticky offsets 120/136/128px scroll-margins, scroll-spy, dropdown behaviour incl. focus/Escape/resize, reduced motion, no analytics), owner-approved deviations, open items, caveats, and route completion report.
- **Audit results:** hi-fi vs wireframe document copy **IDENTICAL on all three breakpoints** (134 doc/intro shapes compared each, zero diffs/missing/extras); geometry verified (desktop heading x544/w800, sidebar 96/352; tablet control 48/443/672×48, heading 48/672; mobile control 24/461/327×48, heading 24/327); §107 marker absence verified on tablet/mobile hi-fi active boards (0 each); contrast computed for 10 pairs — all text AA pass (Espresso/Ivory 12.55, Deep Cocoa/Ivory 15.35, Muted/Ivory 5.84, Supporting/Deep Cocoa 12.81, Cream/Cocoa 10.71, small-print/Cocoa 7.64), with the terracotta marker graphic (2.95:1) noted as supplementary to the semibold/colour change, not colour-alone.
- **Status:** Privacy route implementation-ready subject to §IV.9 confirmations (SEO/domain, publication date, deployment alignment with Contact/HubSpot statements, email presentation, desktop nav hit-area in code, dropdown-QA decisions, OG/small-print carryovers) — no design defects. Remaining work: shared 404 route (own staged cycle), then final site-wide Stage 6. State set is now symmetric: active + dropdown-open at tablet and mobile, active at desktop (desktop has no dropdown).

---

## 110. Stage 1 intake — 404 route handoff received (2026-12-27)

- **Owner supplied** `cacao-atelier-404-route-design-handoff.md` (creative direction, exact copy, behaviour, accessibility, metadata and GitHub Pages/Vue Router routing all approved in the handoff; §§12–13 defer composition details to wireframe/hi-fi and list deliverables). Read in full and reconciled against the revised design handoff, the revised design plan (Stage 1 gate: approval before wireframing), this log through §109, Stage 6 Parts I–IV, the creations-detail handoff (unknown-slug requirement), and Penpot. **No Penpot changes made at this stage.**
- **Penpot state (verified read-only):** file `Cacao Atelier - Design`, **13 pages — no 404/Not Found page and no 404 boards or copy exist yet** (file-wide text search: no `BACK TO HOME` / `A LITTLE DETOUR` / `missing piece` hits). Foundations intact: 14 library colours (incl. Deep Cocoa `#241509`, Ivory `#F5EEE2`, Supporting on Dark `#E8D9C8`, Rose, Terracotta `#C07A5B`), 10 typographies (Cormorant Garamond + Inter). Components: `Shared — Header (Proposed)` (1440×88, **ivory ground, espresso lockup/nav, bottom hairline — the only header component; no dark variant exists**) and `Shared — Footer (Proposed)` (1440×280). `Foundations — Interactive States (Proposed)` confirms the dark-ground focus spec (2px **cream** ring on dark grounds) and the light-ground text-link hover (dark terracotta `#9E5A38` underline).
- **Approved structure/copy received verbatim (§§2–5):** shared header adapted for Deep Cocoa (continuous Deep Cocoa ground, no divider/panel, light logo/nav, in normal flow — **not sticky**, responsive + mobile navigation retained, no duplicate 404-specific header) → artwork region (three separate oversized solid Warm Ivory Cormorant numerals, asymmetrical, independently positioned/sized, slightly overlapping, cropping contained within the region — no horizontal page scroll; full-width, right-offset desktop/tablet, deliberate mobile composition with left-offset only a candidate; **no gradients/texture/outlines/shadows/opacity variation, no illustration or photograph**) → supporting copy in the standard container, left-aligned, in normal flow after the artwork (eyebrow `A LITTLE DETOUR`; heading `A missing piece in the collection.`; description `This page seems to be elsewhere. Let's take you back to something worth discovering.`; single recovery text-link `BACK TO HOME →` to `/`, Warm Ivory, **not a button**, no secondary action) → **no footer** (shared footer removed, no custom footer). Desktop must fit header + artwork + eyebrow + heading + description + link in one normal viewport without clipping or shrinking copy (scroll allowed on short viewports); tablet/mobile may scroll. No automatic redirect; invalid URL preserved; Back/Forward normal; in-app recovery resets scroll to top.
- **Approved motion/accessibility/routing (§§6–11):** numerals enter once per route entry (direct visit, in-app, Back/Forward, mobile too) with a subtle staggered upward fade — copy static and immediately visible, no layout shift; animation **provisional pending visual QA** (static composition is the fallback). `prefers-reduced-motion`: final composition immediately, no animation and no substitute movement. Decorative numerals `aria-hidden`; visually hidden heading `404 — Page Not Found`; **copy-first DOM/reading order** despite artwork-first visual order; document title `Page Not Found — Cacao Atelier`; no forced focus on load; shared skip link retained where it exists (Stage 6 Part I specifies adding one; target programmatically focusable); recovery link keyboard-accessible with a strong focus indicator on Deep Cocoa. `noindex`; no dedicated OG image; default social metadata retained where appropriate; **actual HTTP 404** — GitHub Pages serves custom `404.html` for direct/refresh requests and the Vue Router catch-all renders the same experience in-app, valid routes unaffected, recovery works in both contexts.
- **Conflicts/gaps flagged for the Stage 2 gate (not resolved here):** (1) **Recovery destination:** the creations-detail handoff requires unknown slugs to render the shared 404 with "a clear link to `/creations`", while this handoff locks the single `BACK TO HOME →` to `/` (§§5/7/15, no secondary action). Recommendation: the route-specific 404 handoff supersedes — boards will show HOME only, and the slug requirement will be corrected at final site-wide Stage 6 — owner to confirm. (2) **Dark header variant gap:** §4 assumes an "existing supported theme or variant", but Penpot has only the light ivory header component. Wireframe will show the dark-adapted header as a labelled placeholder/proposal (continuous Deep Cocoa, no hairline panel, light lockup/nav); at hi-fi the choices are a reusable **`Shared — Header (Dark)` theme variant** (for owner approval — not a 404-specific duplicate) vs recreated detached leaves (tablet/mobile precedent). (3) **Footer absence** is an explicit route exception superseding the "shared header/footer unchanged" carryover assumed in Stage 6 Parts I–IV route inventories — to be recorded in the final site-wide Stage 6. (4) **Deferred details (§12) open for wireframe/hi-fi proposals:** numeral sizes/positions/rotation/overlap/crop, artwork-region heights, mobile arrangement, copy column width (narrow ≈380–440px vs medium ≈480–560px), artwork→copy spacing, exact supporting-copy colours/type sizes (handoff fixes only grounds, numerals and the Ivory link; eyebrow/heading/description treatments to propose from palette/foundations at AA on Deep Cocoa), link hover adaptation on dark (the light-ground dark-terracotta `#9E5A38` hover cannot carry onto Deep Cocoa — a light treatment must be proposed), animation duration/easing/stagger (implementation/visual QA), desktop one-viewport tuning, and the static/client-side sharing mechanism (implementation). (5) **State-board scope:** §13 asks for interaction/state *notes* (recovery link, keyboard focus, reduced motion) rather than explicit state boards; per Contact/Privacy precedent, propose at least link focus-visible board(s) plus reduced-motion/static annotations at the Stage 2 gate — mobile-nav-open behaviour is shared-component behaviour (note only) unless owner directs a board.
- **Workflow note:** §13 asks the next stage to produce wireframe + hi-fi, but the plan gates Stage 2 → Stage 3 → Stage 4. The direction is already approved; what is deferred is composition/proportion tuning within it. Recommendation: Stage 2 wireframes first (desktop/tablet/mobile mains on a new Penpot page `404`), then owner decides whether a Stage 3 composition exploration is wanted or the wireframe composition proceeds straight to hi-fi.
- **Next step (pending owner go-ahead):** Stage 2 wireframes on new Penpot page `404` — dark-header placeholder, numeral artwork regions with proposed compositions/heights per breakpoint, full verbatim copy + single recovery link, no footer, proposed copy column/colours/type/spacing, desktop one-viewport fit, and proposed state/annotation boards — for the Stage 2 gate decisions above.

---

## 111. Stage 1 decisions + Stage 2 wireframes — 404 built (2026-12-27)

- **Owner decisions on the §110 flags:** (1) **Dark header:** build a dark header variant for the 404 route only — wireframe shows the proposed light treatment at the approved Shared Header geometry (Ivory A2 wordmark texts + nav at desktop/tablet positions, hamburger lines on mobile; continuous Deep Cocoa, no hairline/panel, non-sticky); pod path artwork omitted in wireframe and built at hi-fi as route-only variant artwork (light shared component untouched). (2) **Recovery/unknown slug:** an invalid URL such as `/creations/iaoudawd` renders the shared 404 in place with the URL preserved; the single recovery remains `BACK TO HOME →` to `/` — superseding the slug handoff's "/creations link" (to be corrected at final site-wide Stage 6). (3) **Footer:** not used on the 404 route (confirmed). (4) **Focus-visible boards + reduced-motion annotations:** approved and built — they carry implementation-critical specs the mains cannot show.
- **Built** on new Penpot page `404` (columns desktop x0 / tablet x1560 / mobile x2448, all boards grouped with headings/notes under a page title): `404 — Desktop Wireframe — 1440×900` (fits one normal desktop viewport, link bottom +82px spare), `404 — Tablet Wireframe — 768×816`, `404 — Mobile Wireframe — 375×720`, plus `State Link Focus-visible` clones at all three breakpoints (2px Cream ring at 2px offset around the recovery link, per the Foundations Interactive States dark-ground spec). Deep Cocoa `#241509` throughout; the artwork region is a nested clipping board so cropping is contained with no horizontal scroll: desktop numerals 340/405/365 right-offset, final `4` cropped at the right edge; tablet 285/345/310 right-offset, final `4` cropped; mobile 225/270/235 left-weighted, first `4` cropped at the left edge — all solid Ivory Cormorant Garamond 400, independently sized/positioned with slight overlaps and staggered baselines, no other artwork.
- **Copy treatments proposed within the palette (AA on Deep Cocoa):** eyebrow Inter 14/600 Rose; visible heading Cormorant Garamond 600 at 52 (desktop) / 40 (tablet) / 32 (mobile) Ivory; description Inter 18/1.6 Supporting on Dark; recovery link Inter 600 14px uppercase Ivory, underlined text-link (not a button). Medium column adopted from the handoff range: desktop 520 at x96, tablet 560 at x48, mobile full content width 327 at x24; artwork→copy spacing 48/48/40. Board subheadings annotate: numerals decorative/`aria-hidden`, visually hidden `404 — Page Not Found`, copy-first DOM order, reduced-motion = the static mains as drawn, entrance animation provisional (timing at implementation/visual QA), focus-visible never on load, link hit area ≥44px in code, dark-ground hover treatment to propose at hi-fi.
- **Verified:** exports of desktop main + desktop focus state, tablet main and mobile main (compositions, contained crops and the cream focus ring render as intended); programmatic read-backs — all four copy strings exact on all three mains, numerals Ivory/Cormorant at the stated sizes, **0 footer shapes on every board**, exactly 1 focus ring per focus board, page top-level overlaps NONE across the 6 groups.
- **Status:** Stage 2 complete pending owner review. Gate decisions needed: (a) numeral compositions per breakpoint (scale/overlap/crop/position — cheap to adjust now); (b) medium column + heading sizes/colours; (c) dark-header wireframe treatment as the hi-fi basis; (d) Stage 3 or straight to hi-fi — recommendation: **skip separate Stage 3 concepts** (the handoff already approves the direction; only proportions within it were deferred) and proceed to Stage 4 desktop hi-fi unless owner wants alternative numeral compositions to choose between.

---

## 112. Owner desktop edits adopted + tablet mirrored (2026-12-27)

- **Owner edited the desktop wireframe directly (preserved):** numerals moved left/up into a diagonal ascending composition — `4`/`0`/`4` at 360/405/365px, rel (833,78)/(978,−29)/(1158,28) (editing renamed the numeral shapes to their characters, a known Penpot quirk — copy/characters unchanged); the final `4` now ends at the right content edge instead of cropping at the board edge; and a 3px Terracotta (`#C07A5B`) divider was added at relY 496 between artwork and copy. All other desktop shapes unchanged.
- **Right padding = left padding (owner instruction):** applied on desktop by extending the owner's divider path from x1326 to **x1344** (full 96…1344 content width) — the only desktop touch made to owner shapes. **Header logo assumption confirmed:** the wireframe wordmark texts are stand-ins; hi-fi replaces them with the actual A2 lockup artwork (pod paths + CACAO/ATELIER) recoloured Ivory as the dark variant, at the same geometry.
- **Tablet updated first** (per owner, to check implementability before mobile): numerals mirrored to the owner's diagonal at rel (280,65)/305px, (400,−24)/345px, (550,24)/310px — same overlaps/stagger, final `4` glyph tip on the right padding edge (720 = 768−48); Terracotta 3px divider added spanning 48…720 at relY 506 (region bottom +4; 44px gap to eyebrow, as desktop). Tablet focus-visible clone synced identically; desktop focus clone synced to the owner-edited main (numerals + divider). Mobile main + focus clone untouched pending owner review of tablet.
- **Verified** by exports of desktop main (owner composition intact, divider now full content width), tablet main and tablet focus state: mirrored tablet renders correctly (diagonal overlaps, symmetric paddings/divider, focus ring intact). No implementation-feasibility issue: the pattern is a clipping region + absolutely-positioned numerals + full-content-width divider at each breakpoint.
- **Status:** pending owner review of the tablet mirror. Next on go-ahead: apply the same pattern to mobile (adapt the left-weighted composition to symmetric 24px paddings + divider), close the Stage 2 gate, then Stage 4 hi-fi with the actual A2 dark-variant header artwork.

---

## 113. Tablet centering verified + focus synced; mobile updated to new pattern (2026-12-27)

- **Tablet centering (owner edit):** owner shifted all tablet numerals +39px vertically (boxY 104/15/63). Measured against the render: glyph-group top ≈93px below the header bottom and bottom ≈96px above the divider — vertically centred within ~2px of the header…divider space (group centre ≈287 vs space centre ≈289). **Properly centred as edited — no fix made**, owner placement kept exactly.
- **Tablet focus-visible clone synced** to the owner's centred numeral positions (identical boxY/fonts); divider and copy already matched.
- **Mobile updated to the revised pattern:** symmetric 24px paddings — composition span set to 24…351 by settled text-bounds measurement (fonts 247/279/247 at rel (24,95)/(121,27)/(240,63), diagonal overlaps as desktop/tablet); vertically centred in the header…divider space (visual group centre ≈225 vs space centre 231); Terracotta 3px divider added spanning 24…351 at relY 398; copy shifted +43px to preserve the 44px divider→eyebrow rhythm (eyebrow relY 445), boards resized 375×720 → **375×763**. Mobile focus clone synced identically, ring repositioned to the link (4px gap). Two measurement passes were needed — text bounds immediately after a font-size change are stale and must be re-read settled.
- **Verified:** exports of tablet main (owner centering), mobile main and mobile focus (centred composition, symmetric paddings/divider, ring intact); read-backs confirm mobile numerals/divider/copy exact and identical on main + focus, 0 footer shapes, page top-level overlaps NONE.
- **Status:** all breakpoints now carry the owner's revised composition — desktop (§112), tablet centred + focus (§113), mobile (§113) — with focus-visible states synced throughout. Stage 2 is ready for the owner's gate review: (a) centred/symmetric compositions acceptable at all breakpoints; (b) the §111 recommendation stands — skip separate Stage 3 concepts and proceed to Stage 4 hi-fi on go-ahead (actual A2 dark-variant header artwork; dark-ground link hover proposed at hi-fi).

---

## 114. Stage 4/5 hi-fi — all breakpoints built in one owner-directed pass (2026-12-27)

- **Owner approved** skipping separate Stage 3 concepts and building hi-fi for desktop, tablet and mobile together.
- **Built** on the `404` page below the wireframes (columns x0/1560/2448 @y2400, grouped with headings/notes): `404 — Desktop Hi-fi — 1440×900`, `404 — Tablet Hi-fi — 768×816`, `404 — Mobile Hi-fi — 375×763`, plus a link focus-visible clone of each hi-fi main (2px Cream ring, 2px offset). Boards were cloned from the wireframes so the owner's compositions, Terracotta divider, copy and rhythm are preserved exactly; numeral shapes renamed for layer clarity.
- **Dark header variant (this route only):** wireframe text stand-ins replaced leaf-by-leaf with the actual A2 lockup artwork serialised from the approved sources (desktop `Shared — Header (Proposed)` main; tablet/mobile `Home — Header — Tablet/Mobile v1`), recoloured Espresso → Ivory `#F5EEE2`; header hairline omitted (continuous Deep Cocoa ground, no divider panel); logo divider tan `#9A7A5E` retained. Desktop/tablet: 12 leaves each (4 pod paths, 3 seed ellipses, divider, CACAO/ATELIER, 2 nav texts). Mobile: 5 leaves (wordmark texts + 3 hamburger paths — source Cocoa stroke recoloured Ivory; a first-export defect where the hamburger was near-invisible on Deep Cocoa was caught and fixed before cloning the focus board). No new component was created and the light shared header component is untouched — route-only recreated artwork, per the established tablet/mobile precedent.
- **Interaction annotations:** focus boards carry the hover proposal for dark grounds — Terracotta `#C07A5B` text/underline on hover (computed **5.21:1** on Deep Cocoa, AA; adapting the light-ground dark-terracotta hover, which cannot carry onto Deep Cocoa) — plus the cream focus ring per the Foundations dark-ground spec. Reduced-motion appearance = the hi-fi mains as drawn; entrance-animation timing remains provisional for implementation/visual QA.
- **Verified:** exports of all three hi-fi mains and desktop/mobile focus states (pod artwork, hamburger, divider and rings render correctly); programmatic audit of all 6 boards — all four copy strings exact, 0 header placeholders, 0 hairlines, 0 footer shapes, header texts Ivory, pod/hamburger path strokes Ivory, numerals Ivory Cormorant Garamond at wireframe sizes, Terracotta divider at the correct symmetric spans, exactly 1 focus ring per focus board, page top-level overlaps NONE (12 groups); contrast on Deep Cocoa — Ivory 15.35:1, Supporting 12.81:1, Rose eyebrow 12.53:1, Terracotta hover 5.21:1, logo-divider graphic 4.48:1.
- **Status:** hi-fi complete at all breakpoints pending owner review. Next: route Stage 6 — read-only validation (full verbatim copy audit, contrast, animation/accessibility/routing specs) recorded as Part V of the stage6 handoff on owner go-ahead, then the final site-wide Stage 6.

---

## 115. Stage 6 validation & handoff — shared 404 route (2026-12-27)

- **Owner approved proceeding to Stage 6.** Read-only validation — no Penpot design changes made. Full handoff recorded as **Part V** of `cacao-atelier-stage6-validation-handoff.md`: inspected scope, results table against the handoff §14 checklist, approved inventory (3 hi-fi mains + 3 focus-visible states; wireframes as reference; no Visual Exploration page — Stage 3 skipped by owner direction), foundations/route treatments (route-only dark header variant, clipping artwork region + numerals, Terracotta divider, dark-adapted recovery link), responsive layouts with exact numeral geometry per breakpoint, asset requirements (none; no dedicated OG image), Vue 3/SCSS implementation notes (copy-first DOM with visually hidden heading + hidden-H1/visible-H2 recommendation, non-sticky dark header, contained region with no horizontal scroll, divider/copy rhythm, single shared view for GitHub Pages `404.html` HTTP 404 + Vue Router catch-all with URL preserved, title/`noindex`, staggered entrance with reduced-motion static fallback, Terracotta hover + Cream focus ring), owner deviations, open items, caveats, and route completion report.
- **Audit results:** hi-fi vs wireframe copy **IDENTICAL on all three breakpoints** (4 copy shapes + numeral characters each, zero diffs); geometry verified by position (numerals per §V.5, divider spans 96…1344 / 48…720 / 24…351, desktop 1440×900 one-viewport fit, tablet centring §113 carried into hi-fi); **0 Espresso shapes, 0 header placeholders, 0 hairlines, 0 footer shapes** on every hi-fi board; exactly 1 focus ring per focus board; page overlaps NONE (12 top-level groups); contrast computed — Ivory/Deep Cocoa 15.35:1, Supporting 12.81:1, Rose eyebrow 12.53:1, Terracotta hover/graphic 5.21:1, logo-divider graphic 4.48:1 (all text AA).
- **Status:** 404 route implementation-ready subject to §V.9 confirmations (animation keep-vs-static visual QA, heading levels, default social metadata behaviour, GitHub Pages 404.html/HTTP-404 verification, ≥44px link hit area in code, slug-spec wording correction at site-wide Stage 6, standing carryovers) — no design defects. Remaining overall: implementation of all routes, slug slide-04 PNG swap when the owner supplies the Meshy renders, and the final site-wide Stage 6 (Part VI).

---

## 116. Final site-wide Stage 6 validation — all routes; 3D assets deferred to implementation (2026-12-27)

- **Owner decision:** the slug slide-04 3D assets (GLB for the web viewer + transparent PNG renders) will be **added in implementation**; Penpot rubber-duck placeholders and their contained placements stand meanwhile. This does not block validation.
- **Owner approved proceeding to the final site-wide Stage 6.** Read-only — no Penpot design changes made. Recorded as **Part VI** of `cacao-atelier-stage6-validation-handoff.md`: site-wide results table, approved inventory by route, foundations/shared-component reconciliation, responsive system, outstanding asset supply, consolidated Vue 3/SCSS implementation directives, stale-item reconciliations, consolidated open items (§VI.9), caveats, and the site-wide completion report.
- **Site-wide audits this stage:** 14 Penpot pages inventoried (410 boards incl. nested/specimen/exploration boards; implementation sets governed by Parts I–V); library read back (8 components, 14 colours, 10 typographies; Shared Header ×10 / Footer ×9 component-instance boards); commerce-text search file-wide — **0 hits**; slug carousel rule re-audit — **73 boards evaluated, rule holds on all** (slide-01 PREV dimmed, later PREV enabled, last-slide NEXT dimmed, non-last NEXT enabled); Contact email fills by board — **Espresso `#3B2417` on every hi-fi board** (mains + all states, all breakpoints; the old `#9E5A38` remains only on wireframe references), closing Part III §III.9 items 1–2 together with the built hi-fi states (§§87–91); shadow audit — shadow shapes only on legacy wireframe-kit/Home wireframe CTA shapes, **none on hi-fi boards**; radius inventory — hi-fi usage limited to approved slug mobile nav buttons (2px) and media-failure retry (4px), remainder specimens/kit references.
- **Reconciliations recorded (§VI.8):** Part I remaining-routes item closed (all routes designed/validated); Part II fix items were already resolved in-document and re-audit passes; Part III Privacy-verification item closed in substance (Privacy exists, Part IV) with only deployment alignment remaining; slug unknown-slug "/creations link" superseded by the shared 404 `BACK TO HOME →` (§111/Part V — source docs to be corrected in implementation); "shared footer everywhere" qualified by the 404 footer/header-dark exceptions.
- **Status:** **design phase complete — Stages 0–6 for every route.** The site is implementation-ready subject to the consolidated §VI.9 confirmations (domain/SEO/OG/analytics decisions; Contact email/HubSpot/alt wording; Privacy publication date + deployment alignment; homepage small-print/D1/mobile-menu/tablet-images items; 404 animation/heading/metadata confirmations), code-level hit-area/QA obligations, and asset supply at implementation (slug 3D GLB/PNG). Recommended next: implementation planning to settle §VI.9, then the Vue 3/SCSS build following Parts I–VI.

---

## 117. Handoff-to-implementer requirement noted — Technical Implementation Planning next (2026-12-27)

- **Owner note:** the design will be handed off to **another LLM for the code implementation phase**, and the owner expects to receive **handoff documents after the Technical Implementation Planning stage**. The design phase therefore does not produce code: its remaining deliverables are (1) the Technical Implementation Planning stage — settling stack, architecture, component decomposition, routing/hosting approach, and integration contracts from Parts I–VI, and surfacing the §VI.9 items that need owner decisions — followed by (2) implementation handoff document(s) written for an implementer LLM with no design-phase context: master overview (stack, tokens, shared shell/components, routing), per-route implementation specifications (layouts per breakpoint, verbatim copy, behaviours/states, accessibility, SEO/meta, analytics events where specified), asset manifest (image slots/crops/file mapping, 3D assets to be added in implementation, OG status), an open-decisions register carrying §VI.9 items flagged as undecided with the placeholder values shown on the boards, and per-route QA/acceptance matrices. Penpot boards/Parts I–VI remain the visual authority referenced by the handoff documents.
- **Status:** noted and recorded. Next step pending owner go-ahead: begin Technical Implementation Planning.

---

## 118. Technical Implementation Planning started — plan draft v1 created (2026-12-27)

- **Owner approved proceeding to the Technical Implementation Planning phase** (design frozen; no Penpot changes, no code). Created `docs/cacao-atelier-technical-implementation-plan.md` **Draft v1**: authority/precedence order; stack + proposed repo structure (Vue 3/TS/vite-ssg/Vue Router/Unhead/SCSS-BEM, TresJS slug-only, no Pinia initially, self-hosted fonts); routing/hosting plan incl. the shared `404.html` + catch-all strategy and base-path caution; token mapping (14 colours, 10 typographies, spacing/breakpoints, radii/shadow discipline with approved exceptions); shared-component APIs (AppHeader light/dark themes, AppFooter not-rendered on 404, skip link, interactive-states tokens); per-route implementation maps (Home sections, Gallery, slug data/carousel/viewer contracts, Contact HubSpot contract with env-config placeholders, Privacy sections/ids/scroll-spy/dropdown, 404 motion/routing); SEO/meta/analytics inventory from Parts I–V; asset manifest verified against `assets/images/` (34 files — slug sets and Contact portrait confirmed present, home-slot file mapping to be fill-audited in the handoff-doc phase, unassigned reference files flagged do-not-ship, 3D convention for implementation-supplied GLB/PNG); testing strategy §8 (CI gates, Vitest + Vue Test Utils, proposed Playwright E2E/visual/a11y, per-route matrices incl. the 404 hosting matrix, mocked HubSpot/viewer contracts, exit criteria); risks (static-hosting limits, HubSpot browser-side behaviour, GLB weight, Privacy deployment-alignment gate, font-metric tuning); and the handoff-doc sequence (§11: master + per-route specs + board-reference index, written after owner decisions).
- **Open-decisions register D1–D8** presented to the owner with recommendations/defaults: D1 domain/canonical/OG/analytics provider; D2 Contact email + HubSpot IDs/timeout/spam + final photo alt; D3 Privacy date/presentation/title; D4 footer small-print wording (launch-blocking placeholder); D5 homepage mobile-menu behaviour, tablet Featured images, D1 exact-vs-recreated; D6 404 animation/heading-levels/default-meta confirmations; D7 Playwright adoption; D8 3D asset delivery convention in implementation.
- **Status:** Planning Draft v1 complete pending owner review of the plan and decisions D1–D8. On settlement (or explicit deferral with the recorded defaults), the final implementer handoff documents will be written next; no design changes are proposed by this plan.

---

## 119. Owner decisions D1–D3/D6/D7 recorded; alt-text drafts for remaining photos (2026-12-27)

- **D1:** production domain is provided at GitHub Pages launch; canonical URLs are generated absolute from the site-URL configuration once the domain exists (none on 404); images to be stored in the project's `/assets` folder (few files — performance managed by lazy-loading, aspect boxes and responsive derivatives, no blocker expected); **no analytics** will be implemented (supersedes the event inventories in Parts II–III/plan §6 — implementer must not add tracking).
- **D2:** `hello@cacaoatelier.com` confirmed as the contact email; **HubSpot will not be implemented.** Consequence flagged to owner: Part III's success-only-on-HubSpot-confirmation contract cannot apply without a receiving backend on static hosting — submission-mechanism decision requested (options: `mailto:` prefill to the confirmed address [recommended], third-party form service, demonstrative-only). Validation/UX design otherwise stands; Privacy demonstrative-form statements remain accurate under the mailto/demonstrative options.
- **D3:** defaults accepted — Privacy date stands as drawn (26 December 2026; update at publication if launch differs), `privacy@cacaoatelier.com` as bold plain text (not `mailto:`), title pattern `Privacy Policy | Cacao Atelier`.
- **D6:** 404 entrance-animation keep-vs-static decided during implementation visual QA (single feature flag; reduced-motion static regardless). **D7:** Playwright adopted (dev-only E2E/visual/a11y tooling).
- **D4/D5/D8 explained to owner, answers pending:** D4 = footer small-print line, currently verbatim "© 2026 Cacao Atelier — fictional portfolio concept (wording proposed)" (likely final: the same line without "(wording proposed)" — owner to confirm/supply); D5 = mobile-menu open behaviour, tablet Featured supporting-images layout confirmation, Closing CTA D1 pattern exact-vs-recreated; D8 = GLB/PNG file naming + location convention for implementation-supplied 3D assets.
- **Alt-text drafts (photos inspected via Penpot exports — Home Hero/Featured/Craft Hi-fi v1, Contact Desktop Hi-fi; style per §71: one visual sentence, no filenames/"image of", visual content only). Status: DRAFT pending owner approval.** Hero still life: "Dark chocolate spheres and a flowing chocolate ribbon on a pale surface, with scattered cocoa crumbs and a broken piece". Craft process: "A chocolatier in a white uniform, cap, mask and black gloves sorting cacao beans spread on a tray, a bowl of beans beside them". Contact portrait: "A gloved hand placing a chocolate into an open box of six chocolates, with a flavour card beside it". Featured Creations proposal: reuse the approved slug Main alt texts verbatim for the same assets (Raspberry Noir / Pistachio Rose / Passion Fruit Caramel, §72) — home crops show the same photo content.
- **Next:** owner approves/edits the three alt drafts (+ Featured reuse), answers D4/D5/D8 and the D2 submission-mechanism choice; then final implementer handoff documents are written incorporating all decisions.

---

## 120. Owner decisions D4/D5/D8 + D2 revised (basic HubSpot) + alt texts approved (2026-12-27)

- **D4:** "(wording proposed)" removed — final footer small print is `© 2026 Cacao Atelier — fictional portfolio concept`. Applied to the Penpot `Shared — Footer (Proposed)` component main (text updated, shape renamed `Footer small print`; instances inherit). No further small-print decision outstanding.
- **D5.1:** mobile-menu recommendation accepted as a dropdown disclosure — toggle button (`aria-expanded`), panel under header, **outside press closes**, Escape closes with focus returned to the button, link activation and resize to ≥768px close; non-modal, no focus trap. **D5.3:** Closing CTA D1 pattern kept as drawn (recreated similar pattern ships).
- **D5.2:** owner asked where the tablet Featured layout is — directed to Penpot page `Home`, board `Home — Featured Creations — Tablet v1` (768×1080; dominant Raspberry Noir full-width above, Pistachio Rose + Passion Fruit Caramel side-by-side beneath). **Default until owner confirms: side-by-side as drawn.** Item remains pending owner's look.
- **D8:** convention accepted — `public/3d/raspberry-noir.glb/.png` and `public/3d/citrus-ember.glb/.png`, supplied by owner in implementation.
- **D2 revised:** `hello@cacaoatelier.com` confirmed; **basic HubSpot implementation** reinstated (superseding §119's no-HubSpot note): browser submission to the HubSpot Forms API from env config (portal/form IDs at setup), field mapping confirmed against the live form schema at setup, success only on confirmed receipt, failure vs uncertain/timeout distinct with no auto-retry, spam via HubSpot form protections TBD at setup. Launch gate: Privacy §§04–08/15 demonstrative/no-provider statements must be updated for live HubSpot processing before go-live (Part VI §VI.7.5).
- **Alt texts APPROVED** (owner: "Ok to your alt text"): Hero "Dark chocolate spheres and a flowing chocolate ribbon on a pale surface, with scattered cocoa crumbs and a broken piece"; Craft "A chocolatier in a white uniform, cap, mask and black gloves sorting cacao beans spread on a tray, a bowl of beans beside them"; Contact "A gloved hand placing a chocolate into an open box of six chocolates, with a flavour card beside it"; Featured Creations reuses the approved slug Main alt texts (§72) for the same assets. Recorded as approved implementation data (cf. §72 pattern); Contact §III.9.3 alt item closed.
- **Status:** all §VI.9/plan §9 decisions settled except D5.2 (owner look pending, default side-by-side as drawn), D1 domain-at-launch (env-configured, by design), D6 animation (implementation-QA), and D3 publication-date-at-launch if it differs. Next: write the final implementer handoff documents (master + per-route specs + board-reference index) incorporating §§118–120.

---

## 121. D5.2 closed (tablet side-by-side kept); Privacy HubSpot revision — DRAFT copy prepared (2026-12-27)

- **D5.2 closed:** owner confirmed **keep** the tablet Featured supporting images side-by-side as drawn (`Home — Featured Creations — Tablet v1`). No homepage carryovers remain open from §VI.9 item 4 except small-print (closed §120), D1 pattern (kept as drawn §120) and mobile-menu behaviour (specified §120).
- **Owner directed:** update the Privacy Policy to reflect the HubSpot decision (§120). Current §9 copy states the form is demonstrative, transmits/stores nothing, no submission provider is connected, no international transfer takes place, retention is hypothetical, and §15 disclaims any connected provider/database. Draft minimal revisions prepared below (tone/structure preserved; purposes §03, rights §11, cookies §07 and analytics §08 unchanged since no analytics will be implemented; §14 mailbox unchanged). **Status: DRAFT pending owner approval — not yet applied to Penpot boards or the privacy handoff doc.**
- **Draft §02 intro:** "Cacao Atelier distinguishes between information provided through its enquiry process and technical information processed by the website's hosting provider." **Draft §2.1:** "When submitting an enquiry through this website's contact form, individuals provide the following information:" (list unchanged) + closing: "Enquiry information submitted through the form is transmitted to our form-processing provider, HubSpot, for the purposes described in this Privacy Policy."
- **Draft §2.3:** replace "through the hypothetical enquiry process" with "through the enquiry form". **Draft §03 intro:** "Personal information submitted through the enquiry form may be used for the following purposes:" (five purposes unchanged); "Any processing would be limited…" → "Processing is limited to purposes that are specified, legitimate, and proportionate to the information involved."; "would not be sold" → "is not sold, rented, or used for unrelated third-party marketing."
- **Draft §04:** "The enquiry process described in this policy uses a dedicated form to receive communications." (field list unchanged) "Submitted enquiries are reviewed by authorised personnel and used to respond to the request, manage relevant correspondence, and arrange appropriate follow-ups." "A third-party form-processing provider, HubSpot, processes and stores submissions on our behalf, subject to appropriate safeguards." "Submitting an enquiry does not automatically subscribe an individual to marketing communications." (sensitive-info paragraph unchanged) closing: "Submitting the form transmits the information you enter to HubSpot, as described above. If you prefer not to use the form, you may contact us by email instead." (demonstrative-form paragraph deleted).
- **Draft §05:** intro present tense ("Cacao Atelier engages third-party service providers…", bullets unchanged); closing: "The providers currently connected to this website are GitHub Pages (website hosting) and HubSpot (contact-form submission processing)." **Draft §06:** "Some third-party service providers, including HubSpot, may process or store information outside the Philippines." (safeguards paragraph present tense); closing: "Enquiry information submitted through the form may therefore be transferred internationally to HubSpot as part of form processing."
- **Draft §09:** present tense throughout; six-month guideline retained as the actual internal guideline ("The six-month period is our chosen internal retention guideline, not a statutory retention requirement."; final paragraph drops "hypothetical"). **Draft §15:** "Cacao Atelier is a fictional brand created for portfolio and demonstration purposes. This Privacy Policy describes how personal information submitted through this website's enquiry form is handled. The website does not operate as an active business; however, when the contact form is submitted, the information entered is transmitted to HubSpot for enquiry processing, as described in §§04–06. No analytics service is connected to this portfolio website." **Last updated:** bump boards' date to the application date when applied (27 December 2026 if applied now).
- **Next:** owner approves/edits this draft (particularly the six-month retention now becoming actual, and the §15 fictional-brand framing) → apply to privacy handoff §9 copy and all Privacy hi-fi boards (wireframes remain historical references), re-verify board heights/overlaps after text-length changes, and close the Part VI deployment-alignment gate for the form provider (analytics remains none, so §08 stands).

---

## 122. Privacy Policy updated for HubSpot on all hi-fi boards; D5.2 closed (2026-12-27)

- **Owner approved the §121 draft ("update it") and confirmed D5.2 keep** (tablet Featured side-by-side as drawn — item closed).
- **Applied:** privacy handoff doc §9 copy + §8.1 distinctions revised to the approved wording (HubSpot-connected form; present-tense §§02–06/09; six-month retention as actual guideline; §15 fictional-brand framing with HubSpot disclosure; §§07–08 unchanged). All **7 Privacy hi-fi boards** (desktop main; tablet/mobile mains + active + dropdown-open states) received the 26 approved text replacements each (shape names preserved) and `Last updated: 27 December 2026`; wireframe boards retain the old copy as historical references.
- **Reflow:** boards reflowed from pre-edit measured gaps (deltas: desktop −31px → 1440×12000, tablet −52px → 768×10325, mobile −182px → 375×15087; boards renamed accordingly, zero doc overlaps on read-back). The reflow gateway-timed-out (504) but completed server-side — verified by read-back before any retry, per the established rule. **Defect caught:** tablet/mobile footer leaves were left offset by the board delta (ground-only move; wrapper-identity exclusion failure, cf. §108) — restored to exact source offsets on all 6 boards (tablet outer/motto/small-print 12.2/134/221; mobile 14/100/233; grounds flush with board bottoms). Desktop footer is a component instance and was unaffected.
- **Verified:** key revised strings read back exact on desktop hi-fi (§§02/04/05/06/09/15 + date), 26/26 replacements applied with no missing shapes on every hi-fi board, zero doc overlaps, footer offsets exact.
- **Status:** Privacy deployment-alignment gate for the form provider is satisfied in copy (HubSpot named; analytics remains none). Remaining §VI.9 items reduce to launch-time configuration (domain, HubSpot IDs, publication date if launch differs) plus the 404 animation QA call in implementation. Next: write the final implementer handoff documents incorporating §§118–122.

---

## 123. Final implementer handoff documents written (2026-12-27)

- **Owner go-ahead given.** Created the three-document implementer handoff set in `docs/`: (1) `cacao-atelier-implementation-handoff.md` (master — authority/precedence incl. superseded items, stack + repo structure, routing/hosting incl. shared `404.html` strategy, tokens, shared shell/components incl. dark-header/mobile-menu specs, no-analytics decision, testing gates, launch-time env configuration); (2) `cacao-atelier-implementation-handoff-routes.md` (per-route specs — Home, Gallery, slug template with carousel/viewer contracts, Contact with the basic-HubSpot contract, Privacy with revised copy/ids/scroll-spy/dropdown, shared 404 with numeral geometry/motion/routing; verbatim-copy sources named per route); (3) `cacao-atelier-implementation-handoff-assets-boards.md` (asset manifest with confirmed slug/Contact mappings and do-not-ship references, complete approved alt-text register — 18 slug + Hero/Craft/Contact + Featured reuse, Penpot board-reference index from the live inventory incl. revised Privacy heights 12000/10325/15087, copy source map, acceptance checklist).
- **Incorporates all settled decisions:** D1 (domain at launch via env, `/assets` storage, **no analytics**), D2 (hello@cacaoatelier.com; basic HubSpot with setup-time mapping/IDs), D3 (Privacy defaults; date 27 December 2026 as applied), D4 (final small print, Penpot component updated §120), D5 (dropdown mobile menu incl. outside-press close; tablet Featured side-by-side kept §121; D1 pattern kept), D6 (404 animation flag, QA call in implementation), D7 (Playwright adopted), D8 (3D file convention), alt texts approved (§120), Privacy HubSpot copy applied (§122).
- **Status:** design-to-code handoff **complete**. Ready to pass to the implementing LLM together with the asset files and Penpot access/exports. Remaining items are launch-time configuration only (production domain, HubSpot portal/form IDs + timeout/spam settings, publication date if launch differs from 27 December 2026, 404 animation QA call, slug 3D asset supply in implementation). No code was written in the design phase.
