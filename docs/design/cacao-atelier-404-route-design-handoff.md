# Cacao Atelier --- 404 Route Design Handoff

## 1. Project context

Cacao Atelier is an experimental, luxury chocolatier portfolio website
built around the idea:

> The unexpected is worth tasting.

This handoff defines the approved design, content, behaviour,
accessibility, metadata, and routing requirements for the custom 404
experience. The next LLM and Penpot MCP should use this document as the
source of truth for wireframing and visual design.

### Existing technical context

-   Vue 3
-   TypeScript
-   Vite
-   vite-ssg
-   Vue Router
-   TresJS
-   SCSS with BEM conventions
-   pnpm
-   Vitest and Vue Test Utils
-   ESLint and Prettier
-   Unhead
-   Hosted on GitHub Pages

The site is a portfolio, not a functioning commerce platform. There is
no cart, checkout, payment, account, order, inventory, backend, or
customer database.

### Existing design system

**Typography** - Display: Cormorant Garamond - Body/UI: Inter

**Core palette** - Warm Ivory: `#F5EEE2` - Rose: `#E8D5D0` - Deep Cocoa:
`#241509` - Espresso: `#3B2417` - Cocoa: `#4A2E1E` - Muted on Light:
`#6B584A` - Muted on Rose: `#5E423A` - Supporting on Dark: `#E8D9C8` -
Terracotta: `#C07A5B`

**Responsive breakpoints** - Desktop: 1024px and above - Tablet:
768--1023px - Mobile: below 768px

**Reference board sizes** - Desktop: 1440px - Tablet: 768px - Mobile:
375px

**Layout conventions** - Desktop page margins: 96px; standard content
width: 1248px - Tablet page margins: 48px - Mobile page margins: 24px -
Spacing scale: 8, 16, 24, 32, 48, 64, 96px - Sharp corners; avoid
shadows.

The 404 page should reuse the established design system and shared
components wherever appropriate.

------------------------------------------------------------------------

## 2. Route purpose and experience

The 404 route helps visitors recover gracefully when they request a URL
that does not exist.

The page should feel like a deliberate part of Cacao Atelier rather than
a generic error screen. Its creative direction is **unexpected and
experimental**, expressed primarily through oversized editorial
typography.

The experience should: - Clearly communicate that the requested page
cannot be found. - Preserve the brand's understated, editorial tone. -
Provide one obvious route back to the website. - Avoid unnecessary
choices, visual clutter, or technical explanations. - Work consistently
for direct visits, in-app navigation, and refreshes of unknown URLs.

Do not redirect visitors automatically to the homepage.

------------------------------------------------------------------------

## 3. Approved creative direction

### Direction

**Unexpected and experimental**, with experimental typography as the
dominant visual treatment.

The artwork consists of oversized, cropped `404` numerals. Typography
itself is the artwork; do not add a separate illustration or photograph.

### Colour and type

-   Page background: Deep Cocoa `#241509`
-   Numerals: Warm Ivory `#F5EEE2`
-   Numeral typeface: Cormorant Garamond
-   Numerals are solid Warm Ivory.

Do not add: - Gradients - Texture or grain - Outlines - Shadows -
Opacity variations - Decorative visual effects

### Composition

-   Use three oversized numerals as separate graphic elements.
-   The numerals may slightly overlap.
-   Position and size each numeral independently to create an
    asymmetrical composition.
-   Artwork spans the full available width; it is not constrained by the
    standard content container.
-   Desktop and tablet artwork should be offset to the right.
-   Mobile positioning may shift left if that creates a better
    composition.
-   Preserve the slightly overlapping character on mobile, reducing
    overlap only as needed for legibility.
-   Keep intentional numeral cropping contained within the artwork
    region. It must not create horizontal page scrolling.

The precise scale, coordinates, overlap, crop, and responsive artwork
proportions are intentionally deferred to wireframing and high-fidelity
design.

### Artwork region

