# Cacao Atelier — `/creations/:slug` Wireframe & Design Handoff

**Status:** Route requirements reviewed; proceed within the existing project Stage 0–6 workflow  
**Route:** `/creations/:slug`  
**Purpose:** Reusable creation-detail template for all six creations  
**Primary desktop reference:** 1440 × 900 px  
**Other references:** 1366 × 768 px (short laptop), 768 × 1024 px (tablet portrait), 375 × 812 px (mobile)

---

## 1. Project and brand context

Cacao Atelier is a fictional experimental chocolatier portfolio. Its motto is **“The unexpected is worth tasting.”** The site presents crafted chocolate creations as an editorial portfolio, not an online shop.

Brand character: editorial luxury, contemporary experimentation, tactile craft, approachable premium. The visual language should feel refined and distinctive without becoming stiff, theatrical, cluttered, or conventionally commercial.

**Typography foundation:** Bodoni Moda for expressive display headings; Inter for body copy, navigation, labels, and controls. The logo may use a separately drawn or selected wordmark typeface.

**Shared design foundation:** Reuse the established site header/logo treatment, footer, typography, colour and spacing foundations, and shared components. Do not redesign global foundations as part of this route.

### Non-goals
- No e-commerce, cart, checkout, payment, account, order, or inventory features.
- No product pricing, ratings, stock labels, or shopping-card patterns.
- No route-specific footer redesign.
- No lightbox.
- No carousel autoplay.
- No breadcrumbs.

---

## 2. Route purpose and page sequence

This is one reusable detail-page template populated by creation data.

**Desktop/tablet sequence**
1. Full-bleed creation media stage, occupying the main viewport experience.
2. Transparent header over the media.
3. Stationary creation information at lower-left.
4. Image counter, progress line, and minimal previous/next slide controls at lower-right.
5. Previous / Next Creation navigation at the bottom of the main experience.
6. Existing shared site footer immediately afterward.

**Mobile sequence**
1. Fixed-height image section, approximately 65–75% of the initial viewport height.
2. Header and image controls overlay the image.
3. Scrolling content section below the image: collection label, creation name, descriptor, detailed description, tasting notes, Previous / Next Creation navigation.
4. Existing shared site footer.

**Explicit removal:** Do not include the former closing section, the headline “Continue exploring the unexpected.”, or the “BACK TO THE COLLECTION →” CTA. The header’s `BACK TO CREATIONS` link remains and points to `/creations`.

---

## 3. Structural wireframe references

### Desktop — 1440 × 900 (primary)

```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ CACAO ATELIER                                      BACK TO CREATIONS         │
│                                                                              │
│                                                                              │
│                         FULL-BLEED MEDIA STAGE                               │
│                         image / 3D viewer                                    │
│                                                                              │
│                                                                              │
│  THE COLLECTION · 01 / 06                                  01 / 04           │
│  Raspberry Noir                                           ───────────        │
│  Tart raspberry meets the deep, rich intensity...          ← PREV  NEXT →   │
│                                                                              │
│  Detailed creation description...                                           │
│  Multiple sentences with readable line length.                              │
│                                                                              │
│  TASTING NOTES                                                               │
│  Raspberry · Dark chocolate · ...                                           │
│                                                                              │
│  PREVIOUS CREATION                                  NEXT CREATION            │
│  [Previous name]                                      [Next name]            │
└──────────────────────────────────────────────────────────────────────────────┘
┌──────────────────────────── SHARED SITE FOOTER ──────────────────────────────┐
└──────────────────────────────────────────────────────────────────────────────┘
```

This is a hierarchy map, not a literal pixel layout. At 1440 × 900, use a full-bleed image with `object-fit: cover`; keep the text group lower-left and controls lower-right. The information must remain readable without an opaque panel. Reserve enough width and vertical room for both the detailed description and tasting notes.

### Short laptop — 1366 × 768 (validation)

