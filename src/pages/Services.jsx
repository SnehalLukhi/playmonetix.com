import { Link } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import AdBanner from '../components/AdBanner'
import AnimatedSection from '../components/AnimatedSection'
import CTASection from '../components/CTASection'
import Gradient from '../components/Gradient'
import PageHero from '../components/PageHero'
import Photo from '../components/Photo'
import { SERVICE_LIST, SERVICE_PROCESS, SERVICE_STATS, SERVICE_WHY } from '../data/content'
import { iconFor } from '../data/icons'
import { track } from '../utils/tracking'

const Services = () => (
  <div>
    <PageHero
      kicker="Complete Digital Marketing Solutions"
      title="Our Services"
      sub="Comprehensive digital marketing and monetization services designed to accelerate your growth and maximize your revenue potential."
      crumbs={[{ label: 'Home', to: '/' }, { label: 'Services' }]}
    />

    <section className="bg-ink-50 py-20 sm:py-28">
      <div className="container-p">
        <AnimatedSection className="mx-auto max-w-3xl text-center">
          <h2 className="h2">
            <Gradient words={2}>Complete Growth Engine</Gradient>
          </h2>
          <p className="lead mt-4">
            From traffic acquisition to revenue optimization — we provide the complete digital marketing and monetization system
            that scales your business.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.1} className="mx-auto mt-10 max-w-4xl">
          <AdBanner
            title="Sponsored"
            image="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&h=300&fit=crop"
            to="/offer"
            onClick={() => track('ad_click', { location: 'services_top_ad' })}
          />
        </AnimatedSection>

        <div className="mt-10 space-y-8 sm:space-y-10">
          {SERVICE_LIST.map((s, i) => {
            const Icon = iconFor(s.icon)
            const flip = i % 2 === 1
            return (
              <AnimatedSection key={s.title}>
                <article className="card grid overflow-hidden rounded-4xl lg:grid-cols-12">
                  <div className={`relative min-h-[240px] overflow-hidden text-white lg:col-span-5 ${flip ? 'lg:order-2' : ''}`}>
                    <Photo src={s.image} alt={s.title} className="absolute inset-0" width="400" height="300" />
                    <div className={`absolute inset-0 ${i % 2 === 0 ? 'bg-gradient-to-t from-ink-900/90 via-ink-900/50 to-ink-900/20' : 'bg-gradient-to-t from-primary-700/90 via-violet-700/50 to-fuchsia-600/20'}`} aria-hidden="true" />
                    <div className="relative flex h-full min-h-[240px] flex-col justify-between gap-10 p-7 sm:p-10">
                      <div className="flex items-start justify-between">
                        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-white ring-1 ring-white/25 backdrop-blur">
                          <Icon className="h-7 w-7" aria-hidden="true" />
                        </span>
                        <span className="font-heading text-6xl font-bold leading-none text-white/30 sm:text-7xl" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                      </div>
                      <h2 className="wrap-safe font-heading text-2xl font-bold sm:text-3xl">{s.title}</h2>
                    </div>
                  </div>
                  <div className={`p-7 sm:p-10 lg:col-span-7 ${flip ? 'lg:order-1' : ''}`}>
                    <p className="text-lg leading-relaxed text-ink-600 sm:text-xl">{s.description}</p>
                    <ul className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                      {s.features.map((f) => (
                        <li key={f} className="flex gap-3 text-sm leading-relaxed text-ink-500 sm:text-base">
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                            <Check className="h-3 w-3" strokeWidth={3.5} aria-hidden="true" />
                          </span>
                          {f}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-8 flex flex-col gap-4 border-t border-ink-100 pt-6 sm:flex-row sm:items-center sm:justify-between">
                      <p className="font-heading text-lg font-bold text-ink-900">{s.price}</p>
                      <Link to={s.link} className="btn btn-primary btn-sm self-start sm:self-auto">
                        Learn More <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              </AnimatedSection>
            )
          })}
        </div>
      </div>
    </section>

    <section className="relative overflow-hidden bg-ink-gradient py-20 sm:py-28">
      <div className="pointer-events-none absolute -left-24 top-0 h-96 w-96 animate-blob rounded-full bg-primary-600/20 blur-3xl" aria-hidden="true" />
      <div className="dotted-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="container-p relative">
        <AnimatedSection className="mx-auto max-w-3xl text-center">
          <h2 className="font-heading text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            <Gradient dark words={2}>Our Proven Process</Gradient>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-300 sm:text-lg">
            A systematic approach to digital marketing success that has generated millions in revenue for our clients.
          </p>
        </AnimatedSection>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICE_PROCESS.map((p, i) => {
            const Icon = iconFor(p.icon)
            return (
              <AnimatedSection key={p.step} delay={(i % 3) * 0.07}>
                <div className="glass-card relative h-full rounded-3xl p-6 transition duration-300 hover:-translate-y-1 hover:border-primary-400/40">
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-glow">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <span className="font-heading text-3xl font-bold text-white/20" aria-hidden="true">{p.step}</span>
                  </div>
                  <h3 className="mt-5 font-heading text-xl font-bold text-white">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-300 sm:text-base">{p.description}</p>
                </div>
              </AnimatedSection>
            )
          })}
        </div>
      </div>
    </section>

    <section className="bg-white py-20 sm:py-28">
      <div className="container-p">
        <AnimatedSection className="mx-auto max-w-3xl text-center">
          <h2 className="h2">
            <Gradient>Why Choose Playmonetix?</Gradient>
          </h2>
          <p className="lead mt-4">Clear KPIs, transparent reporting, and growth experiments that compound your success.</p>
        </AnimatedSection>
        <div className="mt-12 grid gap-5 sm:grid-cols-3">
          {SERVICE_STATS.map((s, i) => {
            const Icon = iconFor(s.icon)
            return (
              <AnimatedSection key={s.l} delay={i * 0.08}>
                <div className="card h-full p-6 text-center">
                  <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-glow">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <p className="text-gradient mt-4 font-heading text-4xl font-bold">{s.n}</p>
                  <p className="mt-1 text-sm font-semibold text-ink-500 sm:text-base">{s.l}</p>
                </div>
              </AnimatedSection>
            )
          })}
        </div>
        <div className="mt-5 grid gap-5 sm:grid-cols-3">
          {SERVICE_WHY.map((w, i) => {
            const Icon = iconFor(w.icon)
            return (
              <AnimatedSection key={w.title} delay={i * 0.08}>
                <div className="card card-hover h-full p-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary-50 text-primary-600">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="h3 mt-4">{w.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-400 sm:text-base">{w.desc}</p>
                </div>
              </AnimatedSection>
            )
          })}
        </div>
      </div>
    </section>

    <CTASection
      heading="Ready to Scale Your Revenue?"
      sub="Get a free growth audit and discover how to 3x your digital marketing ROI in 90 days."
      primary={{ to: '/contact', label: 'Get Free Growth Audit' }}
      secondary={{ to: '/quote', label: 'Get Custom Quote' }}
      words={2}
      onPrimaryClick={() => track('cta_click', { location: 'services_bottom_cta' })}
    />
  </div>
)

export default Services
