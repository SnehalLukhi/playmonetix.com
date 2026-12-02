import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import AnimatedSection from './AnimatedSection'
import Gradient from './Gradient'

// Gradient call-to-action band with soft glow. Used at the bottom of most pages.
// A 'to' that starts with # scrolls within the page.
const CtaLink = ({ to, className, onClick, children }) =>
  to.startsWith('#') ? (
    <a href={to} onClick={onClick} className={className}>{children}</a>
  ) : (
    <Link to={to} onClick={onClick} className={className}>{children}</Link>
  )

const CTASection = ({
  heading = 'Ready to grow faster?',
  sub = 'Get a free strategy session and tailored quote.',
  primary = { to: '/contact', label: 'Get Started' },
  secondary = { to: '/service', label: 'See Services' },
  onPrimaryClick,
  words = 1,
}) => (
  <section className="bg-white px-4 py-14 sm:px-8 sm:py-20">
    <AnimatedSection className="mx-auto max-w-7xl">
      <div className="relative overflow-hidden rounded-4xl bg-ink-gradient px-6 py-14 text-center shadow-card-hover sm:px-12 sm:py-20">
        <div className="pointer-events-none absolute -left-16 -top-20 h-80 w-80 animate-blob rounded-full bg-primary-500/40 blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-24 -right-16 h-80 w-80 animate-blob rounded-full bg-fuchsia-500/30 blur-3xl" style={{ animationDelay: '4s' }} aria-hidden="true" />
        <div className="dotted-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-3xl">
          <h2 className="wrap-safe font-heading text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            <Gradient dark words={words}>{heading}</Gradient>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-ink-300 sm:text-lg">{sub}</p>
          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
            <CtaLink to={primary.to} onClick={onPrimaryClick} className="btn btn-primary">
              {primary.label}
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </CtaLink>
            {secondary && (
              <CtaLink to={secondary.to} className="btn btn-ghost">
                {secondary.label}
              </CtaLink>
            )}
          </div>
        </div>
      </div>
    </AnimatedSection>
  </section>
)

export default CTASection
