<script setup lang="ts">
import { scrollToPrivacySection } from '@/data/privacySections'

function onBackToTop(event: MouseEvent) {
  event.preventDefault()
  scrollToPrivacySection('introduction')
}
</script>

<template>
  <div class="privacy-document">
    <section id="introduction" class="privacy-section">
      <h2 class="privacy-section__heading" tabindex="-1">01. Introduction</h2>
      <p>
        This Privacy Policy describes how Cacao Atelier may collect, use, store, disclose, and
        protect personal information when individuals interact with the brand, including through
        enquiries and other communications.
      </p>
      <p>
        Our approach is guided by the principles of transparency, legitimate purpose, and
        proportionality under the Philippine Data Privacy Act of 2012 (Republic Act No. 10173) and
        its Implementing Rules and Regulations.
      </p>
      <p>
        We aim to collect only information that is relevant to the purposes for which it is needed,
        handle it responsibly, and retain it only for as long as necessary.
      </p>
    </section>

    <section id="information-we-collect" class="privacy-section">
      <h2 class="privacy-section__heading" tabindex="-1">02. Information We Collect</h2>
      <p>
        Cacao Atelier distinguishes between information that may be provided through its enquiry
        process and technical information processed by the website's hosting provider.
      </p>

      <h3 class="privacy-section__subheading">2.1 Information You Provide</h3>
      <p>
        When submitting an enquiry through this website's contact form, individuals provide the
        following information:
      </p>
      <ul>
        <li><strong>Name</strong></li>
        <li><strong>Email address</strong></li>
        <li><strong>Enquiry type</strong></li>
        <li><strong>Subject</strong></li>
        <li><strong>Message</strong></li>
      </ul>
      <p>This information is used only for the purposes described in this Privacy Policy.</p>
      <p>
        Enquiry information submitted through the form is transmitted to our form-processing
        provider, HubSpot, for the purposes described in this Privacy Policy.
      </p>

      <h3 class="privacy-section__subheading">
        2.2 Technical Information Processed by Our Hosting Provider
      </h3>
      <p>This website is hosted using GitHub Pages.</p>
      <p>
        According to GitHub's official documentation, when someone visits a GitHub Pages website,
        GitHub logs and stores the visitor's IP address for security purposes, regardless of whether
        the visitor is signed in to GitHub.
      </p>
      <p>
        This IP-address logging is performed by GitHub as the website's hosting provider. Cacao
        Atelier does not operate a separate visitor-log collection system or use visitor IP
        addresses for its own analytics or behavioural tracking.
      </p>
      <p>
        For further information about how GitHub processes technical information, please refer to
        <a
          class="privacy-document__link"
          href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement"
          >GitHub's Privacy Statement</a
        >.
      </p>

      <h3 class="privacy-section__subheading">2.3 Sensitive Personal Information</h3>
      <p>
        Please do not submit sensitive personal information, government-issued identification
        numbers, financial details, health information, or other highly personal information through
        the enquiry form unless it is specifically requested and an appropriate process has been
        established.
      </p>
    </section>

    <section id="how-we-use-information" class="privacy-section">
      <h2 class="privacy-section__heading" tabindex="-1">03. How We Use Information</h2>
      <p>
        Personal information submitted through the enquiry form may be used for the following
        purposes:
      </p>
      <ol>
        <li>
          <strong>Responding to enquiries</strong> — to understand and answer questions, requests,
          and other communications.
        </li>
        <li>
          <strong>Managing conversations</strong> — to organise correspondence and maintain relevant
          follow-ups.
        </li>
        <li>
          <strong>Understanding visitor needs</strong> — to categorise enquiries and identify
          recurring interests.
        </li>
        <li>
          <strong>Maintaining service quality</strong> — to review enquiries and improve
          communication and services.
        </li>
        <li>
          <strong>Protecting services</strong> — to identify misuse, security issues, or suspicious
          activity where relevant.
        </li>
      </ol>
      <p>
        Processing is limited to purposes that are specified, legitimate, and proportionate to the
        information involved.
      </p>
      <p>
        Depending on the circumstances, processing may rely on an applicable lawful basis under the
        Data Privacy Act, such as consent, contractual necessity, legal obligation, or legitimate
        interests. Consent is not assumed to be the only lawful basis.
      </p>
      <p>Personal information is not sold, rented, or used for unrelated third-party marketing.</p>
      <p>
        Technical information processed by the hosting provider is subject to the provider's own
        purposes and privacy practices.
      </p>
    </section>

    <section id="contact-form-and-enquiries" class="privacy-section">
      <h2 class="privacy-section__heading" tabindex="-1">04. Contact Form and Enquiries</h2>
      <p>
        The enquiry process described in this policy uses a dedicated form to receive
        communications.
      </p>
      <p>The form may request:</p>
      <ul>
        <li>Name</li>
        <li>Email address</li>
        <li>Enquiry type</li>
        <li>Subject</li>
        <li>Message</li>
      </ul>
      <p>
        Submitted enquiries are reviewed by authorised personnel and used to respond to the request,
        manage relevant correspondence, and arrange appropriate follow-ups.
      </p>
      <p>
        A third-party form-processing provider, HubSpot, processes and stores submissions on our
        behalf, subject to appropriate safeguards.
      </p>
      <p>
        Submitting an enquiry does not automatically subscribe an individual to marketing
        communications.
      </p>
      <p>
        Please avoid including sensitive personal or financial information in an enquiry unless
        specifically requested through an appropriate process.
      </p>
      <p>
        Submitting the form transmits the information you enter to HubSpot, as described above. If
        you prefer not to use the form, you may contact us by email instead.
      </p>
    </section>

    <section id="third-party-service-providers" class="privacy-section">
      <h2 class="privacy-section__heading" tabindex="-1">05. Third-Party Service Providers</h2>
      <p>
        Cacao Atelier engages third-party service providers to support enquiry processing,
        information storage, and related services.
      </p>
      <p>These providers would:</p>
      <ul>
        <li>Receive only the information necessary to perform their assigned services.</li>
        <li>Process information on our behalf and according to documented instructions.</li>
        <li>Be subject to appropriate confidentiality, contractual, and security safeguards.</li>
        <li>
          Be restricted from using enquiry information for unrelated purposes or their own marketing
          activities.
        </li>
      </ul>
      <p>
        Personal information may also be disclosed where required by applicable law, regulation, or
        a lawful request from an authorised authority.
      </p>
      <p>
        We take reasonable steps to ensure that service providers handle personal information
        responsibly.
      </p>
      <p>
        The providers currently connected to this website are GitHub Pages (website hosting) and
        HubSpot (contact-form submission processing).
      </p>
    </section>

    <section id="international-data-transfers" class="privacy-section">
      <h2 class="privacy-section__heading" tabindex="-1">06. International Data Transfers</h2>
      <p>
        Some third-party service providers, including HubSpot, may process or store information
        outside the Philippines.
      </p>
      <p>
        Where personal information is transferred internationally, appropriate safeguards are
        implemented to protect the information and maintain an adequate level of protection in
        accordance with applicable requirements.
      </p>
      <p>
        The destination country may have data protection laws that differ from those in the
        Philippines.
      </p>
      <p>
        International transfers remain limited to the purposes described in this policy, with
        reasonable steps taken to protect the information throughout the process.
      </p>
      <p>
        Enquiry information submitted through the form may therefore be transferred internationally
        to HubSpot as part of form processing.
      </p>
    </section>

    <section id="cookies-and-similar-technologies" class="privacy-section">
      <h2 class="privacy-section__heading" tabindex="-1">07. Cookies and Similar Technologies</h2>
      <p>
        Cookies and similar technologies can support website functionality, security, and visitor
        preferences.
      </p>

      <h3 class="privacy-section__subheading">7.1 Essential Technologies</h3>
      <p>
        Cookies or browser storage technologies may be used where necessary for basic website
        functionality, security, or the operation of specific features.
      </p>
      <p>Their use would be limited to what is reasonably necessary for the relevant purpose.</p>
      <p>
        The current portfolio website does not intentionally implement additional cookies or browser
        storage for visitor tracking or profiling.
      </p>

      <h3 class="privacy-section__subheading">7.2 Optional Technologies</h3>
      <p>
        The current portfolio website does not intentionally implement advertising cookies,
        behavioural tracking, or marketing technologies.
      </p>
      <p>
        If optional analytics or tracking technologies are introduced in the future, this policy
        would be updated to explain their purposes and relevant visitor-control arrangements.
        Applicable consent requirements would be addressed before such technologies are used.
      </p>

      <h3 class="privacy-section__subheading">7.3 Managing Cookies</h3>
      <p>Visitors can manage or disable cookies through their browser settings.</p>
      <p>
        The effect of disabling cookies depends on the technologies and website features involved.
      </p>
      <p>
        Cookies, browser storage, and other similar technologies may operate differently and should
        not be treated as interchangeable.
      </p>
    </section>

    <section id="analytics" class="privacy-section">
      <h2 class="privacy-section__heading" tabindex="-1">08. Analytics</h2>
      <p>
        The current portfolio website does not use analytics services to track individual visitor
        behaviour or measure individual browsing activity.
      </p>
      <p>
        If analytics services are introduced in the future, this policy will be updated to identify
        the relevant services, the information they may process, and the purposes for which that
        information is used.
      </p>
      <p>
        Appropriate visitor information and control arrangements would be established in accordance
        with applicable requirements before optional tracking technologies are introduced.
      </p>
    </section>

    <section id="data-retention" class="privacy-section">
      <h2 class="privacy-section__heading" tabindex="-1">09. Data Retention</h2>
      <p>
        Personal information collected through enquiries is retained only for as long as necessary
        to fulfil the purposes for which it was collected, subject to applicable legal requirements.
      </p>
      <p>Our retention approach is:</p>
      <ul>
        <li>
          <strong>General enquiries:</strong> Up to six months after the last meaningful
          interaction.
        </li>
        <li>
          <strong>Ongoing discussions:</strong> Retained while the enquiry, collaboration, or
          related discussion remains active.
        </li>
        <li>
          <strong>Enquiries that are no longer relevant:</strong> Securely deleted or disposed of
          when they are no longer needed.
        </li>
        <li>
          <strong>Legal obligations or claims:</strong> Retained only for as long as permitted or
          required by applicable law.
        </li>
      </ul>
      <p>
        The six-month period is our chosen internal retention guideline, not a statutory retention
        requirement.
      </p>
      <p>
        Where information is held by third-party providers, deletion may be subject to their backup
        and data-retention procedures. Copies may remain temporarily in backups until they are
        overwritten or otherwise disposed of according to applicable procedures.
      </p>
      <p>
        The six-month retention guideline applies only to enquiry information. It does not apply to
        visitor IP-address logs maintained by GitHub. The retention and handling of those logs are
        governed by GitHub's own policies and practices.
      </p>
    </section>

    <section id="data-security" class="privacy-section">
      <h2 class="privacy-section__heading" tabindex="-1">10. Data Security</h2>
      <p>
        In the hypothetical operation of Cacao Atelier, reasonable and appropriate organisational,
        physical, and technical safeguards would be implemented to protect personal information
        against unauthorised access, disclosure, alteration, loss, or destruction.
      </p>
      <p>These safeguards may include:</p>
      <ol>
        <li>
          <strong>Restricted access</strong> — limiting access to authorised personnel who require
          the information for their responsibilities.
        </li>
        <li>
          <strong>Secure transmission</strong> — using appropriate HTTPS/TLS protection when
          information is transmitted.
        </li>
        <li>
          <strong>Access management</strong> — applying reasonable controls to accounts, systems,
          and third-party providers.
        </li>
        <li>
          <strong>Data protection measures</strong> — taking reasonable steps to prevent
          unauthorised access, disclosure, alteration, or loss.
        </li>
        <li>
          <strong>Incident response</strong> — maintaining procedures to investigate and respond to
          suspected personal data breaches.
        </li>
      </ol>
      <p>
        No method of electronic transmission or storage can be guaranteed to be completely secure.
        Appropriate safeguards would be reviewed and maintained in proportion to the nature of the
        information and the risks involved.
      </p>
      <p>
        These safeguards describe hypothetical business practices. They are not claims about an
        existing Cacao Atelier security infrastructure.
      </p>
    </section>

    <section id="your-privacy-rights" class="privacy-section">
      <h2 class="privacy-section__heading" tabindex="-1">11. Your Privacy Rights</h2>
      <p>
        Under the Philippine Data Privacy Act of 2012, individuals whose personal information is
        processed may exercise certain rights, subject to applicable conditions and exceptions.
      </p>
      <p>These include:</p>
      <ul>
        <li>
          <strong>Right to be informed</strong> — to know whether personal information is being or
          has been processed, and to receive relevant information about that processing.
        </li>
        <li>
          <strong>Right of access</strong> — to request reasonable access to personal information
          held about you and relevant details about its processing.
        </li>
        <li>
          <strong>Right to rectification</strong> — to request correction of inaccurate or
          incomplete personal information.
        </li>
        <li>
          <strong>Right to erasure or blocking</strong> — to request the removal or blocking of
          personal information where the conditions under applicable law are met.
        </li>
        <li>
          <strong>Right to object</strong> — to object to certain forms of processing, subject to
          applicable legal grounds and exceptions.
        </li>
        <li>
          <strong>Right to data portability</strong> — to obtain eligible personal information in a
          commonly used electronic or structured format where the legal requirements are satisfied.
        </li>
        <li>
          <strong>Right to damages</strong> — to seek compensation where provided for under
          applicable law.
        </li>
        <li>
          <strong>Right to lodge a complaint</strong> — to raise a concern with the National Privacy
          Commission where you believe your privacy rights have been violated.
        </li>
      </ul>
      <p>
        Requests to exercise applicable rights may be subject to reasonable identity verification,
        legal limitations, and exceptions. Not every request can automatically be granted.
      </p>
      <p>
        To raise a privacy concern or exercise an applicable right in a hypothetical operational
        setting, you may contact:
      </p>
      <p><strong>privacy@cacaoatelier.com</strong></p>
      <p>
        You may also contact the
        <a class="privacy-document__link" href="https://privacy.gov.ph/"
          >National Privacy Commission</a
        >
        for information about your rights and its complaint process.
      </p>
      <p>
        The National Privacy Commission is the relevant regulatory authority for data privacy
        matters in the Philippines. Lodging a complaint with the Commission is distinct from
        submitting a privacy request directly to an organisation.
      </p>
    </section>

    <section id="external-links" class="privacy-section">
      <h2 class="privacy-section__heading" tabindex="-1">12. External Links</h2>
      <p>This website may contain links to external websites, platforms, or services.</p>
      <p>
        External websites operate under their own privacy policies and practices. Cacao Atelier does
        not control their data collection, storage, or privacy practices and cannot accept
        responsibility for how they handle information.
      </p>
      <p>
        We encourage visitors to review the relevant privacy policies before providing personal
        information to external services.
      </p>
    </section>

    <section id="policy-updates" class="privacy-section">
      <h2 class="privacy-section__heading" tabindex="-1">13. Policy Updates</h2>
      <p>
        This Privacy Policy may be updated periodically to reflect changes in applicable
        requirements, information-handling practices, or website functionality.
      </p>
      <p>
        Revised versions will be published on this page, with the last-updated date displayed near
        the beginning of the policy.
      </p>
      <p>
        Where appropriate, significant changes may also be communicated through a suitable channel.
      </p>
      <p>
        Visitors are encouraged to review this page occasionally to remain informed about the
        policy.
      </p>
    </section>

    <section id="contact-us" class="privacy-section">
      <h2 class="privacy-section__heading" tabindex="-1">14. Contact Us</h2>
      <p>
        For questions about this Privacy Policy, requests concerning personal information, or other
        privacy-related concerns, the following illustrative contact address is provided:
      </p>
      <p><strong>Privacy enquiries:</strong> <strong>privacy@cacaoatelier.com</strong></p>
      <p>
        Please note that this address is not currently an operational mailbox. It is included for
        portfolio demonstration purposes only.
      </p>
    </section>

    <section id="about-this-policy" class="privacy-section privacy-section--muted">
      <h2 class="privacy-section__heading" tabindex="-1">15. About This Policy</h2>
      <p>
        Cacao Atelier is a fictional brand created for portfolio and demonstration purposes. This
        Privacy Policy describes how personal information submitted through this website's enquiry
        form is handled. The website does not operate as an active business; however, when the
        contact form is submitted, the information entered is transmitted to HubSpot for enquiry
        processing, as described in §§04–06. No analytics service is connected to this portfolio
        website.
      </p>
    </section>

    <p class="privacy-document__back-to-top">
      <a class="privacy-document__back-to-top-link" href="#introduction" @click="onBackToTop"
        >Back to top ↑</a
      >
    </p>
  </div>
