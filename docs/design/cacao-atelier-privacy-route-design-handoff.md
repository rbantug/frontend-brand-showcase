# Cacao Atelier --- `/privacy` Route Design Handoff

**Project:** Cacao Atelier\
**Route:** `/privacy`\
**Artifact:** Design handoff for the next LLM + Penpot MCP\
**Status:** Content and primary layout decisions approved; ready for
high-fidelity design\
**Last updated:** 27 December 2026

------------------------------------------------------------------------

## 1. Handoff purpose

Design the Cacao Atelier Privacy Policy route in Penpot using the
approved content, layout, responsive behaviour, and interaction
requirements below.

This handoff is the source of truth for the `/privacy` route design
stage. Do not reopen approved content or functional decisions unless a
genuine design, accessibility, or implementation conflict is identified.
The exact visual treatment of the active-section indicator remains open
to refinement during high-fidelity design.

The route is a document-focused legal-information page, not a marketing
landing page.

## 2. Project context

Cacao Atelier is a fictional experimental chocolatier brand created for
portfolio and demonstration purposes.

### Relevant brand system

-   **Primary palette**
    -   Deep Cocoa: `#241509`
    -   Warm Ivory: `#F5EEE2`
    -   Espresso: `#3B2417`
    -   Cocoa: `#4A2E1E`
    -   Muted on Light: `#6B584A`
    -   Supporting on Dark: `#E8D9C8`
    -   Terracotta: `#C07A5B`
    -   Ivory stroke: `#D9CDBB`
-   **Typography**
    -   Cormorant Garamond for primary editorial headings.
    -   Inter for body text, navigation, labels, and subsection
        headings.
-   **Spacing system:** 8pt scale --- 8, 16, 24, 32, 48, 64, 96.
-   **Layout**
    -   Maximum overall content width: approximately 1248px.
    -   Desktop outer margins: 96px.
    -   Tablet outer margins: 48px.
    -   Mobile outer margins: 24px.
    -   Sharp corners; avoid decorative shadows.
-   **Responsive breakpoints**
    -   Desktop: `>= 1024px`
    -   Tablet: `768–1023px`
    -   Mobile: `< 768px`
-   **Design board references:** 1440px desktop, 768px tablet, 375px
    mobile.
-   Shared site header and shared footer remain unchanged.

Use the established brand assets and components. Do not invent a new
logo treatment for this route.

## 3. Page concept and structure

The page uses a **document-first editorial layout**.

### 3.1 Introduction / hero

-   Full-width Deep Cocoa section (`#241509`).
-   Followed by the Warm Ivory document area (`#F5EEE2`).
-   Include:
    -   Eyebrow: `CACAO ATELIER / PRIVACY`
    -   Main heading: `Privacy Policy`
    -   Supporting sentence:
        `Your privacy matters. This Privacy Policy explains what information Cacao Atelier may collect, how it may be used, and the choices available to you when interacting with us.`
    -   Last-updated label: `Last updated: [Date]`
-   Keep the hierarchy calm, editorial, and restrained.
-   Do not turn the introduction into a promotional hero.

### 3.2 Document area --- desktop

Use a two-column layout:

-   Left: sticky contents navigation, approximately 240px wide.
-   Gap: approximately 64px.
-   Right: main policy document, approximately 760--800px wide.
-   Overall content width: approximately 1248px.
-   Desktop outer margins: approximately 96px.

The contents navigation: - Label: `On this page`. - Lists all 15 main
policy sections. - Remains sticky while the document scrolls. -
Highlights the currently viewed section. - Selecting an item scrolls to
the corresponding section. - Anchor positioning must account for the
shared site header so headings are not obscured.

### 3.3 Document area --- tablet

Adapt the desktop document layout to the narrower available width.
Preserve readable line lengths and clear separation between navigation
and policy text. The design may transition to a compact navigation
treatment if the two-column layout becomes cramped, but do not sacrifice
legibility.

### 3.4 Document area --- mobile

Replace the desktop sidebar with a compact expandable navigation control
immediately below the Deep Cocoa introduction.

Mobile navigation behaviour is approved:

1.  The `On this page` control remains sticky at the top of the document
    area while the reader scrolls.
2.  The control is collapsed by default.
3.  Tapping it opens an opaque Warm Ivory dropdown directly beneath the
    control.
