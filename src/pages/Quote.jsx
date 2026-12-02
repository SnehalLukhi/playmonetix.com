import QuoteForm from '../components/QuoteForm'
import { QUOTE_CHANNELS, QUOTE_INCLUDES } from '../data/content'

const config = {
  kicker: 'Free Quote',
  title: 'Request a Growth Quote',
  words: 2,
  sub: "Tell us about your digital marketing and monetisation goals. We'll send a tailored plan, timeline, and pricing.",
  trackName: 'quote_general',
  includesTitle: "What's included",
  includes: QUOTE_INCLUDES,
  fields: [
    { name: 'name', label: 'Your Name', required: true },
    { name: 'email', label: 'Email', type: 'email', required: true },
    { name: 'website', label: 'Website / App URL', type: 'url', full: true },
    {
      name: 'monthlyBudget',
      label: 'Estimated Monthly Budget',
      type: 'select',
      options: [
        { value: '<$2k', label: 'Less than $2k' },
        { value: '$2k-$5k', label: '$2k - $5k' },
        { value: '$5k-$15k', label: '$5k - $15k' },
        { value: '>$15k', label: 'Above $15k' },
      ],
    },
    { name: 'goals', label: 'Primary Goal (ROAS, leads, sales)' },
    { name: 'message', label: 'Message', type: 'textarea', full: true, placeholder: 'Tell us about your audience, product, and current marketing...' },
  ],
  chips: { name: 'channels', label: 'Channels of Interest', options: QUOTE_CHANNELS },
  submitLabel: 'Request Quote',
  footnote: 'We respond within 24 hours. No spam.',
}

const Quote = () => <QuoteForm config={config} />

export default Quote