-   Provide a dedicated artwork region with responsive dimensions and a
    minimum height.
-   It may expand when needed to preserve the composition.
-   The supporting message must remain prominent and readable; artwork
    must not push it out of view or make it feel secondary to the point
    of being missed.
-   On desktop, the composition is artwork-first visually, while the
    supporting content remains immediately visible.
-   On tablet and mobile, the artwork may take more vertical space and
    the page may scroll.

### No image assets

Do not introduce an illustration, product photograph, packaging
photograph, or other image. The oversized numerals are the complete
artwork.

------------------------------------------------------------------------

## 4. Page structure and layout

### Shared header

-   Retain the existing shared site header.
-   Adapt it for the Deep Cocoa background using the existing supported
    theme or variant.
-   Use the appropriate light-coloured logo and navigation treatment
    with sufficient contrast.
-   The header background should be continuous Deep Cocoa, without a
    divider or separate panel.
-   Keep the header in normal document flow; it is not sticky.
-   Retain the shared responsive navigation and all existing
    interactions, including the existing mobile navigation.
-   Do not create a duplicate 404-specific header component.

### Main page content

The page has two primary visual regions: 1. Oversized `404` typography
artwork. 2. Supporting message and recovery link.

The supporting content: - Uses the standard site content container and
responsive page margins. - Is positioned in normal document flow after
the artwork region. - Is not anchored to the bottom of the viewport. -
Is left-aligned on desktop, tablet, and mobile. - Must have a
comfortable readable measure. Whether the final measure is a narrow
editorial column (approximately 380--440px) or a medium column
(approximately 480--560px) is to be decided during wireframing and
high-fidelity design. - Must remain high contrast and immediately
readable.

### Footer

Remove the shared footer from this route. Do not replace it with a
custom 404 footer.

### Desktop viewport requirement

Under normal desktop viewport conditions, the complete experience should
fit within one viewport: - Shared header - Artwork - Eyebrow - Main
message - Description - Recovery link

Do not achieve this by clipping content or making the supporting copy
too small. If the viewport is unusually short, allow the page to scroll
rather than clipping or hiding content.

### Tablet

-   Right-offset artwork direction.
-   Scrolling is permitted if needed to preserve the composition and
    readable content.
-   Retain the shared responsive header.

### Mobile

-   Use a dedicated mobile art direction rather than merely scaling down
    the desktop composition.
-   A left-offset artwork arrangement is a candidate, not a fixed
    requirement; decide based on the actual composition.
-   Give the artwork a generous area.
-   Keep supporting content in normal flow after the artwork.
-   Scrolling is expected and permitted.
-   Retain the shared header and existing mobile navigation.
-   Keep all supporting copy left-aligned.
-   Prevent horizontal page overflow.

------------------------------------------------------------------------

## 5. Exact approved copy

Use the following copy verbatim.

**Eyebrow**

`A LITTLE DETOUR`

**Heading**

`A missing piece in the collection.`

**Description**

`This page seems to be elsewhere. Let's take you back to something worth discovering.`

**Recovery link**

`BACK TO HOME →`

Do not add a secondary recovery link such as "Explore creations." There
is only one recovery action.

### Copy styling

-   Keep all supporting copy left-aligned across breakpoints.
-   The eyebrow is retained as a small editorial introduction.
-   The heading should be prominent and readable.
-   The description must remain comfortably legible.
-   The recovery action reuses the site's existing text-link styling,
    adapted for the dark background.
-   Do not style the recovery link as a button.
-   Use Warm Ivory for the link, with the existing hover and focus
    behaviour adapted for Deep Cocoa. Terracotta may be used sparingly
    if consistent with the established interaction system.
-   Preserve a clear visual distinction between the recovery link and
    surrounding copy.

------------------------------------------------------------------------

## 6. Animation and motion

### Approved animation concept