```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ CACAO ATELIER                                      BACK TO CREATIONS         │
│                                                                              │
│                     FULL-BLEED MEDIA (adaptive crop)                         │
│                                                                              │
│  THE COLLECTION · 01 / 06                                  01 / 04           │
│  Raspberry Noir                                           ───────────        │
│  Short descriptor                                           ← PREV NEXT →    │
│  Compact detailed description...                                            │
│  TASTING NOTES · Raspberry · Dark chocolate · ...                            │
│                                                                              │
│  PREVIOUS CREATION                                  NEXT CREATION            │
└──────────────────────────────────────────────────────────────────────────────┘
```

Validate text, counter, controls, and creation navigation for collisions. Reduce title size, spacing, and insets before compromising legibility. If the complete content cannot fit comfortably, allow controlled vertical scrolling; never clip content or overlap controls.

### Tablet — 768 × 1024 (portrait)

```text
┌──────────────────────────────────────────────┐
│ CACAO ATELIER             BACK TO CREATIONS   │
│                                              │
│                                              │
│          FULL-BLEED MEDIA STAGE              │
│          desktop-style composition          │
│                                              │
│                                              │
│ THE COLLECTION · 01 / 06       01 / 04       │
│ Raspberry Noir                ─────────       │
│ Short descriptor              ← PREV NEXT →  │
│ Detailed description...                      │
│ TASTING NOTES                                │
│ Raspberry · Dark chocolate · ...             │
│                                              │
│ PREVIOUS CREATION       NEXT CREATION        │
└──────────────────────────────────────────────┘
┌────────────── SHARED FOOTER ─────────────────┐
└──────────────────────────────────────────────┘
```

Retain the desktop-style overlay composition, scaled and adapted; do not switch to the mobile content-below-image structure at this reference size. Reduce text width, type scale, and insets. Adjust the dark curved gradient to protect readability. Vertical scrolling is allowed when height is insufficient.

### Mobile — 375 × 812

```text
┌───────────────────────────────────┐
│ CACAO ATELIER   BACK TO CREATIONS │
│                                   │
│                                   │
│        IMAGE SECTION              │
│        approx. 65–75vh             │
│                                   │
│                                   │
│                    01 / 03        │
│                    ───────        │
│                    ← PREV NEXT →  │
└───────────────────────────────────┘
┌───────────────────────────────────┐
│ THE COLLECTION · 01 / 06          │
│                                   │
│ Raspberry Noir                    │
│ Short flavour descriptor          │
│                                   │
│ Detailed description with natural │
│ line lengths and paragraph space. │
│                                   │
│ TASTING NOTES                     │
│ Raspberry · Dark chocolate · ...  │
│                                   │
│ PREVIOUS CREATION                 │
│ [Previous name]                   │
│                                   │
│ NEXT CREATION                     │
│ [Next name]                       │
└───────────────────────────────────┘
┌────────── SHARED FOOTER ───────────┐
└───────────────────────────────────┘
```

Use a portrait crop where suitable. Do not squeeze detailed copy or tasting notes into the image overlay. The content area scrolls naturally. Choose a suitable brand surface colour during visual-direction exploration; this is not yet locked.

---

## 4. Media carousel and content

### Media sequence
- Each creation has **three photography slides**.
- Creations with a working 3D render have a **fourth slide**, always after the three photographs.
- Photo-only creations have three slides.
- The slide count is dynamic: `01 / 03` for photo-only creations, `01 / 04` when the 3D slide is available.
- Do not autoplay.
- No lightbox; imagery remains within the carousel experience.

### Creation information (stationary on desktop/tablet)
1. Collection label, e.g. `THE COLLECTION · 01 / 06`.
2. Creation name (Bodoni Moda).
3. Existing one-line flavour descriptor.
4. Detailed multi-sentence description.
5. Tasting-notes list or compact tags.

All creation information remains stationary while the media changes. Only media, slide counter/progress, and the 3D instruction change. The content width target at desktop is approximately 520–580 px (roughly 40–45% of a 1440 px viewport); adapt responsively.

### Desktop/tablet placement
- Header: logo top-left; `BACK TO CREATIONS` top-right; transparent over image, no solid navigation bar.
- Main copy: lower-left.
- Slide counter and controls: lower-right.
- Previous/Next Creation navigation: bottom of the main experience.
- Shared footer follows immediately; no added closing CTA section.