</template>

<style scoped lang="scss">
@use '../../../assets/scss/mixins' as mixins;
@use '../../../assets/scss/variables' as *;

.privacy-document {
  color: $color-espresso;
  font-size: 1rem;
  line-height: 1.6;
}

.privacy-section {
  scroll-margin-top: 128px;

  & + & {
    margin-top: 80px;
    padding-top: 26px;
    border-top: 1px solid $color-cocoa;
  }
}

.privacy-section__heading {
  margin: 0 0 16px;
  color: $color-deep-cocoa;
  font-family: $font-family-display;
  font-size: 1.75rem;
  font-weight: 600;
  line-height: 1.2;

  &:focus {
    outline: none;
  }
}

.privacy-section__subheading {
  margin: 32px 0 12px;
  color: $color-espresso;
  font-size: 0.9375rem;
  font-weight: 600;
  line-height: 1.4;
  text-transform: uppercase;
}

.privacy-document p {
  margin: 0 0 16px;
  line-height: 1.6;
}

.privacy-document ul,
.privacy-document ol {
  margin: 0 0 16px;
  padding-left: 24px;
}

.privacy-document li {
  position: relative;
  margin-bottom: 8px;
  padding-left: 20px;
  line-height: 1.6;

  &:last-child {
    margin-bottom: 0;
  }
}

