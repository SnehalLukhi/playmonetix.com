import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Award, Check, Clock, Shield, Sparkles } from 'lucide-react'
import AdBanner from '../components/AdBanner'
import AnimatedSection from '../components/AnimatedSection'
import CTASection from '../components/CTASection'
import Gradient from '../components/Gradient'
import HeroVisual from '../components/HeroVisual'
import Photo from '../components/Photo'
import Tabs from '../components/Tabs'
import Testimonials from '../components/Testimonials'
import { HOME_ENGINE, HOME_PROCESS, HOME_STATS, HOME_TESTIMONIALS, HOME_WHY } from '../data/content'
import { SERVICES } from '../data/site'
import { SERVICE_ICONS, iconFor } from '../data/icons'
import { track } from '../utils/tracking'

// Bento layout: spans on a 6-column grid, plus a visual tone per card.
const BENTO = [
  { span: 'lg:col-span-4', tone: 'dark' },
  { span: 'lg:col-span-2', tone: 'light' },
  { span: 'lg:col-span-2', tone: 'light' },
  { span: 'lg:col-span-4', tone: 'brand' },
  { span: 'lg:col-span-3', tone: 'light' },
  { span: 'lg:col-span-3', tone: 'light' },
]

const TONES = {
  light: {
    shell: 'from-ink-100 to-ink-100 hover:from-primary-400 hover:via-violet-400 hover:to-fuchsia-400',
    inner: 'bg-white',
    title: 'text-ink-900',
    text: 'text-ink-400',
    list: 'text-ink-600',
    check: 'text-emerald-500',
    more: 'text-primary-600 group-hover:text-primary-700',
    icon: 'bg-brand-gradient text-white shadow-glow',
  },
  dark: {
    shell: 'from-white/15 to-white/5 hover:from-primary-400 hover:via-violet-400 hover:to-fuchsia-400',
    inner: 'bg-ink-gradient',
    title: 'text-white',
    text: 'text-ink-300',
    list: 'text-ink-200',
    check: 'text-primary-300',
    more: 'text-primary-200 group-hover:text-white',
    icon: 'bg-brand-gradient text-white shadow-glow',
  },
  brand: {
    shell: 'from-primary-400/60 to-fuchsia-400/60 hover:from-primary-300 hover:to-fuchsia-300',
    inner: 'bg-gradient-to-br from-primary-600 via-violet-600 to-fuchsia-600',
    title: 'text-white',
    text: 'text-white/85',
    list: 'text-white',
    check: 'text-white',
    more: 'text-white',
    icon: 'bg-white/20 text-white ring-1 ring-white/30',
  },
}

const TRUST = [
  { icon: Shield, label: 'GDPR Compliant' },
  { icon: Award, label: 'Certified Experts' },
  { icon: Clock, label: '24/7 Support' },
]

