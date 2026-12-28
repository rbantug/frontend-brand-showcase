# Cacao Atelier --- Design Handoff

## Project overview

Cacao Atelier is a fictional experimental chocolatier portfolio, not an
online shop. Motto: "The unexpected is worth tasting." The brand should
feel modern, artistic, experimental, approachable, and premium without
being stiff.

## Visual direction

Use editorial luxury with contemporary experimentation: deliberate
composition, strong hierarchy, generous whitespace, warm colour, and
refined tactile chocolate imagery.

-   Palette direction: cream/ivory, cocoa/espresso browns, terracotta,
    muted pink, dusty rose. Exact values remain open.
-   Typography: expressive editorial display face paired with a legible
    sans-serif. Exact families and scale remain open.
-   Imagery: tactile, refined, distinctive, controlled colour,
    purposeful composition, dramatic but uncluttered.

### Hero imagery --- approved

Minimalist, dramatic luxury editorial chocolate still life. Dark
chocolate is the main subject, with a few irregular crafted forms,
natural flowing composition, subtle curved ribbons/texture, warm cream
or neutral background, directional studio light, rich shadows, and
espresso/cocoa tones with subtle caramel notes. Wide horizontal
composition (approximately 16:9) with negative space for headline and
CTA.

Avoid museum/gallery/exhibition settings, pedestals, plinths,
architectural installations, monoliths, rigid geometric arrangements,
floating objects, clutter, excessive splashes, packaging, and kitchen
scenes. It must read as editorial food photography, not an art
installation.

## Scope and routes

This is a portfolio/gallery website. Do not add cart, checkout,
payments, accounts, orders, inventory, prices, ratings, or purchase
controls.

Routes: `/`, `/creations`, `/creations/:slug`, `/contact`, `/privacy`,
and not-found.

## Homepage structure and approved decisions

Each homepage section is its own component. `HomePage.vue` composes the
sections in this order.

### 1. Hero --- approved

Large, dramatic, image-led opening with brand headline and clear CTA.
Use the approved editorial chocolate still-life direction and preserve
negative space for text.

### 2. Philosophy --- approved

Typography-led and restrained, with a strong headline, concise copy,
generous whitespace, and optionally short concepts such as
Experimentation, Discovery, and Craft. Use a contrasting lighter
background such as ivory or muted pink. Do not place another full-sized
image immediately after the hero. This section explains the brand's
beliefs and approach, not a long company history. "Beyond the Expected"
is a possible headline direction.

### 3. Featured Creations --- approved

Use an asymmetric editorial showcase, not a conventional equal-sized
grid: - Three featured creations. - One dominant large image and two
smaller supporting images alongside. - Unequal proportions, deliberate
alignment, and generous whitespace. - Minimal creation names and flavour
descriptors. - Simple "Explore all creations" link to `/creations`.

Avoid ecommerce conventions: prices, ratings, availability labels,
shopping/cart buttons, and repetitive product cards. The featured
selection/order can be refined during design; the asymmetric layout is
the approved decision.

### 4. Craft --- approved

Use an editorial split layout: - One process-focused image on one
side. - A supporting headline and concise explanatory copy on the
other. - Imagery may show hands tempering chocolate, a close-up of
chocolate being worked, or another authentic process detail. - Keep the
section balanced and informative, not another hero. - Reverse the
Featured Creations visual balance where practical---for example, text
left and image right---to create visual movement.

The structure resembles an image-and-text features section, but the
content must focus on process and craftsmanship.

### 5. Closing CTA --- approved

Use a bold, typography-led closing section rather than another
image-heavy section: - Full-width section with centered content. -
Contrasting deep cocoa or espresso background. - Large expressive
headline and one short supporting sentence. - Clear link/button leading
to `/creations`. - Optional subtle texture or restrained decorative
detail. - No large hero-style image.

Suggested copy direction: - Headline: "Curiosity tastes different." -
Supporting copy: "Discover unexpected flavour combinations and creations
that challenge the familiar." - CTA: "Explore our creations"

These are suggested lines and may be refined during content/design
review.

## Approved homepage visual rhythm

1.  Hero --- dramatic and image-led.
2.  Philosophy --- quiet, typography-led, generous whitespace.
3.  Featured Creations --- image-led asymmetric editorial showcase.
4.  Craft --- balanced editorial split with process image and text.
5.  Closing CTA --- bold, centered, typography-led, deep cocoa/espresso
    background.

The sequence deliberately alternates visual intensity. Do not make every
section compete with a large image.

## Provisional creations

  Creation                Flavour direction                 Presentation
  ----------------------- --------------------------------- --------------
  Raspberry Noir          Raspberry + dark chocolate        3D
  Pistachio Rose          Pistachio + rose                  Photography
  Passion Fruit Caramel   Passion fruit + caramel           Photography
  Matcha Sesame           Matcha + toasted sesame           Photography
  Citrus Ember            Chili + citrus + dark chocolate   3D
  Smoked Tea Caramel      Smoked tea + salted caramel       Photography

Treat this as provisional portfolio content; do not assume every
creation uses the same media treatment.

## Technical context

Vue 3, TypeScript, Vite, vite-ssg, Vue Router, TresJS, SCSS/BEM, pnpm,
Vitest, Vue Test Utils, ESLint, Prettier, Unhead, HubSpot Forms API, and
GitHub Pages. No Pinia initially; prefer Composition API/local state
unless a demonstrated requirement justifies shared state.

## Design guidance

Treat approved decisions as constraints. Distinguish decisions from
proposals and unresolved details. Do not invent claims, facts, assets,
or features. Keep each homepage section as its own component. Design
responsively rather than shrinking desktop layouts. Consider
accessibility, readable contrast, keyboard use, and reduced motion.
Prefer effects that are feasible with the stated stack.
