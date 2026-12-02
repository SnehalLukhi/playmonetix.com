import QuoteForm from '../components/QuoteForm'
import { SMQ_CHANNELS, SMQ_FRAMEWORK, SMQ_PLATFORMS, SMQ_STATS, SMQ_WHY } from '../data/content'

const config = {
  kicker: 'Social Media Monetization',
  title: 'Transform Your Social Presence Into Revenue',
  sub: 'Unlock the full monetization potential of Facebook, TikTok, Snapchat, LinkedIn, and Twitter. Turn your social media presence into a profitable business with our proven strategies.',
  trackName: 'quote_social',
  stats: SMQ_STATS,
  showcase: {
    title: 'Platform Monetization Strategies',
    sub: 'Each platform offers unique monetization opportunities. We help you maximize revenue across all channels.',
    labels: { features: 'Monetization Features:', benefits: 'Key Benefits:' },
    items: SMQ_PLATFORMS,
  },
  framework: {
    title: 'Our Monetization Framework',
    sub: 'We use proven strategies to help you generate revenue from your social media presence',
    items: SMQ_FRAMEWORK,
  },
  formTitle: 'Get Your Social Monetization Plan',
  formSub: "Tell us about your social media presence and goals, and we'll create a personalized monetization strategy",
  fields: [
    { name: 'name', label: 'Full Name', required: true, placeholder: 'Enter your full name' },
    { name: 'email', label: 'Email Address', type: 'email', required: true, placeholder: 'Enter your email' },
    { name: 'company', label: 'Company Name', placeholder: 'Enter your company name' },
    { name: 'website', label: 'Website URL', type: 'url', placeholder: 'https://yourwebsite.com' },
    {
      name: 'industry',
      label: 'Industry',
      type: 'select',
      required: true,
      placeholder: 'Select your industry',
      options: [
        { value: 'ecommerce', label: 'E-commerce & Retail' },
        { value: 'saas', label: 'SaaS & Technology' },
        { value: 'healthcare', label: 'Healthcare & Wellness' },
        { value: 'finance', label: 'Finance & Fintech' },
        { value: 'education', label: 'Education & Training' },
        { value: 'entertainment', label: 'Entertainment & Media' },
        { value: 'realestate', label: 'Real Estate' },
        { value: 'food', label: 'Food & Beverage' },
        { value: 'fashion', label: 'Fashion & Beauty' },
        { value: 'other', label: 'Other' },
      ],
    },
    {
      name: 'monthlyBudget',
      label: 'Monthly Marketing Budget',
      type: 'select',
      placeholder: 'Select budget range',
      options: [
        { value: 'under-5k', label: 'Under $5,000' },
        { value: '5k-10k', label: '$5,000 - $10,000' },
        { value: '10k-25k', label: '$10,000 - $25,000' },
        { value: '25k-50k', label: '$25,000 - $50,000' },
        { value: '50k-100k', label: '$50,000 - $100,000' },
        { value: 'over-100k', label: 'Over $100,000' },
      ],
    },
    {
      name: 'goals',
      label: 'What are your main monetization goals?',
      type: 'textarea',
      required: true,
      full: true,
      placeholder: 'Tell us about your revenue goals, target audience, and any specific monetization objectives...',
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
  chips: { name: 'currentChannels', label: 'Current Social Media Channels', options: SMQ_CHANNELS },
  submitLabel: 'Get My Monetization Plan',
  footnote: "We'll respond within 24 hours with your personalized social media monetization strategy",
  why: {
    title: 'Why Choose Playmonetix for Social Media?',
    sub: "We're not just another social media agency. We're your strategic partner in maximizing social revenue.",
    items: SMQ_WHY,
  },
  cta: {
    heading: 'Ready to Monetize Your Social Media?',
    sub: "Join hundreds of creators and businesses who've increased their social media revenue by 400%+ with our proven strategies.",
    words: 3,
    primary: { to: '#quote-form', label: 'Get Started Now' },
    secondary: { to: '/contact', label: 'Schedule a Call' },
  },
}

const SocialMediaMarketingQuote = () => <QuoteForm config={config} />

export default SocialMediaMarketingQuote