4.  The dropdown overlays the policy text behind it; it does **not**
    push the document down or cause layout shift.
5.  The dropdown is vertically scrollable because it contains 15
    navigation items.
6.  Give the dropdown a bounded maximum height of approximately
    `50–60vh`, while ensuring it remains usable and does not extend
    beyond the viewport.
7.  Scrolling inside the dropdown scrolls the list independently of the
    document.
8.  Scrolling the dropdown list does not close it.
9.  Selecting an item closes the dropdown and scrolls the document to
    the selected section.
10. Tapping outside the dropdown closes it.
11. Pressing Escape closes it.
12. The mobile dropdown is not itself sticky; only the compact
    `On this page` control remains sticky.
13. The dropdown must be keyboard accessible and expose appropriate
    expanded/collapsed state to assistive technology.

The overlay should have an opaque background so document text is not
visible through the list. Ensure sufficient contrast and usable touch
targets.

## 4. Navigation and active-section behaviour

-   Main sections are numbered `01` through `15`.
-   The navigation lists the main section titles.
-   Active section updates as the reader scrolls, not only after a
    navigation click.
-   The exact visual treatment of the active item is **subject to
    high-fidelity design review**.
-   Preferred initial direction:
    -   A subtle Terracotta vertical marker beside the active item.
    -   Muted styling for inactive items.
    -   A restrained text-colour change where useful.
-   Do not treat the preferred Terracotta marker as a locked visual
    requirement. The functional requirement is that the active section
    remains identifiable.
-   Anchor scrolling must account for the shared header.
-   Respect `prefers-reduced-motion`: disable smooth scrolling when
    reduced motion is requested.

## 5. Document typography and styling

-   Main section headings use Cormorant Garamond.
-   Body copy and subsection headings use Inter.
-   Subsections use decimal numbering, e.g. `2.1`, `2.2`, `2.3`.
-   Main sections use two-digit numbering, e.g. `01`, `02`, `03`.
-   Use subtle dividers between sections.
-   Keep paragraphs short and scannable.
-   Use lists for enumerated rights, purposes, fields, and safeguards.
-   Do not place every section inside a card.
-   Avoid dashboard-like styling, excessive ornament, prominent coloured
    boxes, and unnecessary shadows.
-   Maintain comfortable reading line length and vertical rhythm.

## 6. Closing elements

### 6.1 Section 15 disclaimer

The final disclaimer should be visually distinct from the preceding
section, but remain part of the editorial document.

Approved presentation: - Separate it from the preceding content with a
divider. - Use slightly muted typography. - Do not use a prominent
warning box or card.

### 6.2 Back to top

Include a subtle text link at the end of the document:

`Back to top ↑`

It returns the reader to the Privacy Policy introduction.

## 7. Page entry and scrolling

-   The route opens at the top, showing the Deep Cocoa introduction.
-   No full-screen loading overlay is required; this is a text-focused
    page.
-   Shared site header and footer remain unchanged.
-   Use normal browser scrolling.
-   In-page navigation may use smooth scrolling where supported.
-   Respect reduced-motion preferences by disabling smooth scrolling
    when requested.
-   Do not add unnecessary loading states or animations.

## 8. Approved content outline

The policy contains exactly 15 main sections:

1.  Introduction
2.  Information We Collect
    -   2.1 Information You Provide
    -   2.2 Technical Information Processed by Our Hosting Provider
    -   2.3 Sensitive Personal Information
3.  How We Use Information
4.  Contact Form and Enquiries
5.  Third-Party Service Providers
6.  International Data Transfers
7.  Cookies and Similar Technologies
    -   7.1 Essential Technologies
    -   7.2 Optional Technologies
    -   7.3 Managing Cookies
8.  Analytics
9.  Data Retention
10. Data Security
11. Your Privacy Rights
12. External Links
13. Policy Updates
14. Contact Us
15. About This Policy

### 8.1 Important content distinctions

The policy describes hypothetical business practices for a fictional
brand while accurately identifying the website's actual hosting
arrangement.

Preserve these distinctions in layout and copy presentation:

-   Hypothetical Cacao Atelier enquiry handling is not an actual service
    currently operating on the portfolio website.
-   The contact form is connected to HubSpot for submission processing
    and transmits entered information to HubSpot (see revised §04).
