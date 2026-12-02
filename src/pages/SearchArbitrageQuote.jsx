import QuoteForm from '../components/QuoteForm'
import { SAQ_PARTNERS, SAQ_STATS, SAQ_WHY } from '../data/content'

const config = {
  kicker: 'Search Arbitrage Quote',
  title: 'Get Your Custom Search Arbitrage Plan',
  words: 3,
  sub: 'Unlock the full potential of your traffic with our premium partner network. Get a tailored strategy for Afd, Rsoc, Afs, Yahoo, and Bing integration.',
  trackName: 'quote_search_arbitrage',
  stats: SAQ_STATS,
  showcase: {
    title: 'Our Premium Partner Network',
    sub: "We work with the industry's leading search arbitrage partners to maximize your revenue potential",
    labels: { features: 'Key Features:', benefits: 'Benefits:' },
    items: SAQ_PARTNERS,
  },
  formTitle: 'Get Your Custom Quote',
  formSub: "Tell us about your traffic and goals, and we'll create a personalized arbitrage strategy",
  fields: [
    { name: 'name', label: 'Full Name', required: true, placeholder: 'Enter your full name' },
    { name: 'email', label: 'Email Address', type: 'email', required: true, placeholder: 'Enter your email' },
    { name: 'company', label: 'Company Name', placeholder: 'Enter your company name' },
    { name: 'website', label: 'Website URL', type: 'url', placeholder: 'https://yourwebsite.com' },
    {
      name: 'monthlyTraffic',
      label: 'Monthly Traffic Volume',
      type: 'select',
      required: true,
      placeholder: 'Select traffic volume',
      options: [
        { value: 'under-10k', label: 'Under 10,000 visitors' },
        { value: '10k-50k', label: '10,000 - 50,000 visitors' },
        { value: '50k-100k', label: '50,000 - 100,000 visitors' },
        { value: '100k-500k', label: '100,000 - 500,000 visitors' },
        { value: '500k-1m', label: '500,000 - 1M visitors' },
        { value: 'over-1m', label: 'Over 1M visitors' },
      ],
    },
    {
      name: 'currentRevenue',
      label: 'Current Monthly Revenue',
      type: 'select',
      placeholder: 'Select revenue range',
      options: [
        { value: 'under-1k', label: 'Under $1,000' },
        { value: '1k-5k', label: '$1,000 - $5,000' },
        { value: '5k-10k', label: '$5,000 - $10,000' },
        { value: '10k-25k', label: '$10,000 - $25,000' },
        { value: '25k-50k', label: '$25,000 - $50,000' },
        { value: 'over-50k', label: 'Over $50,000' },
      ],
    },
    {
      name: 'goals',
      label: 'What are your main goals?',
      type: 'textarea',
      required: true,
      full: true,
      placeholder: 'Tell us about your revenue goals, target markets, and any specific requirements...',
    },
    {
      name: 'timeline',
      label: 'Timeline for Implementation',
      type: 'select',
      full: true,
      placeholder: 'Select timeline',
      options: [
        { value: 'asap', label: 'ASAP (Within 1 week)' },
        { value: '1-month', label: 'Within 1 month' },
        { value: '2-3-months', label: '2-3 months' },
        { value: '3-6-months', label: '3-6 months' },
        { value: 'flexible', label: 'Flexible timeline' },
      ],
    },
  ],
  submitLabel: 'Get My Custom Quote',
  footnote: "We'll respond within 24 hours with your personalized arbitrage strategy",
  why: {
    title: 'Why Choose Playmonetix?',
    sub: "We're not just another arbitrage company. We're your strategic partner in maximizing search revenue.",
    items: SAQ_WHY,
  },
  cta: {
    heading: 'Ready to Maximize Your Search Revenue?',
    sub: "Join hundreds of publishers who've increased their revenue by 300%+ with our premium arbitrage network.",
    words: 2,
    primary: { to: '#quote-form', label: 'Get Started Now' },
    secondary: { to: '/contact', label: 'Schedule a Call' },
  },
}

const SearchArbitrageQuote = () => <QuoteForm config={config} />

export default SearchArbitrageQuote