Use a subtle, staggered entrance for the three numerals: - Each numeral
enters with a short upward movement and fade-in. - The three numerals
appear in a staggered sequence. - The animation runs once; it does not
loop or continue moving. - Supporting copy remains static and visible
immediately. Do not delay or animate the copy in a way that makes the
recovery action unavailable at page load. - Avoid layout shifts.

The exact duration, easing, and stagger interval are to be determined
during implementation and visual QA.

### When the animation runs

The entrance animation replays whenever the 404 route is entered,
including: - Direct visit - In-app navigation to an unknown route -
Browser Back or Forward returning to the 404 route

Animation should also work on mobile.

### Reduced motion

Respect `prefers-reduced-motion`: - Render the complete composition
immediately. - Do not run the entrance animation. - Do not replace it
with another movement effect.

### Visual QA fallback

The animation is provisional pending visual assessment. If the staggered
entrance does not improve the experience or feels distracting, use a
static composition instead.

------------------------------------------------------------------------

## 7. Interaction and navigation behaviour

### Recovery link

The only recovery action is `BACK TO HOME →`.

-   When the application is running, use Vue Router to navigate to `/`.
-   Reset scroll position to the top when navigating home.
-   When the visitor is viewing GitHub Pages' directly served `404.html`
    outside the running application context, normal browser navigation
    to `/` is acceptable.
-   Preserve keyboard accessibility and a visible focus indicator.
-   Give the link a clear accessible name.

### Browser history

-   Browser Back and Forward must behave normally.
-   Do not intercept, disable, or override browser history navigation.
-   Preserve the original invalid URL in the address bar while the 404
    experience is displayed.
-   The URL changes to `/` only when the visitor activates the recovery
    link.

### No automatic navigation

-   Do not automatically redirect to `/`.
-   Do not redirect to a dedicated `/404` URL.
-   Do not rewrite the invalid URL merely to display the 404 experience.
-   Do not automatically move keyboard or screen-reader focus on page
    load.

------------------------------------------------------------------------

## 8. Accessibility requirements

Accessibility is a core requirement, not a later enhancement.

### Semantic structure and reading order

-   Use the page's main content landmark.
-   Set the browser document title to `Page Not Found — Cacao Atelier`.
-   Include a semantic, visually hidden heading: `404 — Page Not Found`.
-   Treat the oversized visible `404` artwork as decorative and set it
    to `aria-hidden="true"`.
-   Ensure the accessible reading order prioritizes the explanatory copy
    and recovery action rather than announcing decorative numerals.

The intended semantic order is: 1. Page title / document title context.
2. Visually hidden heading: `404 — Page Not Found`. 3. Eyebrow:
`A LITTLE DETOUR`. 4. Visible message heading:
`A missing piece in the collection.` 5. Description. 6. Recovery link.

The visual artwork may appear above the supporting copy, but the DOM and
assistive-technology reading order should remain copy-first. Implement
the visual arrangement without creating a confusing or contradictory
reading sequence.

### Focus behaviour

-   Do not force focus to the heading, artwork, or recovery link on page
    load.
-   Preserve normal browser focus behaviour.
-   The copy-first semantic structure should allow screen-reader users
    to reach the explanatory message immediately through normal
    reading/navigation commands.
-   If a shared Skip to main content link exists, retain it.
-   The skip link should target the main content landmark. The target
    should be programmatically focusable (for example, `tabindex="-1"`)
    without being added to the ordinary Tab sequence.
-   The recovery link must be keyboard accessible.
-   Provide a strong, clearly visible focus indicator against Deep
    Cocoa.

### Contrast and readability

-   Maintain sufficient contrast for every text element and interactive
    state.
-   Do not sacrifice the supporting copy's legibility to preserve the
    artwork.
-   Do not use animation to communicate the error state or the recovery
    action.

### Reduced motion

Follow the reduced-motion requirements in Section 6.

------------------------------------------------------------------------

## 9. Metadata and indexing

-   Document title: `Page Not Found — Cacao Atelier`
-   Add `noindex` so the 404 page is not indexed as a normal content
    page.
