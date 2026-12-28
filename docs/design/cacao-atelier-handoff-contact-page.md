# CACAO ATELIER — CONTACT ROUTE DESIGN HANDOFF

**Route:** `/contact`  
**Project:** Cacao Atelier  
**Document purpose:** Design and implementation-planning handoff  
**Status:** Route specification approved; visual design not yet started  
**Receiving agent:** Design LLM with Penpot MCP

---

## 1. PURPOSE OF THIS HANDOFF

Design and validate the `/contact` route using the approved requirements in this document.

The Contact page should feel like a refined, personal invitation to start a conversation with Cacao Atelier.

It is not a generic business contact page, customer support centre, or e-commerce enquiry system.

The page must support three primary enquiry categories:

1. Custom chocolate enquiries.
2. Collaboration proposals.
3. General questions.

The design must communicate the brand's craftsmanship and personality while making the enquiry process straightforward.

### Important workflow instructions

- Continue using the existing project-wide Stage 0–6 process.
- Do not create a separate workflow or introduce duplicate stages.
- Follow the existing approval and validation gates.
- Do not skip stages.
- Do not proceed beyond an owner-approval gate without explicit approval.
- Treat this document as the approved route specification.
- Visual direction must be explored and approved separately through the existing design process.
- Do not treat technical implementation decisions deferred to Stage 8 as already completed.

The receiving LLM is responsible for translating the approved requirements into the appropriate design-stage deliverables.

---

# 2. PROJECT CONTEXT

Cacao Atelier is a fictional experimental chocolatier portfolio.

**Brand motto:** The unexpected is worth tasting.

### Brand character

- Modern.
- Artistic.
- Experimental.
- Approachable.
- Premium.
- Refined without being overly formal.

### Overall creative direction

Editorial luxury combined with contemporary experimentation.

The website should feel like a carefully curated chocolate portfolio rather than an online shop.

### Existing design foundations

The established design system includes:

**Typography**
- Cormorant Garamond
- Inter

**Core colours**
- Ivory / Cream: `#F5EEE2`
- Rose: `#E8D5D0`
- Deep Cocoa: `#241509`
- Espresso: `#3B2417`
- Cocoa: `#4A2E1E`
- Muted on Light: `#6B584A`
- Muted on Rose: `#5E423A`
- Supporting on Dark: `#E8D9C8`
- Terracotta: `#C07A5B`

These are existing project foundations, not instructions to apply every colour to this route.

The Contact page must remain consistent with the established design system and shared components.

Refer to the existing Penpot Design Foundations and previously approved route designs rather than recreating or redefining the design system.

---

# 3. APPROVED PAGE STRUCTURE

The Contact page contains four sections, in this order:

1. Introduction.
2. Main contact section.
3. FAQ.
4. Shared footer.

There is no separate closing CTA.

The shared footer immediately follows the FAQ.

## 3.1 Introduction

**Eyebrow:**

`GET IN TOUCH`

**Heading:**

`Let's start a conversation.`

**Supporting copy:**

"Whether you have a custom creation in mind, a collaboration to explore, or simply a question, we'd love to hear from you."

The introduction should establish a welcoming tone without introducing unnecessary information.

## 3.2 Main contact section

Desktop:
- Two-column arrangement.
- Photograph on the left.
- Enquiry form on the right.

Tablet:
- Retain two columns if both remain comfortably readable.
- Otherwise, adapt to a stacked layout.

Mobile:
1. Enquiry form.
2. Packaging photograph.
3. Direct email alternative.

The form must take priority on mobile.

The exact visual composition, proportions, spacing, backgrounds, and alignment must be explored during the visual design stage.

---

# 4. PHOTOGRAPHY REQUIREMENTS

## 4.1 Approved photographic direction

The selected direction is:

**Hands of a chocolatier carefully placing bonbons into official Cacao Atelier packaging.**

The photograph should communicate:
- Human touch.
- Craftsmanship.
- Careful preparation.
- Finished chocolates.
- Packaging materials subtly visible.

The image should have a controlled editorial lighting approach and remain consistent with the existing brand photography.

It is a supporting photograph, not the primary focus of the page.

## 4.2 Restrictions

- One supporting photograph only.
- No additional gallery.
- No collection of unrelated chocolate photographs.
- No caption.
- No catalogue-like presentation.

## 4.3 Image accessibility and loading

Suggested alternative text:

"A chocolatier carefully placing handcrafted chocolate bonbons into Cacao Atelier packaging."

Refine this once the final photograph is selected.

Additional requirements:
- Reserve the image's layout dimensions before loading.
- Prevent layout shifts.
- Provide a restrained fallback if loading fails.
- Do not introduce a full-page loading overlay.

## 4.4 Outstanding asset

The official packaging photograph is not yet supplied.

