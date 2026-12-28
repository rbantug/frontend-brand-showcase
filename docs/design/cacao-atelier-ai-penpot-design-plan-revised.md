# Cacao Atelier --- AI-Assisted Penpot Design Plan

## Purpose

Guide an AI design assistant using Penpot MCP from onboarding through
wireframes, visual exploration, high-fidelity design, responsive design,
and handoff. The owner must approve each stage before the assistant
proceeds.

## Required references

Read `cacao-atelier-design-handoff.md`, this plan, and any applicable
project instructions. The design handoff is the source of truth for
brand direction, scope, approved homepage decisions, content
assumptions, and technical constraints.

## Operating rules

-   Inspect the existing Penpot workspace before making changes.
-   Work one stage, page, or section at a time.
-   Never skip approval gates or proceed without explicit owner
    approval.
-   Do not modify existing assets/pages unless approved.
-   Distinguish approved decisions from proposals.
-   Do not invent copy, product facts, assets, or functionality.
-   Do not add ecommerce features or conventions.
-   Use clear names for pages, frames, components, and layers.
-   Explain decisions in plain language and report exactly what changed.
-   Assume the owner may not know specialist design terminology.

## Stage 0 --- Onboarding and workspace audit

Read the project references and summarise the brand, scope, routes,
homepage sections, imagery direction, and technical constraints. Inspect
Penpot projects/files/pages/frames/components/colour styles/typography
styles and existing assets using Penpot MCP. Identify existing
foundations, gaps, conflicts, dependencies, and questions.

**Deliverable:** project understanding, workspace inventory,
existing/missing foundations, potential issues/questions, and
recommended execution sequence.

**Gate:** read-only stage. Make no Penpot changes. Wait for approval.

## Stage 1 --- Requirements, content, and reference analysis

Resolve design-relevant requirements before wireframing.

When the owner supplies a reference: 1. Analyse layout/composition,
hierarchy, image/text placement, spacing/proportions, typography,
colour, image treatment, and distinctive elements. 2. Clarify what the
owner likes if it is ambiguous. 3. Compare it with the Cacao Atelier
brief. 4. Classify useful aspects as Adopt, Adapt, Avoid, or Conflicts
with an approved decision. 5. Do not copy the reference wholesale. 6.
Explain how useful ideas could be adapted; do not modify Penpot until
approved.

References are best introduced before wireframing, but can also be used
during later feedback/iteration. If approved, organise them on a
`Design References` page with groups such as Hero, Philosophy, Featured
Creations, Craft, Closing CTA, Gallery, Detail, and Contact. Label each
reference's purpose (layout, typography, colour, image treatment, or
interaction).

**Deliverable:** requirements/content summary, reference analysis, and
unresolved questions.

**Gate:** obtain approval before wireframing.

## Stage 2 --- Low-fidelity wireframes

Start with the homepage and work one section at a time.

### Approved homepage structure

1.  **Hero:** large dramatic image-led opening, headline and CTA,
    negative space for copy. Use minimalist dramatic editorial chocolate
    still life---not an art installation.
2.  **Philosophy:** restrained typography-led section, concise copy and
    whitespace, lighter contrasting background, no second full-sized
    image immediately after hero.
3.  **Featured Creations:** asymmetric editorial showcase, three
    creations, one dominant image and two smaller supporting images,
    minimal descriptors, link to `/creations`; no ecommerce cues.
4.  **Craft:** editorial split with process-focused image and concise
    explanatory text; reverse Featured Creations' visual balance where
    practical.
5.  **Closing CTA:** full-width, centered, typography-led section on
    deep cocoa/espresso background; expressive headline, short
    supporting sentence, CTA to `/creations`; no large image.

**Deliverable per section:** purpose/content hierarchy, low-fidelity
desktop wireframe, layout behaviour notes, unresolved content, and
initial responsive considerations.

**Gate:** owner approves homepage wireframe before visual exploration.
Repeat staged process for remaining pages.

## Stage 3 --- Visual direction exploration

Explore two or three materially different concepts for each
section/page, preserving approved structure and brand direction. Explore
warm colours (cream/ivory, cocoa/espresso, terracotta, muted pink, dusty
rose), expressive editorial display typography paired with legible
sans-serif, and refined tactile chocolate imagery. Avoid clutter and
generic ecommerce patterns.

**Deliverable:** concepts, explanation, strengths/trade-offs, and
recommendation.

**Gate:** owner selects or combines a direction before high-fidelity
design.

## Stage 4 --- High-fidelity design

Establish design foundations: colour palette/semantic tokens, typography
families/weights/scale, spacing, layout grid/content widths,
borders/radii/shadows, buttons/forms, and shared components. Propose
exact values for review rather than assuming them. Design shared
header/footer and justified reusable UI components. Keep each homepage
section distinct. After homepage approval, design creations gallery,
creation detail, contact, privacy, and not-found pages.

**Deliverable:** approved high-fidelity desktop frames, component/style
definitions, interaction notes, and implementation considerations.

**Gate:** obtain approval before responsive refinement.

## Stage 5 --- Responsive design

Adapt layouts for tablet and mobile; do not merely scale desktop.
Reconsider stacking/order, image crops/aspect ratios, typography/line
lengths, spacing, navigation, touch targets, the Featured Creations
composition, Craft split layout, and Closing CTA readability.

**Deliverable:** tablet/mobile frames and breakpoint behaviour notes.

**Gate:** obtain approval before validation and handoff.

## Stage 6 --- Validation and handoff

Review brand clarity, hierarchy, section purpose, visual rhythm,
balance, image direction, portfolio-not-ecommerce character,
responsiveness, contrast, keyboard/focus states, touch targets, and
implementation feasibility with Vue 3 and SCSS.

**Handoff:** approved Penpot pages/frames, design foundations/tokens,
component inventory/states, responsive layouts, image/asset requirements
and crop guidance, interaction notes, outstanding questions,
implementation caveats, and final completion report.

## Recommended execution order

1.  Stage 0 --- onboarding/workspace audit.
2.  Stage 1 --- requirements/content/reference analysis.
3.  Stage 2 --- homepage wireframe, section by section.
4.  Stage 3 --- homepage visual exploration.
5.  Stage 4 --- homepage high-fidelity design and foundations.
6.  Stage 5 --- homepage responsive design.
7.  Repeat the staged process for remaining public pages.
8.  Stage 6 --- site-wide validation and handoff.

The owner may change this sequence, but approval gates must not be
bypassed.
