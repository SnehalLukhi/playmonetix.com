import { Mail, MapPin } from 'lucide-react'
import AnimatedSection from '../components/AnimatedSection'
import PageHero from '../components/PageHero'
import { SITE } from '../data/site'

const SECTIONS = [
  {
    t: 'Information We Collect',
    body: [
      'At Playmonetix, we collect information you provide directly to us (for example when you request a quote, subscribe, or contact support). This can include your name, company, email, phone, website URL, budget range and project details you share. We also collect certain data automatically such as device information, IP address, pages visited and interactions with our site.',
    ],
  },
  {
    t: 'How We Use Your Information',
    body: ['We use the information we collect to:'],
    list: [
      'Provide, maintain, and improve our services',
      'Process transactions and send related information',
      'Send technical notices, updates, and support messages',
      'Respond to your comments and questions',
      'Monitor and analyze trends and usage',
      'Run digital marketing campaigns (paid media, email) with your consent',
      'Measure conversions and attribute revenue to campaigns',
    ],
  },
  {
    t: 'Information Sharing',
    body: [
      'We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except as described in this policy. We may share your information in certain limited circumstances, such as with service providers who assist us in operating our website or conducting our business.',
    ],
  },
  {
    t: 'Cookies, Pixels and Analytics',
    body: [
      'We use cookies and similar technologies (including pixels and tags) to operate the site, remember preferences and understand performance. We also use analytics tools (e.g., Google Analytics 4) to measure usage, and advertising platforms (e.g., Google/Meta/LinkedIn) to run campaigns and measure conversions.',
    ],
    list: [
      'You can control cookies via your browser settings.',
      'We may use server-side tagging or third‑party platforms for more accurate attribution.',
      'Data is aggregated and not used to identify you personally unless you submit forms.',
    ],
  },
  {
    t: 'Affiliate Links and Monetisation',
    body: [
      'Some pages may contain affiliate links or promotional offers. If you click an affiliate link and make a purchase, we may receive a commission at no additional cost to you. We only recommend tools or services we believe can provide value.',
    ],
  },
  {
    t: 'Data Security',
    body: [
      'We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet or electronic storage is 100% secure, so we cannot guarantee absolute security.',
    ],
  },
  {
    t: 'Your Choices',
    body: ['You can opt‑out of marketing communications at any time and request access, correction or deletion of your data, subject to applicable law.'],
  },
  {
    t: 'Legal Basis',
    body: ['We process personal data based on consent, contract performance, legitimate interests and/or legal obligations, depending on the context.'],
  },
  {
    t: 'Changes to This Policy',
    body: [
      'We may update this privacy policy from time to time. We will notify you of any changes by posting the new privacy policy on this page and updating the "Last updated" date.',
    ],
  },
]

const PrivacyPolicy = () => (
  <div>
    <PageHero
      kicker="Legal"
      title="Privacy Policy"
      words={2}
      sub={`Last updated: ${new Date().toLocaleDateString()}`}
      crumbs={[{ label: 'Home', to: '/' }, { label: 'Privacy Policy' }]}
    />
    <section className="bg-ink-50 py-14 sm:py-20">
      <div className="container-p max-w-4xl space-y-5">
        {SECTIONS.map((s, i) => (
          <AnimatedSection key={s.t}>
            <section className="card p-6 sm:p-8">
              <h2 className="flex items-start gap-4 font-heading text-xl font-bold text-ink-900 wrap-safe sm:text-2xl">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-gradient text-sm font-bold text-white shadow-glow">{i + 1}</span>
                <span className="pt-1.5">{s.t}</span>
              </h2>
              {s.body?.map((p) => (
                <p key={p} className="mt-4 text-base leading-relaxed text-ink-500 sm:text-lg">{p}</p>
              ))}
              {s.list && (
                <ul className="mt-4 list-disc space-y-2 pl-6 text-base leading-relaxed text-ink-500 marker:text-primary-500 sm:text-lg">
                  {s.list.map((l) => <li key={l}>{l}</li>)}
                </ul>
              )}
            </section>
          </AnimatedSection>
        ))}
        <AnimatedSection>
          <section className="relative overflow-hidden rounded-3xl bg-ink-gradient p-6 shadow-card-hover sm:p-8">
            <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-primary-600/35 blur-3xl" aria-hidden="true" />
            <div className="relative">
              <h2 className="flex items-start gap-4 font-heading text-xl font-bold text-white sm:text-2xl">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-sm font-bold text-white">{SECTIONS.length + 1}</span>
                <span className="pt-1.5">Contact Us</span>
              </h2>
              <p className="mt-4 text-base text-ink-300 sm:text-lg">If you have any questions about this privacy policy, please contact us at:</p>
              <p className="mt-4 flex items-start gap-3 text-base text-white sm:text-lg">
                <Mail className="mt-1 h-5 w-5 shrink-0 text-primary-300" aria-hidden="true" />
                <span><strong>Email:</strong> <a className="wrap-safe font-semibold underline decoration-primary-400 underline-offset-4 hover:text-primary-200" href={`mailto:${SITE.email}`}>{SITE.email}</a></span>
              </p>
              <p className="mt-2 flex items-start gap-3 text-base text-ink-200 sm:text-lg">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-primary-300" aria-hidden="true" />
                <span><strong className="text-white">Address:</strong> {SITE.addressLines.join(', ')}</span>
              </p>
            </div>
          </section>
        </AnimatedSection>
      </div>
    </section>
  </div>
)

export default PrivacyPolicy