### Carousel controls
- Minimal text controls only: `← PREV` and `NEXT →`; no circular buttons or filled button containers.
- Counter above controls, e.g. `01 / 04`.
- Fine progress line beneath/near counter; fill indicates active slide and updates for photo and 3D slides.
- Warm ivory controls; subtle hover opacity; Inter Medium uppercase around 11–12 px with restrained letter spacing.
- At first/last slide, disable the unavailable direction without looping. Keep disabled control visible with reduced opacity and no hover response.
- Keyboard left/right arrows navigate slides; mobile/tablet support swipe.
- Prevent accidental slide changes while interacting with the 3D viewer.

### Transition
Use a restrained Soft Dissolve with a very subtle Micro-Parallax:
- Target duration: 600–800 ms.
- Outgoing and incoming media fade with barely perceptible opposing directional movement (about 1–2% of frame).
- No noticeable zoom or dramatic motion.
- Text, header, counter/control placement, and creation navigation remain stationary.
- Use the same transition between photo and 3D slides.
- Respect `prefers-reduced-motion` by reducing/removing parallax and shortening/removing fades while preserving function.

---

## 5. 3D viewer

The 3D object occupies the same media stage and consistent layout position as photography. It must not become a separate technical-looking panel or move around the screen.

- Object is anchored in a consistent position; rotate around its own centre.
- Pointer/mouse drag rotates; touch drag rotates.
- Desktop scroll wheel zoom; mobile/tablet pinch zoom.
- Sensible min/max zoom.
- Reset orientation and zoom whenever the 3D slide becomes active again.
- Zoom must not resize the page or move surrounding elements.
- Initial subtle instruction: `DRAG TO ROTATE`, with a minimal rotation icon.
- Instruction appears only on the 3D slide and fades after first interaction.
- Keyboard controls: rotate left/right, zoom in/out, reset.
- Keyboard controls are hidden during normal viewing and revealed on keyboard focus or interaction. Keep visible while keyboard users navigate; may fade after pointer interaction ends or focus leaves.
- Accessible names and instructions for assistive technology.

### 3D availability rule — important
If WebGL/required 3D capability is unsupported or the 3D viewer cannot initialize, **omit the fourth slide from carousel navigation entirely**. Do not expose a static fallback slide, do not show “STATIC VIEW”, and do not let users navigate to a non-working fourth slide. The counter becomes `/ 03`.

Distinguish this from a transient loading failure after the viewer is considered supported: use the agreed media failure/retry treatment for a temporary failure. Do not silently convert an unsupported viewer into a static fourth slide.

---

## 6. Loading, failure and asset behaviour

### Initial page / creation navigation
- Show a full-page loading overlay covering the entire page, including header and creation copy.
- Message: `PREPARING THE EXPERIENCE`.
- Under the message, show a thin continuous loading line with a subtle moving highlight.
- Dark cocoa background and warm ivory line/text.
- Progress reflects actual required asset loading and 3D initialization, not an arbitrary timer.
- Preload all three photographs and the 3D object where applicable during initial preparation.
- When ready, fade overlay away over approximately 400–600 ms.
- Show the overlay on initial entry, refresh, navigation between creations, and browser back/forward to a creation route, even when assets are cached. Cache makes readiness faster; no artificial minimum delay.
- Always start the page at the top and carousel at slide `01`.

### Failure states
- If initial media fails, remove/fade the overlay rather than blocking indefinitely. Reveal text/content and a media failure placeholder with `TRY AGAIN`.
- On later individual slide failure, keep creation content visible and show the failure/retry treatment in the media stage; do not re-show the full-page overlay.
- Controls stay in their normal positions; temporarily disable navigation only when the target slide is not ready.
- If the carousel JavaScript fails, show the first available photograph as a static image where possible and preserve meaningful content.
- Missing essential identity/name data: graceful error state and link back to `/creations`.
- Detailed description and tasting notes are mandatory content requirements for normal authored creation data. Graceful omission applies only to exceptional data/runtime failure; it is not permission to leave planned content out.
- Log missing or invalid content data for developers.

