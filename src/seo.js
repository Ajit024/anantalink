const SITE = 'https://anantlink.com'
const SHARE_IMAGE = `${SITE}/images/hero-smart-hospital.png`

export const SITE_PAGES = {
  '/': {
    title: 'Hospital Equipment Register & HospitalOS | AnantLink',
    description: 'Put a QR label on each hospital machine to see its status, report faults and track service dates. The equipment register is part of AnantLink HospitalOS, which runs inside your hospital.',
  },
  '/solutions': {
    title: 'Equipment Register & HospitalOS Modules | AnantLink',
    description: 'A QR equipment register for hospitals, with fault reports and service history. See the other AnantLink HospitalOS modules and which are still in development.',
  },
  '/about': {
    title: 'About AnantLink | Connected Care for Hospitals',
    description: 'Learn how AnantLink is building vendor-neutral, offline-first connected-care infrastructure around real hospital workflows and existing systems.',
  },
  '/contact': {
    title: 'Contact AnantLink | Book a Free Equipment Check',
    description: 'Talk with AnantLink in Ludhiana, Punjab. Book a free equipment check for your hospital, or ask about the other HospitalOS modules.',
  },
  '/demo': {
    title: 'Hospital Equipment Register Demo | AnantLink',
    description: 'See the QR equipment register on real app screens, then explore a simulated hospital with the AnantLink modules still in development or on the roadmap.',
  },
  '/privacy': {
    title: 'Privacy Notice | AnantLink',
    description: 'What AnantLink collects through this website, why, and how to ask for a copy, a correction or deletion.',
  },
  '/safeward': {
    title: 'SafeWard on AnantLink HospitalOS | Digital Ward Observations & Clinical Escalation',
    description: 'SafeWard helps hospitals digitise ward observations, configure Early Warning Scores to approved protocols, remind staff when checks are due, and review clinical escalation activity. In development.',
  },
}

const NOT_FOUND_PAGE = {
  title: 'Page not found | AnantLink',
  description: 'This page does not exist on the AnantLink website.',
  robots: 'noindex, follow',
}

export function metadataFor(pathname = '/') {
  const path = pathname.replace(/\/$/, '') || '/'
  const page = SITE_PAGES[path] || NOT_FOUND_PAGE
  return { robots: 'index, follow, max-image-preview:large', ...page, url: `${SITE}${path}`, image: SHARE_IMAGE }
}

export { SITE }