-   HubSpot is the connected enquiry-processing provider; GitHub Pages
    hosts the website.
-   No analytics service is currently implemented.
-   The site does not intentionally implement advertising cookies,
    behavioural tracking, or marketing technologies.
-   GitHub Pages is the website host. GitHub documents that it logs and
    stores visitor IP addresses for security purposes.
-   GitHub's processing of visitor IP addresses is separate from Cacao
    Atelier's hypothetical enquiry processing.
-   The six-month retention guideline applies only to enquiry
    information. It does not apply to GitHub's visitor IP-address logs.
-   `privacy@cacaoatelier.com` is an illustrative address and is not
    currently an operational mailbox.
-   Do not invent a Data Protection Officer, registered legal entity,
    actual service provider, country of data storage, certification, or
    existing security infrastructure.

### 8.2 Legal framing

-   Primary reference framework: Philippine Data Privacy Act of 2012
    (Republic Act No. 10173) and its Implementing Rules and Regulations.
-   Include the relevant data subject rights in plain language, subject
    to applicable conditions and exceptions.
-   Do not imply that consent is the only lawful basis for processing.
-   Do not imply that every rights request must automatically be
    granted.
-   Identify the National Privacy Commission as the relevant Philippine
    privacy regulator.
-   This is a fictional portfolio policy, not a legally certified policy
    for a real operating business.

## 9. Full approved policy copy

Use the following text as the content baseline. Do not paraphrase, omit,
or invent policy terms during design. Minor typographic line breaks are
acceptable. If copy must change for a genuine design or accessibility
reason, flag the proposed change for approval.

------------------------------------------------------------------------

# Privacy Policy

**Last updated:** \[Date\]

Your privacy matters. This Privacy Policy explains what information
Cacao Atelier may collect, how it may be used, and the choices available
to you when interacting with us.

## 01. Introduction

This Privacy Policy describes how Cacao Atelier may collect, use, store,
disclose, and protect personal information when individuals interact
with the brand, including through enquiries and other communications.

Our approach is guided by the principles of transparency, legitimate
purpose, and proportionality under the Philippine Data Privacy Act of
2012 (Republic Act No. 10173) and its Implementing Rules and
Regulations.

We aim to collect only information that is relevant to the purposes for
which it is needed, handle it responsibly, and retain it only for as
long as necessary.

## 02. Information We Collect

Cacao Atelier distinguishes between information that may be provided
through its enquiry process and technical information
processed by the website's hosting provider.

### 2.1 Information You Provide

When submitting an enquiry through this website's contact form, individuals
provide the following information:

-   **Name**
-   **Email address**
-   **Enquiry type**
-   **Subject**
-   **Message**

This information is used only for the purposes described in this Privacy
Policy.

Enquiry information submitted through the form is transmitted to our
form-processing provider, HubSpot, for the purposes described in this
Privacy Policy.

### 2.2 Technical Information Processed by Our Hosting Provider

This website is hosted using GitHub Pages.

According to GitHub's official documentation, when someone visits a
GitHub Pages website, GitHub logs and stores the visitor's IP address
for security purposes, regardless of whether the visitor is signed in to
GitHub.

This IP-address logging is performed by GitHub as the website's hosting
provider. Cacao Atelier does not operate a separate visitor-log
collection system or use visitor IP addresses for its own analytics or
behavioural tracking.

For further information about how GitHub processes technical
information, please refer to [GitHub's Privacy
Statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).

### 2.3 Sensitive Personal Information

Please do not submit sensitive personal information, government-issued
identification numbers, financial details, health information, or other
highly personal information through the enquiry form
unless it is specifically requested and an appropriate process has been
established.

## 03. How We Use Information

Personal information submitted through the enquiry form may be used
for the following purposes:

1.  **Responding to enquiries** --- to understand and answer questions,
    requests, and other communications.
2.  **Managing conversations** --- to organise correspondence and
    maintain relevant follow-ups.
3.  **Understanding visitor needs** --- to categorise enquiries and
    identify recurring interests.
4.  **Maintaining service quality** --- to review enquiries and improve
    communication and services.
5.  **Protecting services** --- to identify misuse, security issues, or
    suspicious activity where relevant.

Processing is limited to purposes that are specified, legitimate, and
proportionate to the information involved.

