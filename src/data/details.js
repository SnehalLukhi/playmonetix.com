// Service detail pages. Headings, intros and card copy come from the original service pages.
import {
  SD_DM_SECTIONS, SD_MO_APP, SD_MO_GAME, SD_MO_OVERVIEW, SD_MO_WEB, SD_PAGES_META, SD_SA_CARDS, SD_SA_ENGINE, SD_SA_PARTNERS,
  SD_SM_CHANNELS, SD_SM_GET, SERVICE_LIST,
} from './content'

const byTitle = (t) => SERVICE_LIST.find((s) => s.title === t)
const co = byTitle('Conversion Optimization')
const gm = byTitle('Growth Marketing')

const included = (s) => ({
  kind: 'included',
  title: "What's included",
  items: s.features,
  price: s.price,
  image: s.image,
})

const servicesCta = {
  heading: 'Ready to Scale Your Revenue?',
  sub: 'Get a free growth audit and discover how to 3x your digital marketing ROI in 90 days.',
  primary: { to: '/contact', label: 'Get Free Growth Audit' },
  secondary: { to: '/quote', label: 'Get Custom Quote' },
}

export const DETAILS = {
  'search-arbitrage': {
    kicker: 'Search Arbitrage',
    title: SD_PAGES_META['search-arbitrage'].title,
    sub: SD_PAGES_META['search-arbitrage'].tagline,
    intro: {
      paragraphs: SD_PAGES_META['search-arbitrage'].intro,
      image: { src: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?q=80&w=1200&auto=format&fit=crop', alt: 'Search arbitrage analytics' },
      button: { to: '/searcharbitragesquote', label: 'Get Started' },
    },
    sections: [
      {
        kind: 'cards',
        title: 'Arbitrage Partners',
        sub: 'Afd, Rsoc, Afs, Yahoo & Bing — the core partners we integrate with and optimize across.',
        items: SD_SA_CARDS,
      },
      {
        kind: 'photo',
        title: 'Arbitrage Partners',
        sub: 'We integrate with premium search demand and optimize in real time for RPM and compliance.',
        items: SD_SA_PARTNERS,
      },
      { kind: 'engine', items: SD_SA_ENGINE },
    ],
  },
  'social-media-marketing': {
    kicker: 'Social Media Marketing',
    title: 'Own Every Social Channel',
    sub: 'We build platform‑native campaigns and creatives that entertain, educate and convert across Facebook, TikTok, Snapchat, LinkedIn and Twitter (X).',
    sections: [
      {
        kind: 'photo',
        title: 'Channel Playbooks',
        sub: 'High‑impact creative formats, audience strategies and optimization frameworks for each platform.',
        items: SD_SM_CHANNELS,
        wide: true,
      },
      { kind: 'tiles', title: 'What You Get', sub: 'Everything you need for profitable social growth.', items: SD_SM_GET },
    ],
    cta: {
      heading: 'Let’s Launch Your Best Social Yet',
      sub: 'Get a channel‑wise plan with creatives, targeting, budgets and KPI projections.',
      primary: { to: '/socialmediamarketingquote', label: 'Get Started' },
    },
  },
  monetisation: {
    kicker: 'Revenue Optimization',
    title: SD_PAGES_META.monetisation.title,
    sub: SD_PAGES_META.monetisation.tagline,
    heroImage: { src: 'https://images.unsplash.com/photo-1556157381-9713bf2721fa?q=80&w=1200&auto=format&fit=crop', fallback: 'https://images.unsplash.com/photo-1558522195-e1201b090344?q=80&w=1200&auto=format&fit=crop', alt: 'Monetisation dashboard' },
    sections: [
      { kind: 'overview', items: SD_MO_OVERVIEW },
      { kind: 'bullets', title: 'App Monetization', sub: 'Turn your mobile app into a revenue engine with smarter ad strategy, mediation and premium demand.', items: SD_MO_APP },
      { kind: 'bullets', title: 'Web Monetization', sub: 'Unlock new revenue with better layouts, header bidding and affiliate flows for your site.', items: SD_MO_WEB },
      { kind: 'bullets', title: 'Game Monetization', sub: 'Grow LTV with the right balance of ads and in‑app purchases across genres.', items: SD_MO_GAME },
    ],
    cta: {
      heading: 'Build Your Monetization Plan',
      sub: 'Get an App/Web/Game strategy with projected RPM, ARPDAU and LTV improvements.',
      primary: { to: '/monetisationquote', label: 'Get Monetisation' },
    },
  },
  digitalmarketing: {
    kicker: 'Digital Marketing',
    title: 'Scale What Works',
    sub: 'Google Ads, App Installs, Lead Gen, Affiliate and E‑commerce — executed with measurement and speed.',
    sections: SD_DM_SECTIONS.map((s) => ({ kind: 'cards', title: s.heading, items: s.cards })),
    cta: {
      heading: 'Get Your Digital Marketing Plan',
      sub: 'Channel mix, budgets and KPI projections for Google Ads, App, Lead Gen, Affiliate and E‑commerce.',
      primary: { to: '/quote', label: 'Get Plan' },
    },
  },
  'conversion-optimization': {
    kicker: 'Services',
    title: co.title,
    sub: co.description,
    heroImage: { src: co.image, alt: co.title },
    sections: [included(co)],
    cta: servicesCta,
  },
  'growth-marketing': {
    kicker: 'Services',
    title: gm.title,
    sub: gm.description,
    heroImage: { src: gm.image, alt: gm.title },
    sections: [included(gm)],
    cta: servicesCta,
  },
}