-   Do not create a dedicated Open Graph image.
-   Retain the site's default social-sharing metadata where appropriate.
-   The original invalid URL remains in the browser address bar.
-   Do not redirect to the homepage or a dedicated `/404` path.

The server response for an unknown URL must be an actual HTTP
`404 Not Found`, not a `200 OK` response containing a visually rendered
error page.

------------------------------------------------------------------------

## 10. GitHub Pages and Vue Router integration

The site is hosted on GitHub Pages. The implementation must support both
server-level unknown paths and client-side unknown routes while
presenting the same approved 404 experience.

### Direct requests and refreshes

-   GitHub Pages should serve the custom `404.html` for an unknown URL.
-   The response must carry the actual HTTP status `404 Not Found`.
-   A visitor who directly enters an unknown URL should see the custom
    404 design.
-   Refreshing an unknown URL should show the same custom 404
    experience.
-   The original requested URL should remain in the address bar.

### In-app navigation

-   Configure the Vue Router catch-all route so navigation to an unknown
    in-app path renders the same 404 experience.
-   Do not redirect to `/` or to a separate `/404` route.
-   Preserve the requested invalid URL.
-   Valid routes must remain unaffected.

### Shared implementation

The GitHub Pages `404.html` experience and Vue Router catch-all should
share the same 404 page implementation/design wherever technically
feasible. Avoid duplicating the page's markup, copy, styling, and
interaction logic.

The implementation must account for the distinction between: - A
directly served static `404.html` document from GitHub Pages. - A 404
component rendered by Vue Router while the application is already
running.

The recovery link must work correctly in both contexts, as described in
Section 7.

### Routing validation

Test at minimum: - Direct request to an unknown URL. - Refresh while on
an unknown URL. - In-app navigation to an unknown route. - Browser Back
and Forward into and out of the 404 route. - Recovery link to `/`. -
Preservation of the invalid URL before recovery. - Correct HTTP 404
response for direct unknown-path requests. - Valid routes remain
unaffected.

------------------------------------------------------------------------

## 11. Implementation constraints

-   Reuse the shared header and existing responsive navigation.
-   Do not create a duplicate 404-specific header.
-   Do not render the shared footer on this route.
-   Do not add image or illustration assets.
-   Do not add a loading overlay, spinner, or external asset dependency.
-   Do not add a secondary recovery action.
-   Do not redirect automatically.
-   Do not intercept browser Back or Forward.
-   Do not introduce horizontal page scrolling.
-   Avoid layout shifts during the numeral entrance animation.
-   Keep supporting copy visible immediately.
-   Respect the established typography, palette, spacing, and responsive
    system.
-   Use the existing project conventions and component architecture.

------------------------------------------------------------------------

## 12. Decisions intentionally deferred to wireframe, high-fidelity design, or implementation

The following are not unresolved product decisions; they are details
intentionally left flexible so the design can be evaluated in context:

-   Exact numeral font sizes, positions, rotation (if any), overlap, and
    cropping.
-   Exact artwork-region height and responsive dimensions.
-   Whether the mobile composition should be left-offset or use another
    balanced arrangement.
-   Exact supporting-copy column width within the approved editorial
    range.
-   Exact spacing between artwork and supporting copy.
-   Exact numeral animation duration, easing, and stagger timing.
-   Fine adjustments needed to fit the complete page within a normal
    desktop viewport.
-   The precise way the static GitHub Pages `404.html` entry and Vue
    Router catch-all share the same page implementation.

Do not treat these deferred details as permission to change the approved
direction, copy, route behaviour, or accessibility requirements.

------------------------------------------------------------------------

## 13. Design deliverables

The next design stage should produce:

1.  A desktop 404 wireframe and high-fidelity design.
2.  A tablet adaptation.
3.  A mobile adaptation with deliberate art direction.
4.  Clear representation of the shared header and the absence of a
    footer.
5.  The complete supporting copy and recovery link in each relevant
    layout.