.privacy-document ul {
  list-style: none;

  li::before {
    position: absolute;
    left: 0;
    content: '•';
  }
}

.privacy-document ol {
  list-style: none;
  counter-reset: privacy-item;

  li {
    counter-increment: privacy-item;

    &::before {
      position: absolute;
      left: 0;
      content: counter(privacy-item) '.';
    }
  }
}

.privacy-document strong {
  font-weight: 600;
}

.privacy-document__link {
  color: inherit;
  text-decoration: underline;

  @include mixins.text-link-hover($color-dark-terracotta);
  @include mixins.focus-ring($color-espresso);
}

.privacy-section--muted {
  color: $color-muted-on-light;

  .privacy-section__heading {
    color: $color-muted-on-light;
  }
}

.privacy-document__back-to-top {
  margin: 44px 0 0;
}

.privacy-document__back-to-top-link {
  color: $color-espresso;
  font-size: 0.875rem;
  font-weight: 600;
  line-height: 1.4;
  text-decoration: underline;

  @include mixins.text-link-hover($color-dark-terracotta);
  @include mixins.focus-ring($color-espresso);
}

@media (min-width: 48em) {
  .privacy-section {
    scroll-margin-top: 136px;
  }

  .privacy-section__heading {
    font-size: 2rem;
  }
}

@media (min-width: 64em) {
  .privacy-document {
    font-size: 1.125rem;
    line-height: 1.7;
  }

  .privacy-section {
    scroll-margin-top: 120px;

    & + & {
      margin-top: 100px;
    }
  }

  .privacy-section__heading {
    font-size: 2.5rem;
  }

  .privacy-document p {
    margin-bottom: 20px;
    line-height: 1.7;
  }

  .privacy-document ul,
  .privacy-document ol {
    margin-bottom: 20px;
  }

  .privacy-document li {
    line-height: 1.7;
  }
}
</style>
