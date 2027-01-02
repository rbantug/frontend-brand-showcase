export interface PrivacySectionMeta {
  id: string
  number: string
  title: string
}

export const privacySections: PrivacySectionMeta[] = [
  { id: 'introduction', number: '01', title: 'Introduction' },
  { id: 'information-we-collect', number: '02', title: 'Information We Collect' },
  { id: 'how-we-use-information', number: '03', title: 'How We Use Information' },
  { id: 'contact-form-and-enquiries', number: '04', title: 'Contact Form and Enquiries' },
  { id: 'third-party-service-providers', number: '05', title: 'Third-Party Service Providers' },
  { id: 'international-data-transfers', number: '06', title: 'International Data Transfers' },
  {
    id: 'cookies-and-similar-technologies',
    number: '07',
    title: 'Cookies and Similar Technologies',
  },
  { id: 'analytics', number: '08', title: 'Analytics' },
  { id: 'data-retention', number: '09', title: 'Data Retention' },
  { id: 'data-security', number: '10', title: 'Data Security' },
  { id: 'your-privacy-rights', number: '11', title: 'Your Privacy Rights' },
  { id: 'external-links', number: '12', title: 'External Links' },
  { id: 'policy-updates', number: '13', title: 'Policy Updates' },
  { id: 'contact-us', number: '14', title: 'Contact Us' },
  { id: 'about-this-policy', number: '15', title: 'About This Policy' },
]

/** Smooth-scrolls to a privacy section (instant under reduced motion). */
export function scrollToPrivacySection(id: string): void {
  const section = document.getElementById(id)
  if (!section) return
  const reducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  section.scrollIntoView?.({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' })
  window.history.pushState(null, '', `#${id}`)
}