Depending on the circumstances, processing may rely on an applicable
lawful basis under the Data Privacy Act, such as consent, contractual
necessity, legal obligation, or legitimate interests. Consent is not
assumed to be the only lawful basis.

Personal information is not sold, rented, or used for unrelated
third-party marketing.

Technical information processed by the hosting provider is subject to
the provider's own purposes and privacy practices.

## 04. Contact Form and Enquiries

The enquiry process described in this policy uses a dedicated form
to receive communications.

The form may request:

-   Name
-   Email address
-   Enquiry type
-   Subject
-   Message

Submitted enquiries are reviewed by authorised personnel and used to
respond to the request, manage relevant correspondence, and arrange
appropriate follow-ups.

A third-party form-processing provider, HubSpot, processes and stores
submissions on our behalf, subject to appropriate safeguards.

Submitting an enquiry does not automatically subscribe an individual
to marketing communications.

Please avoid including sensitive personal or financial information in an
enquiry unless specifically requested through an appropriate process.

Submitting the form transmits the information you enter to HubSpot, as
described above. If you prefer not to use the form, you may contact us
by email instead.

## 05. Third-Party Service Providers

Cacao Atelier engages third-party service providers to support enquiry
processing, information storage, and related services.

These providers would:

-   Receive only the information necessary to perform their assigned
    services.
-   Process information on our behalf and according to documented
    instructions.
-   Be subject to appropriate confidentiality, contractual, and security
    safeguards.
-   Be restricted from using enquiry information for unrelated purposes
    or their own marketing activities.

Personal information may also be disclosed where required by applicable
law, regulation, or a lawful request from an authorised authority.

We take reasonable steps to ensure that service providers handle
personal information responsibly.

The providers currently connected to this website are GitHub Pages
(website hosting) and HubSpot (contact-form submission processing).

## 06. International Data Transfers

Some third-party service providers, including HubSpot, may process or
store information outside the Philippines.

Where personal information is transferred internationally, appropriate
safeguards are implemented to protect the information and maintain
an adequate level of protection in accordance with applicable
requirements.

The destination country may have data protection laws that differ from
those in the Philippines.

International transfers remain limited to the purposes described
in this policy, with reasonable steps taken to protect the information
throughout the process.

Enquiry information submitted through the form may therefore be
transferred internationally to HubSpot as part of form processing.

## 07. Cookies and Similar Technologies

Cookies and similar technologies can support website functionality,
security, and visitor preferences.

### 7.1 Essential Technologies

Cookies or browser storage technologies may be used where necessary for
basic website functionality, security, or the operation of specific
features.

Their use would be limited to what is reasonably necessary for the
relevant purpose.

The current portfolio website does not intentionally implement
additional cookies or browser storage for visitor tracking or profiling.

### 7.2 Optional Technologies

The current portfolio website does not intentionally implement
advertising cookies, behavioural tracking, or marketing technologies.

If optional analytics or tracking technologies are introduced in the
future, this policy would be updated to explain their purposes and
relevant visitor-control arrangements. Applicable consent requirements
would be addressed before such technologies are used.

### 7.3 Managing Cookies

Visitors can manage or disable cookies through their browser settings.
The effect of disabling cookies depends on the technologies and website
features involved.

Cookies, browser storage, and other similar technologies may operate
differently and should not be treated as interchangeable.

## 08. Analytics

The current portfolio website does not use analytics services to track
individual visitor behaviour or measure individual browsing activity.

If analytics services are introduced in the future, this policy will be
updated to identify the relevant services, the information they may
process, and the purposes for which that information is used.

Appropriate visitor information and control arrangements would be
established in accordance with applicable requirements before optional
tracking technologies are introduced.

## 09. Data Retention

Personal information collected through enquiries is retained only for
as long as necessary to fulfil the purposes for which it was collected,
subject to applicable legal requirements.

Our retention approach is:

-   **General enquiries:** Up to six months after the last meaningful
    interaction.
-   **Ongoing discussions:** Retained while the enquiry, collaboration,
    or related discussion remains active.
-   **Enquiries that are no longer relevant:** Securely deleted or
    disposed of when they are no longer needed.
-   **Legal obligations or claims:** Retained only for as long as
    permitted or required by applicable law.

The six-month period is our chosen internal retention guideline, not a
statutory retention requirement.