### Image and caching
- Photography assets use WebP.
- Use browser caching with suitable cache headers and versioned filenames/content hashes.
- Updated assets must fetch correctly when filenames/content change.
- Do not bypass the loading overlay because assets are cached.

---

## 7. Creation navigation and browser behaviour

- Minimal text links at the bottom: `PREVIOUS CREATION` left and `NEXT CREATION` right; creation names beneath.
- No thumbnails, cards, borders, or button containers.
- Unavailable direction at collection boundaries is omitted or visually disabled; never wrap around.
- Clicking a creation link loads the destination route, resets scroll to top, starts at slide `01`, preloads destination media, and shows the same full-page loading overlay.
- Browser Back/Forward work normally. On returning to a creation, reset to top and slide `01`, and show the loading overlay.
- Carousel slide changes do not create browser history entries.
- No carousel-position persistence.
- Logo navigates to `/` and resets homepage to top.
- `BACK TO CREATIONS` navigates directly to `/creations` and resets collection page to top; no custom transition.
- Unknown slug: preserve original URL and render shared 404 component; return HTTP 404 where hosting permits, apply `noindex`, and provide a clear link to `/creations`. Do not redirect to `/404`.
- Missing media does not make the route a 404.

---

## 8. Accessibility and interaction requirements

- Logical tab order through all links and controls.
- Enter/Space activate links and buttons.
- Arrow keys navigate carousel when appropriate; avoid hijacking keys while focus is in unrelated interactive controls.
- Screen readers are informed of current slide and total count.
- Descriptive alt text for photographs.
- Accessible names for carousel controls and 3D controls.
- 3D instruction is available to assistive technology.
- Visible keyboard focus states.
- Respect reduced-motion preferences.
- Touch swipe on mobile/tablet; visible PREV/NEXT controls remain.
- Prevent carousel swipe/drag handling from interfering with 3D manipulation.
- No special Escape behaviour because there is no lightbox.

---

## 9. Content and media inventory

Six creations:
1. **Raspberry Noir** — raspberry + dark chocolate; 3D slide.
2. **Pistachio Rose** — pistachio + rose; photography only.
3. **Passion Fruit Caramel** — passion fruit + caramel; 3D slide.
4. **Matcha Sesame** — matcha + toasted sesame; 3D slide.
5. **Citrus Ember** — chili + citrus + dark chocolate; 3D slide.
6. **Smoked Tea Caramel** — smoked tea + salted caramel; photography only.

Each creation needs three photography assets. A working 3D asset is an additional fourth slide for the four creations listed above. Final collection ordering and per-creation copy/assets should be read from the current approved content source; do not invent or rewrite them.

### Visual differentiation
Keep the overall editorial luxury art direction consistent, but do not make every flavour image look like the same scene with a different background. Differentiate through composition, lighting, silhouette, texture, atmosphere, and flavour cues. Chocolate remains the hero.

---

## 10. SEO, social metadata and analytics

For each creation, provide unique:
- Page title (e.g. `Raspberry Noir — Cacao Atelier`).
- Meta description.
- Canonical URL.
- `og:title`, `og:description`, `og:image`.
- Twitter/X large-image card metadata.

Use the primary creation photograph as the OG image, preferably a dedicated social crop. During implementation, set up six dedicated OG images in cloud storage, ideally 1200 × 630 px (1.91:1), publicly accessible over HTTPS. Store each URL in the corresponding creation data object and populate metadata dynamically. Provider and upload workflow remain undecided until technical implementation planning. Keep storage configuration separate from page components. Use absolute canonical and OG image URLs.

Analytics direction: lightweight, privacy-conscious. Candidate events approved:
- `creation_view`
- `carousel_slide_change`
- `3d_viewer_interaction` (rotation/zoom)
- `previous_creation_click`
- `next_creation_click`
- `back_to_collection_click`

Avoid PII. Respect consent and applicable privacy requirements; choose provider during technical implementation planning and document as appropriate in the Privacy Policy.

---

## 11. Approved vs provisional decisions

