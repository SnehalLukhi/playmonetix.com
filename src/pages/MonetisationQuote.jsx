import QuoteForm from '../components/QuoteForm'
import { MQ_FRAMEWORK, MQ_PLATFORMS, MQ_STATS, MQ_WHY } from '../data/content'

const config = {
  kicker: 'Monetization Solutions',
  title: 'Maximize Revenue Across All Platforms',
  words: 4,
  sub: 'Transform your App, Web, and Game properties into revenue-generating machines. Our proven strategies deliver measurable results across all monetization channels.',
  trackName: 'quote_monetisation',
  stats: MQ_STATS,
  showcase: {
    title: 'Platform-Specific Monetization',
    sub: 'Each platform requires unique monetization strategies. We specialize in maximizing revenue across Apps, Web, and Games.',
    labels: { features: 'Key Features:', benefits: 'Key Benefits:', track: 'Our Track Record:' },
    items: MQ_PLATFORMS,
  },
  framework: {
    title: 'Our Monetization Framework',
    sub: 'We use proven strategies to maximize revenue across all monetization channels',
    items: MQ_FRAMEWORK,
  },
  formTitle: 'Get Your Monetization Strategy',
  formSub: "Tell us about your platform and goals, and we'll create a personalized monetization plan",
  fields: [
    { name: 'name', label: 'Full Name', required: true, placeholder: 'Enter your full name' },
    { name: 'email', label: 'Email Address', type: 'email', required: true, placeholder: 'Enter your email' },
    { name: 'company', label: 'Company Name', placeholder: 'Enter your company name' },
    { name: 'website', label: 'Website/App URL', type: 'url', placeholder: 'https://yourwebsite.com or App Store link' },
    {
      name: 'platform',
      label: 'Platform Type',
      type: 'select',
      required: true,
      placeholder: 'Select platform',
      options: [
        { value: 'mobile-app', label: 'Mobile App (iOS/Android)' },
        { value: 'web', label: 'Web Application' },
        { value: 'game', label: 'Game (Mobile/Web/Console)' },
        { value: 'multi-platform', label: 'Multi-Platform' },
        { value: 'other', label: 'Other' },
      ],
    },
    {
      name: 'monthlyUsers',
      label: 'Monthly Active Users',
      type: 'select',
      placeholder: 'Select user count',
      options: [
        { value: 'under-1k', label: 'Under 1,000' },
        { value: '1k-10k', label: '1,000 - 10,000' },
        { value: '10k-100k', label: '10,000 - 100,000' },
        { value: '100k-1m', label: '100,000 - 1M' },
        { value: '1m-10m', label: '1M - 10M' },
        { value: 'over-10m', label: 'Over 10M' },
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
        { value: '50k-100k', label: '$50,000 - $100,000' },
        { value: 'over-100k', label: 'Over $100,000' },
      ],
    },
    {
      name: 'timeline',
      label: 'Timeline for Implementation',
      type: 'select',
      placeholder: 'Select timeline',
      options: [
        { value: 'asap', label: 'ASAP (Within 1 week)' },
        { value: '1-month', label: 'Within 1 month' },
        { value: '2-3-months', label: '2-3 months' },
        { value: '3-6-months', label: '3-6 months' },
        { value: 'flexible', label: 'Flexible timeline' },
      ],
    },
    {
      name: 'goals',
      label: 'What are your main monetization goals?',
      type: 'textarea',
      required: true,
      full: true,
      placeholder: 'Tell us about your revenue goals, target metrics (ARPDAU, RPM, LTV), and any specific monetization challenges...',
    },
  ],
  submitLabel: 'Get My Monetization Strategy',
  footnote: "We'll respond within 24 hours with your personalized monetization plan",
  why: {
    title: 'Why Choose Playmonetix?',
    sub: "We're not just another monetization company. We're your strategic partner in maximizing revenue across all platforms.",
    items: MQ_WHY,
  },
  cta: {
    heading: 'Ready to Maximize Your Revenue?',
    sub: "Join hundreds of developers and publishers who've increased their revenue by 500%+ with our proven monetization strategies.",
    words: 2,
    primary: { to: '#quote-form', label: 'Get Started Now' },
    secondary: { to: '/contact', label: 'Schedule a Call' },
  },
}

const MonetisationQuote = () => <QuoteForm config={config} />

export default MonetisationQuote