Where information is held by third-party providers, deletion may be
subject to their backup and data-retention procedures. Copies may remain
temporarily in backups until they are overwritten or otherwise disposed
of according to applicable procedures.

The six-month retention guideline applies only to enquiry information. It does not apply to visitor IP-address logs maintained by
GitHub. The retention and handling of those logs are governed by
GitHub's own policies and practices.

## 10. Data Security

In the hypothetical operation of Cacao Atelier, reasonable and
appropriate organisational, physical, and technical safeguards would be
implemented to protect personal information against unauthorised access,
disclosure, alteration, loss, or destruction.

These safeguards may include:

1.  **Restricted access** --- limiting access to authorised personnel
    who require the information for their responsibilities.
2.  **Secure transmission** --- using appropriate HTTPS/TLS protection
    when information is transmitted.
3.  **Access management** --- applying reasonable controls to accounts,
    systems, and third-party providers.
4.  **Data protection measures** --- taking reasonable steps to prevent
    unauthorised access, disclosure, alteration, or loss.
5.  **Incident response** --- maintaining procedures to investigate and
    respond to suspected personal data breaches.

No method of electronic transmission or storage can be guaranteed to be
completely secure. Appropriate safeguards would be reviewed and
maintained in proportion to the nature of the information and the risks
involved.

These safeguards describe hypothetical business practices. They are not
claims about an existing Cacao Atelier security infrastructure.

## 11. Your Privacy Rights

Under the Philippine Data Privacy Act of 2012, individuals whose
personal information is processed may exercise certain rights, subject
to applicable conditions and exceptions.

These include:

-   **Right to be informed** --- to know whether personal information is
    being or has been processed, and to receive relevant information
    about that processing.
-   **Right of access** --- to request reasonable access to personal
    information held about you and relevant details about its
    processing.
-   **Right to rectification** --- to request correction of inaccurate
    or incomplete personal information.
-   **Right to erasure or blocking** --- to request the removal or
    blocking of personal information where the conditions under
    applicable law are met.
-   **Right to object** --- to object to certain forms of processing,
    subject to applicable legal grounds and exceptions.
-   **Right to data portability** --- to obtain eligible personal
    information in a commonly used electronic or structured format where
    the legal requirements are satisfied.
-   **Right to damages** --- to seek compensation where provided for
    under applicable law.
-   **Right to lodge a complaint** --- to raise a concern with the
    National Privacy Commission where you believe your privacy rights
    have been violated.

Requests to exercise applicable rights may be subject to reasonable
identity verification, legal limitations, and exceptions. Not every
request can automatically be granted.

To raise a privacy concern or exercise an applicable right in a
hypothetical operational setting, you may contact:

**privacy@cacaoatelier.com**