### Approved requirements
- Reusable `/creations/:slug` template.
- Four viewport references: 1440×900, 1366×768, 768×1024, 375×812.
- Full-bleed desktop media stage; transparent header; stationary lower-left content; lower-right controls.
- Detailed description and tasting notes are required content.
- Three photographs; optional fourth 3D slide only where supported and available.
- 3D object anchored in the same media stage; rotate and zoom; reset on re-entry.
- Omit fourth slide entirely if 3D is unsupported/unable to initialize.
- Soft Dissolve + very subtle Micro-Parallax; no autoplay; no lightbox.
- Mobile uses a fixed-height image section (65–75% of initial viewport) with content below.
- Tablet preserves desktop-style overlay composition, with scrolling if necessary.
- Full-page initial loading overlay with `PREPARING THE EXPERIENCE` and animated continuous line.
- Preload media; WebP; caching with versioned assets.
- Previous/Next Creation text links; no wrap-around.
- Shared footer follows immediately after creation navigation.
- No closing CTA section.
- Invalid slug uses shared 404 without redirect.
- Browser navigation resets creation route to top and slide 01.
- SEO metadata and privacy-conscious analytics requirements.

### Provisional / leave for design exploration
- Exact curved halftone gradient shape, intensity, and final coverage; user direction is a broad curved sweep beginning to the right of the logo and ending near the upper area of the lower-right counter. Fine regular dots should be subtle and fade with the gradient. Strongest around lower-left, fading toward centre/lower-right. Refine against actual photography.
- Exact desktop text insets, title size, body measure, and gradient strength.
- Exact tablet breakpoints and scaling.
- Mobile content surface colour.
- Exact progress-line dimensions and micro-interaction styling.
- Exact responsive cropping per image.
- Exact loading-line animation treatment.
- Final analytics provider and cloud storage provider.
- Implementation details for 3D technology and asset delivery.

---

## 12. Design LLM / Penpot operating instructions

**Workflow clarification:** Cacao Atelier already has an established Stage 0–6 design workflow, documented in the project-wide AI-assisted Penpot design plan. This route must follow that existing workflow and its existing stage names, numbering, deliverables, and owner-approval checkpoints. This handoff does **not** introduce a second set of stages, gates, or a route-specific process. In particular, do not refer to or track the work as “Gate 1–4”.

The `/creations/:slug` route is being taken through the existing Stage 0–6 process as part of the project's route-by-route design work. Use the project plan as the source of truth for what each stage means and what must be approved before moving on. This document supplies the route-specific requirements and decisions only.

1. Inspect the existing Penpot workspace, project-wide Stage 0–6 plan, and shared design foundation before creating anything.
2. Reuse the existing logo/header/footer and established tokens/components. Do not duplicate or redesign the shared footer.
3. Create a route-specific page/section for `/creations/:slug`; make clear it is one reusable template, not six separate page designs.
4. For the route's structural wireframe work, use the four approved frame sizes. Name frames clearly:
   - `Creation Detail — Desktop — 1440×900`
   - `Creation Detail — Laptop — 1366×768`
   - `Creation Detail — Tablet — 768×1024`
   - `Creation Detail — Mobile — 375×812`
5. Show content hierarchy and layout first. Do not polish the visual style before the structural wireframe has been reviewed and approved under the existing project workflow.
6. Include representative states: photo slide, 3D slide, loading overlay, media failure/retry, first/last carousel slide, and unsupported 3D (three-slide version).
7. Do not invent missing copy or assets. Use approved content and representative placeholders clearly labelled where actual content is unavailable.
8. Keep the image stage consistent across photography and 3D. Do not move the 3D object around the stage.
9. Keep detailed description and tasting notes visible in the planned desktop/tablet composition and in the mobile content section.
10. Do not reintroduce the removed closing CTA.
11. Follow the owner-review checkpoint specified by the existing Stage 0–6 plan. Do not advance to the next existing stage until the owner explicitly approves the current stage's deliverables.
12. Report the exact frames/components/states created, any constraints encountered, and unresolved questions. Distinguish approved decisions from proposals.

**Use the existing project-wide Stage 0–6 process without renumbering, adding parallel gates, or creating duplicate approval checkpoints. Do not interpret provisional route details as approved final styling.**