6.  Responsive behaviour showing how the numeral artwork crops and
    repositions.
7.  Interaction/state notes for the recovery link, keyboard focus, and
    reduced motion.
8.  Notes for the implementation team covering the shared
    static/client-side 404 experience.

Use the established reference board sizes: - Desktop: 1440px - Tablet:
768px - Mobile: 375px

------------------------------------------------------------------------

## 14. Validation checklist

### Visual and responsive

-   [ ] Deep Cocoa background is used throughout.
-   [ ] Oversized Warm Ivory `404` numerals are the sole artwork.
-   [ ] Numerals are asymmetrical, independently positioned, and may
    slightly overlap.
-   [ ] Desktop and tablet artwork is right-offset.
-   [ ] Mobile uses a deliberate responsive composition.
-   [ ] Intentional cropping does not cause horizontal page scrolling.
-   [ ] Supporting content is left-aligned and immediately readable at
    all breakpoints.
-   [ ] Desktop fits header, artwork, copy, and recovery link in one
    normal viewport.
-   [ ] Short desktop viewports scroll rather than clip content.
-   [ ] Tablet and mobile can scroll when needed.
-   [ ] Shared header and mobile navigation are retained.
-   [ ] Footer is absent.
-   [ ] No image, illustration, loading overlay, or spinner is
    introduced.

### Copy and interaction

-   [ ] Approved copy is reproduced verbatim.
-   [ ] Only one recovery action is present.
-   [ ] Recovery link uses text-link styling, not button styling.
-   [ ] Recovery link navigates to `/`.
-   [ ] In-app navigation to `/` resets scroll to the top.
-   [ ] Original invalid URL is preserved until recovery is activated.
-   [ ] Browser Back and Forward behave normally.
-   [ ] No automatic redirect occurs.

### Motion and accessibility

-   [ ] Numeral entrance is subtle, staggered, and plays once.
-   [ ] Supporting copy is static and visible immediately.
-   [ ] No layout shift occurs.
-   [ ] Reduced-motion preference disables the animation.
-   [ ] Decorative numerals are hidden from assistive technology.
-   [ ] A visually hidden `404 — Page Not Found` heading is present.
-   [ ] Semantic reading order prioritizes the supporting copy.
-   [ ] No forced focus movement occurs on page load.
-   [ ] Skip link is retained if available and targets main content.
-   [ ] Recovery link is keyboard accessible.
-   [ ] Focus indicators and text contrast are clear.

### Metadata and routing

-   [ ] Document title is `Page Not Found — Cacao Atelier`.
-   [ ] `noindex` is present.
-   [ ] No dedicated Open Graph image is created.
-   [ ] GitHub Pages serves the custom `404.html` for direct unknown
    URLs.
-   [ ] Direct unknown-path response is HTTP `404 Not Found`.
-   [ ] Refreshing an unknown URL displays the same custom 404.
-   [ ] Vue Router catch-all displays the same experience for in-app
    unknown routes.
-   [ ] Invalid URL is not rewritten or redirected.
-   [ ] Valid routes remain unaffected.
-   [ ] Recovery works from both static and in-app contexts.

------------------------------------------------------------------------

## 15. Approval boundary

This handoff records the decisions approved during the 404 route
discovery process. The design and implementation stages may refine
visual details that were explicitly deferred, but must not silently
change:

-   The experimental oversized-typography direction.
-   The approved colour treatment and exact copy.
-   The shared responsive header and absence of footer.
-   The single `BACK TO HOME →` recovery action.
-   The copy-first accessible reading order and decorative treatment of
    the numerals.
-   Reduced-motion behaviour.
-   Preservation of the invalid URL and normal browser history.
-   GitHub Pages' actual HTTP 404 response and Vue Router catch-all
    behaviour.
-   The absence of automatic redirects.

If a genuine technical constraint makes any approved requirement
infeasible, document the constraint and propose an explicit decision for
approval rather than silently substituting another behaviour.