You may also contact the [National Privacy
Commission](https://privacy.gov.ph/) for information about your rights
and its complaint process.

The National Privacy Commission is the relevant regulatory authority for
data privacy matters in the Philippines. Lodging a complaint with the
Commission is distinct from submitting a privacy request directly to an
organisation.

## 12. External Links

This website may contain links to external websites, platforms, or
services.

External websites operate under their own privacy policies and
practices. Cacao Atelier does not control their data collection,
storage, or privacy practices and cannot accept responsibility for how
they handle information.

We encourage visitors to review the relevant privacy policies before
providing personal information to external services.

## 13. Policy Updates

This Privacy Policy may be updated periodically to reflect changes in
applicable requirements, information-handling practices, or website
functionality.

Revised versions will be published on this page, with the last-updated
date displayed near the beginning of the policy.

Where appropriate, significant changes may also be communicated through
a suitable channel.

Visitors are encouraged to review this page occasionally to remain
informed about the policy.

## 14. Contact Us

For questions about this Privacy Policy, requests concerning personal
information, or other privacy-related concerns, the following
illustrative contact address is provided:

**Privacy enquiries:** privacy@cacaoatelier.com

Please note that this address is not currently an operational mailbox.
It is included for portfolio demonstration purposes only.

## 15. About This Policy

Cacao Atelier is a fictional brand created for portfolio and
demonstration purposes. This Privacy Policy describes how personal
information submitted through this website's enquiry form is handled.
The website does not operate as an active business; however, when the
contact form is submitted, the information entered is transmitted to
HubSpot for enquiry processing, as described in §§04–06. No analytics
service is connected to this portfolio website.

------------------------------------------------------------------------

**Back to top ↑**

------------------------------------------------------------------------

## 10. Interaction and accessibility requirements

-   Use semantic navigation and document landmarks.
-   Contents navigation should be keyboard operable.
-   Mobile dropdown must expose its expanded/collapsed state accessibly.
-   Escape closes the mobile dropdown.
-   Clicking/tapping outside closes the mobile dropdown.
-   Selecting a section closes the dropdown before or as the page
    scrolls.
-   Provide visible keyboard focus states.
-   Ensure text and controls meet appropriate contrast requirements.
-   Do not rely on colour alone to identify the active section.
-   Use appropriate heading hierarchy.
-   Ensure sticky navigation does not obscure section headings or
    keyboard focus.
-   Respect `prefers-reduced-motion`.
-   Keep touch targets comfortable on mobile.

## 11. Design deliverables requested from the next LLM + Penpot MCP

Create and review the following:

1.  Desktop high-fidelity board at 1440px.
2.  Tablet high-fidelity board at 768px.
3.  Mobile high-fidelity board at 375px.
4.  Mobile dropdown-open state, showing a long, vertically scrollable
    list.
5.  Mobile dropdown scrolled state if needed to demonstrate independent
    list scrolling.
6.  Desktop active-section state.
7.  Mobile active-section state.
8.  Closing disclaimer and Back to top treatment.
9.  Any relevant component or interaction variants required to
    communicate behaviour.

The mobile dropdown-open state is especially important: it must clearly
demonstrate that the dropdown overlays the document, has its own scroll
area, and does not push the policy text down.

## 12. Design review checklist

Before presenting the design for approval, confirm:

-   [ ] Deep Cocoa introduction followed by Warm Ivory document area.
-   [ ] Shared header and footer remain unchanged.
-   [ ] Desktop two-column document layout follows the approved
    proportions.
-   [ ] Desktop contents sidebar is sticky.
-   [ ] Mobile `On this page` control is sticky.
-   [ ] Mobile dropdown is collapsed by default.
-   [ ] Mobile dropdown overlays rather than displaces document content.
-   [ ] Mobile dropdown has an opaque background.
-   [ ] Mobile dropdown is vertically scrollable and bounded to
    approximately 50--60vh.
-   [ ] Dropdown list scroll is independent of document scroll.
-   [ ] Outside tap closes the dropdown.
-   [ ] Escape closes the dropdown.
-   [ ] Selecting an item closes the dropdown and navigates to the
    section.
-   [ ] Active section updates during document scrolling.
-   [ ] Active-section visual treatment remains subtle and is reviewed
    in hi-fi.
-   [ ] Section headings are not hidden beneath the shared header.
-   [ ] Main headings use Cormorant Garamond.
-   [ ] Body and subsection headings use Inter.
-   [ ] Numbering and subsection hierarchy are clear.
-   [ ] Dividers and spacing support long-form reading.
-   [ ] No unnecessary cards, shadows, or decorative UI.
-   [ ] Final disclaimer is distinct but not presented as a warning
    card.
-   [ ] Back to top link returns to the introduction.
-   [ ] Reduced-motion preferences are respected.
-   [ ] All policy copy is present and legible at each breakpoint.

## 13. Constraints and out of scope

Do not add:

-   A cookie-consent banner solely for visual decoration.
-   Analytics integrations or tracking scripts.
-   A functional contact-form submission flow.
-   HubSpot or another CRM integration.
-   A backend, database, account system, or customer portal.
-   A new footer or header design.
-   Unapproved legal claims, certifications, provider names, or business
    identity details.
-   A separate change-history interface.

This is a portfolio website. The policy is illustrative and must not
imply that Cacao Atelier is an active registered business.

## 14. Approval workflow

Present the high-fidelity design for review before treating the route as
final.

If a design decision conflicts with an approved functional requirement,
preserve the functional requirement and propose an alternative visual
treatment.

Do not silently change policy copy. Flag any proposed content changes
for approval.

After design approval, provide a concise implementation handoff that
identifies: - Final page structure. - Responsive layout behaviour. -
Navigation and dropdown interaction states. - Sticky offsets and
anchor-scroll behaviour. - Accessibility requirements. - Required shared
components. - Any new route-specific components or variants.

**End of handoff.**