Do not invent or assume that a final image asset exists.

Final image selection, crop, treatment, dimensions, and hosting will be addressed during the appropriate design and implementation stages.

---

# 5. DIRECT EMAIL ALTERNATIVE

The email alternative appears beneath the packaging photograph.

**Text:**

`Prefer email?`

`Write to us at hello@cacaoatelier.com →`

The address is a placeholder and must be confirmed before deployment.

Once confirmed, implement the link using `mailto:`.

Do not invent a different email address.

---

# 6. CONTACT FORM SPECIFICATION

## 6.1 Form heading

`Send us an enquiry`

## 6.2 Approved fields

| Field | Requirement |
|---|---|
| Name | Required |
| Email address | Required |
| Enquiry type | Required |
| Subject | Optional |
| Message | Required |
| Privacy consent | Required |

All fields must be full-width.

This applies across desktop, tablet, and mobile.

The exact spacing and visual arrangement remain subject to visual exploration.

## 6.3 Enquiry type options

The dropdown contains:

1. Custom Chocolate Enquiry
2. Collaboration
3. General Question
4. Other

There must be no preselected option.

Placeholder:

`Select an enquiry type`

The visitor must actively select an option.

## 6.4 Required-field indicators

Use subtle asterisk indicators.

Include:

`* Required fields`

The optional Subject field must be clearly identified as optional.

## 6.5 Message field

- Multiline text input.
- Maximum length: 2,000 characters.
- Live character counter.
- Clear indication when the limit is reached.
- Accessible announcement of remaining characters where appropriate.

## 6.6 Privacy consent

The checkbox must be unchecked by default.

Consent copy:

"I have read and agree to the Privacy Policy and consent to Cacao Atelier using my information to respond to my enquiry."

The Privacy Policy text links to `/privacy`.

Additional reassurance beneath the checkbox:

"Your information will only be used to respond to your enquiry. Read our Privacy Policy for details."

This statement must be checked against the actual privacy policy and data-processing arrangements before deployment.

## 6.7 Excluded fields and features

Do not add:
- Phone number.
- Physical address.
- Delivery address.
- Budget.
- File attachments.
- Customer accounts.
- Payment information.
- Unnecessary personal information.

This is a portfolio website, not an e-commerce platform.

---

# 7. FORM VALIDATION

Validation takes place when the visitor attempts to submit the form.

Do not display validation errors immediately when the page loads.

### Required behaviour

1. Validate all required fields.
2. Validate email format.
3. Display errors beside their relevant fields.
4. Move focus to the first invalid field after submission.
5. Clear an individual error when its field is corrected.
6. Distinguish field-validation errors from submission errors.

### Accessibility

- Use actual form labels.
- Associate errors with their corresponding inputs.
- Maintain logical keyboard navigation.
- Provide visible focus indicators.
- Ensure required-field information is accessible to screen readers.

---

# 8. SUBMISSION STATES

The form must account for four possible outcomes.

## 8.1 Successful submission

Only show success after HubSpot confirms receipt.

Success message:

"Thank you for reaching out. Your enquiry has been received. We'll be in touch soon."

Behaviour:
- Replace the form fields with the success message.
- Clear all entered fields.
- Move keyboard focus to the success message.
- Announce the confirmation to screen readers.
- Do not redirect the visitor.
- Do not introduce a separate Submit Another Enquiry button.

## 8.2 Submission failure

Approved error message:

"We couldn't send your enquiry. Please try again or contact us by email."

Behaviour:
- Display the error clearly near the form.
- Announce the error to screen readers.
- Preserve all entered information.
- Allow the visitor to retry.
- Keep the email alternative available.

## 8.3 Uncertain submission / timeout

Approved message:

"We couldn't confirm whether your enquiry was received. Please contact us by email before trying again."

This state is distinct from a definite submission failure.

Behaviour:
- Do not automatically resubmit.
- Do not automatically retry.
- Preserve the entered information.
- Clearly explain that receipt could not be confirmed.
- Direct the visitor to the email alternative to avoid accidental duplicate enquiries.

A timeout does not necessarily mean HubSpot rejected the submission.

## 8.4 Submission loading

Button label:

`SENDING…`

Behaviour:
- Prevent duplicate submissions.
- Disable the submit control while the request is in progress.
- Keep loading feedback within the form.
- Keep the rest of the page usable.

## 8.5 Button behaviour

Default label:

`SEND ENQUIRY`

Provide appropriate hover, focus, and pressed states.

The mobile button width is provisional.

A full-width mobile button is one option to explore during visual design, not a mandatory requirement.

Desktop and tablet button width should also be determined during visual exploration.

---

# 9. FORM DATA HANDLING

Approved behaviour:

