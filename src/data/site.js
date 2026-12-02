// Shared site data. Copy comes from the original site (see content.js), with the brand name swapped to Playmonetix.
import { HOME_SERVICES } from './content'

export const SITE = {
  name: 'Playmonetix',
  email: 'info@playmonetix.com',
  addressLines: ['531A Upper Cross Street', '#04-95 Hong Lim Complex', 'Singapore-051531'],
  // Short form for the footer, full form for the contact page.
  hours: ['Mon-Fri: 9:00 AM - 6:00 PM', 'Sat: 10:00 AM - 4:00 PM'],
  hoursFull: ['Monday - Friday: 9:00 AM - 6:00 PM', 'Saturday: 10:00 AM - 4:00 PM', 'Sunday: Closed'],
}

export const NAV = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Services', href: '/service' },
  { name: 'Career', href: '/career/career-openings' },
  { name: 'Contact', href: '/contact' },
]

const SLUGS = ['search-arbitrage', 'social-media-marketing', 'conversion-optimization', 'monetisation', 'digitalmarketing', 'growth-marketing']
const QUOTES = {
  'search-arbitrage': '/searcharbitragesquote',
  'social-media-marketing': '/socialmediamarketingquote',
  'conversion-optimization': '/quote',
  monetisation: '/monetisationquote',
  digitalmarketing: '/quote',
  'growth-marketing': '/quote',
}

// Service cards as listed on the original Home page (same order, titles, descriptions and highlights).
export const SERVICES = HOME_SERVICES.map((s, i) => ({
  slug: SLUGS[i],
  num: String(i + 1).padStart(2, '0'),
  title: s.title,
  short: s.description,
  features: s.features,
  image: s.image,
  quote: QUOTES[SLUGS[i]],
}))

export const getService = (slug) => SERVICES.find((s) => s.slug === slug)

// The original header menu lists these four services only.
export const HEADER_SERVICES = ['search-arbitrage', 'social-media-marketing', 'monetisation', 'digitalmarketing'].map(getService)

export const FOOTER_SERVICES = [
  'Digital Marketing Strategy',
  'SEO & Content Marketing',
  'Paid Ads (Google/Facebook)',
  'Conversion Rate Optimization',
  'Affiliate Monetisation',
  'Analytics & Tracking',
]