const Home = () => {
  const [step, setStep] = useState(HOME_PROCESS[0].step)
  const activeStep = HOME_PROCESS.find((p) => p.step === step)
  const ActiveIcon = iconFor(activeStep.icon)

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden bg-ink-gradient">
        <div className="pointer-events-none absolute -right-24 -top-24 h-[560px] w-[560px] animate-blob rounded-full bg-primary-600/25 blur-3xl sm:h-[640px] sm:w-[640px]" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-32 -left-24 h-[460px] w-[460px] animate-blob rounded-full bg-fuchsia-600/15 blur-3xl" style={{ animationDelay: '3s' }} aria-hidden="true" />
        <div className="dotted-grid pointer-events-none absolute inset-0" aria-hidden="true" />

        <div className="container-p relative grid items-center gap-14 py-16 sm:py-20 lg:grid-cols-12 lg:py-28">
          <div className="lg:col-span-6">
            <AnimatedSection>
              <span className="eyebrow-dark">
                <Sparkles className="h-3.5 w-3.5 text-primary-300" aria-hidden="true" />
                Digital Marketing &amp; Revenue Growth Experts
              </span>
              <h1 className="mt-6 font-heading text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
                Scale <span className="text-gradient-light">Revenue</span>
                <br className="hidden sm:block" /> With Performance Marketing
              </h1>
            </AnimatedSection>

            <AnimatedSection delay={0.1}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-300 sm:text-xl">
                Search Arbitrage, Social Media, Digital Marketing and Monetisation — executed by experts, measured daily, and
                optimized for ROAS, CPA and LTV.
              </p>
              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <Link to="/contact" onClick={() => track('cta_click', { location: 'home_hero_primary' })} className="btn btn-primary group">
                  Get Free Growth Audit <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
                <Link to="/service" className="btn btn-ghost">Explore Services</Link>
              </div>
              <ul className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {HOME_STATS.map((s) => (
                  <li key={s.label} className="glass-dark rounded-2xl px-4 py-3.5">
                    <p className="text-gradient-light font-heading text-2xl font-bold leading-none sm:text-3xl">{s.number}</p>
                    <p className="mt-2 text-xs font-medium leading-snug text-ink-200 sm:text-[13px]">{s.label}</p>
                  </li>
                ))}
              </ul>
            </AnimatedSection>
          </div>

          <div className="lg:col-span-6">
            <AnimatedSection delay={0.2} direction="left">
              <HeroVisual />
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="border-b border-ink-100 bg-white">
        <ul className="container-p flex flex-wrap items-center justify-center gap-x-10 gap-y-3 py-6 text-sm font-semibold text-ink-600">
          {TRUST.map((t) => (
            <li key={t.label} className="flex items-center gap-2.5">
              <t.icon className="h-5 w-5 text-primary-500" aria-hidden="true" />
              {t.label}
            </li>
          ))}
        </ul>
      </section>

      {/* SERVICES: bento grid */}
      <section className="relative bg-white py-20 sm:py-28">
        <div className="dotted-grid-light pointer-events-none absolute inset-x-0 top-0 h-72 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden="true" />
        <div className="container-p relative">
          <AnimatedSection className="mx-auto max-w-3xl text-center">
            <span className="eyebrow">What We Do</span>
            <h2 className="h2 mt-5">
              <Gradient words={2}>Complete Growth Engine</Gradient>
            </h2>
            <p className="lead mt-5">
              From traffic acquisition to revenue optimization — we build the complete digital marketing and monetization system
              that scales your business.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.1} className="mx-auto mt-10 max-w-4xl">
            <AdBanner
              title="Sponsored"
              image="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&h=300&fit=crop"
              to="/offer"
              onClick={() => track('ad_click', { location: 'home_top_ad' })}
            />
          </AnimatedSection>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
            {SERVICES.map((s, i) => {
              const b = BENTO[i]
              const t = TONES[b.tone]
              const Icon = SERVICE_ICONS[s.slug]
              return (
                <AnimatedSection key={s.slug} delay={(i % 3) * 0.06} className={`${b.span} ${i === 0 || i === 3 ? 'md:col-span-2' : ''}`}>
                  <Link
                    to={`/service/${s.slug}`}
                    className={`group block h-full rounded-3xl bg-gradient-to-br p-px transition duration-300 hover:-translate-y-1 hover:shadow-card-hover ${t.shell}`}
                  >
                    <div className={`relative flex h-full flex-col overflow-hidden rounded-[23px] p-7 ${t.inner}`}>
                      <div className="relative -mx-7 -mt-7">
                        <Photo src={s.image} alt={s.title} className="h-40 sm:h-44" imgClassName="transition duration-500 group-hover:scale-105" width="400" height="300" />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-900/70 via-ink-900/10 to-transparent" aria-hidden="true" />
                        <span className={`absolute bottom-3 left-7 flex h-11 w-11 items-center justify-center rounded-2xl ${t.icon}`}>
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="absolute right-6 top-3 font-heading text-4xl font-bold leading-none text-white/50" aria-hidden="true">{s.num}</span>
                      </div>
                      <h3 className={`wrap-safe relative mt-6 font-heading text-xl font-bold ${t.title}`}>{s.title}</h3>
                      <p className={`relative mt-2 flex-1 text-sm leading-relaxed ${t.text}`}>{s.short}</p>
                      <ul className={`relative mt-5 space-y-2 text-sm ${t.list}`}>
                        {s.features.map((f) => (
                          <li key={f} className="flex gap-2.5">
                            <Check className={`mt-0.5 h-4 w-4 shrink-0 ${t.check}`} strokeWidth={3} aria-hidden="true" />
                            {f}
                          </li>
                        ))}
                      </ul>
                      <span className={`relative mt-6 inline-flex items-center gap-2 text-sm font-semibold ${t.more}`}>
                        Learn More <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                </AnimatedSection>
              )
            })}
          </div>
        </div>
      </section>

      {/* WHY */}
      <section className="bg-ink-50 py-20 sm:py-28">
        <div className="container-p grid gap-10 lg:grid-cols-12 lg:gap-14">
          <AnimatedSection className="lg:col-span-5">
            <div className="relative h-full overflow-hidden rounded-4xl bg-ink-gradient p-8 shadow-card-hover sm:p-10">
              <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 animate-blob rounded-full bg-primary-600/35 blur-3xl" aria-hidden="true" />
              <div className="dotted-grid pointer-events-none absolute inset-0" aria-hidden="true" />
              <div className="relative">
                <h2 className="font-heading text-3xl font-bold leading-tight text-white sm:text-4xl">
                  <Gradient dark>Why Choose Playmonetix?</Gradient>
                </h2>
                <p className="mt-5 text-base leading-relaxed text-ink-300 sm:text-lg">
                  We combine technical expertise with creative vision to deliver exceptional results that drive real business growth.
                </p>
              </div>
            </div>
          </AnimatedSection>
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {HOME_WHY.map((w, i) => {
              const Icon = iconFor(w.icon)
              return (
                <AnimatedSection key={w.title} delay={i * 0.07} className={i === 2 ? 'sm:col-span-2' : ''}>
                  <div className="card card-hover h-full p-6">
                    <div className="flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary-50 text-primary-600">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-heading text-sm font-semibold text-ink-300">0{i + 1}</span>
                    </div>
                    <h3 className="h3 wrap-safe mt-5">{w.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-400 sm:text-base">{w.desc}</p>
                  </div>
                </AnimatedSection>
              )
            })}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="relative overflow-hidden bg-ink-gradient py-20 sm:py-28">
        <div className="pointer-events-none absolute -left-24 top-10 h-96 w-96 animate-blob rounded-full bg-primary-600/20 blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 animate-blob rounded-full bg-fuchsia-600/15 blur-3xl" style={{ animationDelay: '4s' }} aria-hidden="true" />
        <div className="dotted-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="container-p relative">
          <AnimatedSection className="max-w-3xl">
            <h2 className="font-heading text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
              <Gradient dark words={2}>Our Proven Process</Gradient>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-300 sm:text-lg">
              A systematic approach to digital marketing success that has generated millions in revenue for our clients.
            </p>
          </AnimatedSection>
          <div className="mt-10">
            <Tabs
              idPrefix="process"
              variant="steps"
              tabs={HOME_PROCESS.map((p) => ({ id: p.step, label: `${p.step} ${p.title}` }))}
              active={step}
              onChange={setStep}
            />
            <div id="process-panel" role="tabpanel" aria-labelledby={`process-${step}`} className="glass-card relative mt-6 grid gap-8 rounded-4xl p-6 sm:p-10 lg:grid-cols-12 lg:items-center">
              <div className="text-gradient-light font-heading text-7xl font-bold leading-none sm:text-8xl lg:col-span-3" aria-hidden="true">{activeStep.step}</div>
              <div className="lg:col-span-7">
                <h3 className="font-heading text-3xl font-bold text-white sm:text-4xl">{activeStep.title}</h3>
                <p className="mt-4 text-base leading-relaxed text-ink-200 sm:text-lg">{activeStep.description}</p>
              </div>
              <div className="hidden lg:col-span-2 lg:flex lg:justify-end">
                <span className="flex h-20 w-20 items-center justify-center rounded-3xl bg-brand-gradient text-white shadow-glow">
                  <ActiveIcon className="h-9 w-9" aria-hidden="true" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* REVENUE ENGINE */}
      <section className="bg-white py-20 sm:py-28">
        <div className="container-p">
          <AnimatedSection className="mx-auto max-w-3xl text-center">
            <h2 className="h2">
              <Gradient words={2}>Complete Revenue Engine</Gradient>
            </h2>
            <p className="lead mt-5">
              Our end‑to‑end system turns traffic into profit using paid media, SEO, CRO, affiliates and accurate analytics.
            </p>
          </AnimatedSection>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {HOME_ENGINE.map((e, i) => {
              const Icon = iconFor(e.icon)
              return (
                <AnimatedSection key={e.title} delay={i * 0.07}>
                  <div className="card card-hover flex h-full flex-col overflow-hidden">
                    <div className="relative">
                      <Photo src={e.image} alt={e.title} className="h-36" width="300" height="200" />
                      <span className="absolute -bottom-6 left-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-glow">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </span>
                    </div>
                    <div className="flex-1 p-6 pt-10">
                      <h3 className="h3 wrap-safe">{e.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-400 sm:text-base">{e.description}</p>
                    </div>
                  </div>
                </AnimatedSection>
              )
            })}
          </div>
        </div>
      </section>

      <Testimonials items={HOME_TESTIMONIALS} />

      <CTASection
        heading="Ready to Scale Your Revenue?"
        sub="Get a free growth audit and discover how to 3x your digital marketing ROI in 90 days."
        primary={{ to: '/contact', label: 'Get Free Audit' }}
        secondary={{ to: '/service', label: 'View Services' }}
        words={2}
        onPrimaryClick={() => track('cta_click', { location: 'home_bottom_cta' })}
      />
    </div>
  )
}

export default Home