| Situation | Expected result |
|---|---|
| Initial page load | Empty form |
| Refresh | Empty form |
| Validation failure | Preserve input |
| Submission failure | Preserve input |
| Uncertain submission | Preserve input |
| Successful submission | Clear input |
| Navigating away during submission | Do not block navigation |

Do not use local or session storage to preserve incomplete form entries.

---

# 10. TECHNICAL INTEGRATION REQUIREMENTS

The planned form submission method is the HubSpot Forms API.

### Approved direction

- HubSpot Forms API.
- No custom backend.
- No custom database.
- No automated confirmation email.
- No unnecessary CRM automation.
- Use available HubSpot spam protection.
- Prefer invisible protection where supported.
- Prevent duplicate submissions.
- Only show success after confirmed receipt.

### Deferred to Stage 8

The following remain unresolved technical-planning items:

- HubSpot account and form configuration.
- Form identifiers.
- API integration details.
- Timeout duration.
- Uncertain-submission implementation.
- Spam-protection configuration.
- Privacy and data-processing verification.

Do not represent these as implemented or configured.

---

# 11. FAQ SPECIFICATION

## 11.1 Heading

**Eyebrow:**

`GOOD TO KNOW`

**Heading:**

`A few things you might be wondering.`

## 11.2 Approved questions and answers

### 1. Do you accept custom chocolate orders?

Yes. Cacao Atelier creates chocolates on a made-to-order basis and welcomes enquiries for bespoke creations. Each project is discussed individually to understand your vision and determine how we can bring it to life.

### 2. Can I request specific flavours or ingredient combinations?

Absolutely. You can share flavour ideas, preferred ingredients, or combinations you'd like to explore. We'll discuss their compatibility and availability with you.

### 3. Do you create chocolates for special occasions and events?

Cacao Atelier welcomes enquiries for weddings, corporate gifting, celebrations, and other special occasions. Each request is considered individually based on its requirements, scale, and availability.

### 4. How far in advance should I make an enquiry?

We recommend getting in touch as early as possible. The time needed to develop a creation depends on its complexity and the details of your enquiry.

### 5. Do you accept collaboration proposals?

We're always open to exploring thoughtful collaborations. Tell us a little about your idea, the people involved, and what you have in mind. We'll review your proposal and get back to you.

### 6. How will I know if my enquiry has been received?

Once your enquiry has been submitted successfully, you'll see a confirmation message on this page. If you don't see one, please try again or contact us directly by email.

Do not rewrite the approved FAQ copy without owner approval.

## 11.3 Accordion behaviour

- All questions initially collapsed.
- Plus icon changes to minus when expanded.
- Multiple questions can remain open simultaneously.
- Subtle divider between questions.
- Smooth, restrained expansion.
- Keyboard accessible.
- Screen-reader accessible.
- Minimum 44 × 44px interactive targets.
- Respect `prefers-reduced-motion`.

## 11.4 FAQ responsive layout

Desktop:
- Heading on the left.
- Accordion on the right.

Tablet:
- Adapt columns if necessary to preserve readability.

Mobile:
- Heading above the full-width accordion.

Do not reduce text size simply to preserve a two-column layout.

If the question column becomes too narrow, adjust the proportions or stack the content.

---

# 12. RESPONSIVE BEHAVIOUR

## Desktop

- Two-column main contact section.
- Photograph left.
- Form right.
- FAQ heading left, accordion right.
- Existing shared header and footer.

## Tablet

- Retain two-column composition only if readability is maintained.
- Adapt the main contact and FAQ sections when necessary.
- Do not force desktop proportions onto a narrower viewport.

## Mobile

Content order:

1. Introduction.
2. Enquiry form.
3. Packaging photograph.
4. Direct email alternative.
5. FAQ.
6. Shared footer.

Prioritise the form.

The mobile submit button width is subject to visual exploration.

Use the existing project breakpoints:

- Mobile: below 768px.
- Tablet: 768–1023px.
- Desktop: 1024px and above.

Use the established project responsive conventions rather than inventing a new breakpoint system.

---

# 13. PAGE BEHAVIOUR

- Entering `/contact` starts at the top.
- No full-page loading overlay.
- Render the page content immediately.
- Show loading feedback only within the form.
- Do not reset page scroll position during submission.
- FAQ expansion must not cause unexpected scrolling.
- Normal browser back/forward navigation.
- Do not block navigation if the visitor leaves during submission.

The page must remain usable if HubSpot is temporarily unavailable.

---

# 14. ACCESSIBILITY REQUIREMENTS

The following requirements must be considered throughout design and implementation:

