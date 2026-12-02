import { Eye, Target, TrendingUp, DollarSign, CheckCircle } from 'lucide-react'
import AdBanner from '../components/AdBanner'
import AnimatedSection from '../components/AnimatedSection'
import CTASection from '../components/CTASection'
import Gradient from '../components/Gradient'
import PageHero from '../components/PageHero'
import Photo from '../components/Photo'
import Testimonials from '../components/Testimonials'
import { ABOUT_ACHIEVEMENTS, ABOUT_CAPS, ABOUT_STATS, ABOUT_TEAM, ABOUT_TESTIMONIALS, ABOUT_VALUES } from '../data/content'
import { iconFor } from '../data/icons'
import { track } from '../utils/tracking'

const B = ({ children }) => <strong className="font-semibold text-ink-800">{children}</strong>

const About = () => (
  <div>
    <PageHero
      kicker="About Our Mission"
      title="About Playmonetix"
      sub="We're the digital marketing and revenue growth experts who turn traffic into profit. Our data-driven approach and innovative strategies help businesses scale faster than ever."
      crumbs={[{ label: 'Home', to: '/' }, { label: 'About' }]}
    />

    {/* Who we are */}
    <section className="bg-white py-20 sm:py-28">
      <div className="container-p grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <AnimatedSection className="lg:col-span-6" delay={0.1}>
          <span className="eyebrow">Our Story</span>
          <h2 className="h2 mt-5">
            <Gradient words={2}>Who We Are</Gradient>
          </h2>
          <div className="mt-6 space-y-5 border-l-2 border-primary-200 pl-6 text-base leading-relaxed text-ink-500 sm:text-lg">
            <p>
              Playmonetix is a <B>performance-driven digital marketing agency</B> specializing in revenue growth, conversion
              optimization, and scalable marketing systems. Founded in 2019, we&apos;ve evolved from a small startup to a trusted
              growth partner for businesses worldwide.
            </p>
            <p>
              Our team of <B>certified digital marketing experts</B>, data analysts, and growth strategists work together to
              deliver measurable results that drive business growth and maximize ROI across all digital channels.
            </p>
          </div>
          <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {ABOUT_STATS.map((s) => (
              <li key={s.l} className="card rounded-2xl p-4 text-center shadow-sm">
                <p className="text-gradient font-heading text-2xl font-bold sm:text-3xl">{s.n}</p>
                <p className="mt-1 text-xs font-medium text-ink-500 sm:text-sm">{s.l}</p>
              </li>
            ))}
          </ul>
        </AnimatedSection>
        <AnimatedSection className="lg:col-span-6" delay={0.2} direction="left">
          <div className="relative pb-6 sm:pb-8">
            <div className="pointer-events-none absolute -inset-4 rounded-full bg-primary-600/10 blur-3xl" aria-hidden="true" />
            <Photo
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=400&fit=crop"
              fallback="https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=600&h=400&fit=crop"
              alt="Our Digital Marketing Team"
              className="relative aspect-[3/2] rounded-4xl shadow-card-hover"
              width="600"
              height="400"
            />
            <div className="absolute -bottom-0 left-4 flex items-center gap-3 rounded-2xl border border-ink-100 bg-white p-3.5 shadow-card sm:left-8">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-gradient text-white shadow-glow"><TrendingUp className="h-5 w-5" aria-hidden="true" /></span>
              <span>
                <span className="block font-heading text-base font-bold text-ink-900">500% ROAS</span>
                <span className="block text-xs text-ink-400">Average</span>
              </span>
            </div>
            <div className="absolute -top-4 right-4 flex items-center gap-3 rounded-2xl border border-ink-100 bg-white p-3.5 shadow-card sm:right-8">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-gradient text-white shadow-glow"><DollarSign className="h-5 w-5" aria-hidden="true" /></span>
              <span>
                <span className="block font-heading text-base font-bold text-ink-900">$50M+</span>
                <span className="block text-xs text-ink-400">Revenue Generated</span>
              </span>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>

    {/* Values */}
    <section className="bg-ink-50 py-20 sm:py-28">
      <div className="container-p">
        <AnimatedSection className="mx-auto max-w-3xl text-center">
          <h2 className="h2">
            <Gradient words={2}>Our Core Values</Gradient>
          </h2>
          <p className="lead mt-4">These values guide everything we do and shape our company culture in the digital marketing space.</p>
        </AnimatedSection>
        <AnimatedSection delay={0.1} className="mx-auto mt-10 max-w-4xl">
          <AdBanner
            title="Partner Offer"
            image="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&h=300&fit=crop"
            to="/offer"
            onClick={() => track('ad_click', { location: 'about_top_ad' })}
          />
        </AnimatedSection>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {ABOUT_VALUES.map((v, i) => {
            const Icon = iconFor(v.icon)
            return (
              <AnimatedSection key={v.title} delay={(i % 2) * 0.07}>
                <div className="card card-hover relative h-full overflow-hidden p-6 sm:p-8">
                  <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-primary-100/70 blur-2xl" aria-hidden="true" />
                  <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-glow">
                    <Icon className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <h3 className="h3 relative mt-5">{v.title}</h3>
                  <p className="relative mt-3 text-base leading-relaxed text-ink-400 sm:text-lg">{v.description}</p>
                </div>
              </AnimatedSection>
            )
          })}
        </div>
      </div>
    </section>

    {/* Mission / Vision */}
    <section className="relative overflow-hidden bg-ink-gradient py-20 sm:py-28">
      <div className="pointer-events-none absolute -right-20 top-0 h-96 w-96 animate-blob rounded-full bg-primary-600/25 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-96 w-96 animate-blob rounded-full bg-fuchsia-600/15 blur-3xl" style={{ animationDelay: '4s' }} aria-hidden="true" />
      <div className="dotted-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="container-p relative grid gap-6 lg:grid-cols-2">
        <AnimatedSection>
          <div className="glass-card h-full rounded-4xl p-7 sm:p-10">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-glow">
              <Target className="h-6 w-6" aria-hidden="true" />
            </span>
            <h2 className="mt-5 font-heading text-3xl font-bold text-white">Our Mission</h2>
            <p className="mt-4 text-base leading-relaxed text-ink-200 sm:text-lg">
              To empower businesses through <span className="font-semibold text-white">data-driven digital marketing strategies</span> that drive measurable
              growth, enhance conversion rates, and create sustainable revenue streams that scale with their success.
            </p>
          </div>
        </AnimatedSection>
        <AnimatedSection delay={0.08}>
          <div className="glass-card h-full rounded-4xl p-7 sm:p-10">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-glow">
              <Eye className="h-6 w-6" aria-hidden="true" />
            </span>
            <h2 className="mt-5 font-heading text-3xl font-bold text-white">Our Vision</h2>
            <p className="mt-4 text-base leading-relaxed text-ink-200 sm:text-lg">
              To be the <span className="font-semibold text-white">leading digital marketing and monetization partner</span>, recognized globally for our innovative
              approach, exceptional ROI delivery, and commitment to transforming businesses into revenue-generating powerhouses.
            </p>
          </div>
        </AnimatedSection>
      </div>
    </section>

    {/* Team */}
    <section className="bg-white py-20 sm:py-28">
      <div className="container-p">
        <AnimatedSection className="mx-auto max-w-3xl text-center">
          <h2 className="h2">
            <Gradient words={2}>Meet Our Expert Team</Gradient>
          </h2>
          <p className="lead mt-4">
            Our diverse team of certified digital marketing experts brings together years of experience, cutting-edge knowledge,
            and passion for driving measurable results.
          </p>
        </AnimatedSection>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {ABOUT_TEAM.map((m, i) => (
            <AnimatedSection key={m.name} delay={i * 0.08}>
              <div className="card card-hover h-full p-6 text-center sm:p-8">
                <div className="relative mx-auto h-28 w-28">
                  <Photo
                    src={m.image}
                    fallback="https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=300&h=300&fit=crop"
                    alt={m.name}
                    className="h-28 w-28 rounded-full border-4 border-white shadow-card ring-2 ring-primary-200"
                    width="300"
                    height="300"
                  />
                  <span className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full bg-brand-gradient text-white shadow-glow">
                    <CheckCircle className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
                <h3 className="h3 mt-5">{m.name}</h3>
                <p className="mt-1 text-sm font-semibold text-primary-600">{m.role}</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-ink-400">{m.expertise}</p>
                <p className="mt-4 text-sm leading-relaxed text-ink-500 sm:text-base">{m.description}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {ABOUT_CAPS.map((c, i) => {
            const Icon = iconFor(c.icon)
            return (
              <AnimatedSection key={c.title} delay={i * 0.07}>
                <div className="rounded-3xl border border-primary-100 bg-gradient-to-br from-primary-50 to-white p-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-glow">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="h3 mt-4">{c.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-500 sm:text-base">{c.desc}</p>
                </div>
              </AnimatedSection>
            )
          })}
        </div>
      </div>
    </section>

    {/* Achievements */}
    <section className="relative overflow-hidden bg-ink-gradient py-20 sm:py-28">
      <div className="pointer-events-none absolute -left-24 top-0 h-96 w-96 animate-blob rounded-full bg-primary-600/20 blur-3xl" aria-hidden="true" />
      <div className="dotted-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="container-p relative">
        <AnimatedSection className="mx-auto max-w-3xl text-center">
          <h2 className="font-heading text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            <Gradient dark words={2}>Our Achievements</Gradient>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-300 sm:text-lg">Real results that speak to our expertise and commitment to client success.</p>
        </AnimatedSection>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ABOUT_ACHIEVEMENTS.map((a, i) => {
            const Icon = iconFor(a.icon)
            return (
              <AnimatedSection key={a.title} delay={i * 0.07}>
                <div className="glass-card h-full rounded-3xl p-6 transition duration-300 hover:-translate-y-1 hover:border-primary-400/40">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-glow">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-heading text-xl font-bold text-white">{a.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-300 sm:text-base">{a.description}</p>
                </div>
              </AnimatedSection>
            )
          })}
        </div>
      </div>
    </section>

    <Testimonials items={ABOUT_TESTIMONIALS} />

    <CTASection
      heading="Ready to Scale Your Business?"
      sub="Get a free growth audit and discover how to 3x your digital marketing ROI in 90 days."
      primary={{ to: '/contact', label: 'Get Free Audit' }}
      secondary={{ to: '/service', label: 'View Services' }}
      words={2}
      onPrimaryClick={() => track('cta_click', { location: 'about_bottom_cta' })}
    />
  </div>
)

export default About