- Real labels for all form fields.
- Required fields clearly identified.
- Accessible validation errors.
- Focus first invalid field after submission.
- Visible keyboard-focus indicators.
- Logical tab order.
- Screen-reader announcements for submission status.
- Accessible FAQ accordion controls.
- Minimum 44 × 44px interactive targets where applicable.
- Sufficient colour contrast.
- Descriptive photograph alternative text.
- Respect reduced-motion preferences.
- Avoid layout shifts during image loading.

Follow existing project accessibility conventions.

---

# 15. SHARED COMPONENTS AND NAVIGATION

Use existing shared components wherever applicable.

The Contact page must use:
- Existing shared header.
- Existing desktop/tablet navigation.
- Existing mobile navigation.
- Existing shared footer.

The footer must not be redesigned specifically for Contact.

The route must be accessible through:
- Shared desktop/tablet header navigation.
- Shared mobile navigation.
- Shared footer navigation.
- Existing relevant internal links.

All links must point to `/contact`.

Do not introduce additional Contact-specific navigation.

---

# 16. SEO AND METADATA

**Page title:**

`Contact | Cacao Atelier`

**Meta description:**

`Have a custom chocolate creation in mind, a collaboration to explore, or a question? Get in touch with Cacao Atelier.`

**Canonical route:**

`/contact`

Use the actual production domain when generating the absolute canonical URL.

### Open Graph

- OG title consistent with the page title.
- OG description consistent with the meta description.
- Dedicated Contact OG image.
- Packaging photograph is the likely image source.

### Twitter

Follow the established site-wide Twitter card convention.

Actual OG asset and hosted URL remain outstanding.

---

# 17. ANALYTICS

The following event names have been approved:

- `contact_page_view`
- `contact_form_start`
- `contact_form_submit_success`
- `contact_form_submit_error`
- `contact_email_click`

Do not send:
- Names.
- Email addresses.
- Subject text.
- Message content.
- Other personally identifiable information.

Analytics provider and implementation are deferred to Stage 8.

---

# 18. OPEN ITEMS

The receiving LLM must preserve the following outstanding items.

## Owner-supplied or requiring confirmation

1. Official packaging photograph.
2. Confirmed contact email address.
3. Actual production domain.
4. Final Contact OG image asset.

## Provisional design decisions

1. Mobile submit button width.
2. Tablet two-column versus stacked arrangement where space is constrained.
3. Final image crop and composition.

## Stage 8 technical planning

1. HubSpot configuration.
2. Form identifiers and integration.
3. Timeout handling.
4. Uncertain-submission handling.
5. Privacy and data-processing verification.
6. Analytics provider.
7. Image hosting and metadata URLs.

Do not silently resolve these open items.

---

# 19. VISUAL DESIGN AUTHORITY

The following are intentionally not prescribed by this specification.

They must be explored through the existing visual design process:

- Section backgrounds.
- Exact typography scale and hierarchy refinements.
- Colour placement.
- Form field appearance.
- Submit button proportions and treatment.
- Image treatment and crop.
- Section composition.
- Decorative elements.
- Spacing and alignment refinements.
- FAQ visual treatment.
- Responsive visual adaptations.

The receiving LLM must explore suitable visual directions consistent with Cacao Atelier's established identity.

Do not assume the visual appearance of another route should be copied without evaluating its suitability for Contact.

Do not make arbitrary visual decisions merely to fill gaps in this specification.

The owner retains final approval authority.

---

# 20. EXPECTED HANDOFF OUTCOME

Use the existing Stage 0–6 workflow to take the Contact route through design and validation.

The resulting design should:

1. Preserve every approved functional requirement.
2. Preserve all approved copy.
3. Maintain the agreed content hierarchy.
4. Provide appropriate desktop, tablet, and mobile adaptations.
5. Respect the existing shared components and design foundations.
6. Address form states, FAQ interaction, and accessibility.
7. Clearly identify provisional decisions and outstanding assets.
8. Avoid inventing business policies or operational promises.
9. Remain consistent with the established Cacao Atelier experience.

The final route-specific validation should establish whether the Contact page is ready for implementation.

Static design boards cannot independently prove:
- Actual HubSpot submission.
- Network failure and timeout behaviour.
- Screen-reader announcements.
- Keyboard focus transitions.
- Image-loading failure.
- Reduced-motion implementation.

These must be addressed during the appropriate implementation and QA stages.

---

# 21. FINAL INSTRUCTION TO THE RECEIVING LLM

Begin with the existing project workflow and the approved Contact route specification.

Do not restart or duplicate previously completed project-wide stages.

Do not skip approval gates.

Do not modify approved copy or functional requirements without presenting the proposed change to the owner.

Keep technical integration details deferred to Stage 8.

Keep the visual direction open for exploration through Penpot MCP.

Your responsibility is to translate the approved Contact route specification into a cohesive, accessible, responsive design that belongs naturally within the existing Cacao Atelier portfolio.

**The Contact route is ready to enter its visual design process.**