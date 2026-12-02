import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Check, Clock, Briefcase, MapPin, Plus } from 'lucide-react'
import AnimatedSection from '../components/AnimatedSection'
import CTASection from '../components/CTASection'
import Gradient from '../components/Gradient'
import PageHero from '../components/PageHero'
import { CAREER_BENEFITS, CAREER_JOBS, CAREER_STEPS } from '../data/content'
import { iconFor } from '../data/icons'
import { track } from '../utils/tracking'

const META_ICONS = [MapPin, Briefcase, Clock]

const Career = () => {
  const [open, setOpen] = useState(0)
  return (
    <div>
      <PageHero
        kicker="We're hiring"
        title="Join Our Growth & Monetisation Team"
        words={3}
        sub="Help brands acquire users, increase conversions, and scale revenue through paid media, SEO, CRO, and partnerships."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Career' }]}
      />

      <section className="bg-white py-20 sm:py-28">
        <div className="container-p">
          <AnimatedSection className="mx-auto max-w-3xl text-center">
            <h2 className="h2">
              <Gradient>Why Work at Playmonetix?</Gradient>
            </h2>
            <p className="lead mt-4">Own outcomes, not tickets. We reward experiments that move the needle on revenue and customer lifetime value.</p>
          </AnimatedSection>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CAREER_BENEFITS.map((b, i) => {
              const Icon = iconFor(b.icon)
              return (
                <AnimatedSection key={b.title} delay={i * 0.07}>
                  <div className="card card-hover h-full p-6">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-glow">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <h3 className="h3 mt-5">{b.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-400 sm:text-base">{b.description}</p>
                  </div>
                </AnimatedSection>
              )
            })}
          </div>
        </div>
      </section>

      <section className="bg-ink-50 py-20 sm:py-28">
        <div className="container-p">
          <AnimatedSection className="mx-auto max-w-3xl text-center">
            <h2 className="h2">
              <Gradient words={2}>Open Roles</Gradient>
            </h2>
            <p className="lead mt-4">We hire builders who think in experiments, unit economics, and growth loops.</p>
          </AnimatedSection>

          <div className="mt-10 space-y-4">
            {CAREER_JOBS.map((r, i) => {
              const isOpen = open === i
              const RoleIcon = iconFor(r.icon)
              return (
                <AnimatedSection key={r.title}>
                  <article className={`overflow-hidden rounded-3xl border bg-white transition duration-300 ${isOpen ? 'border-primary-200 shadow-card-hover' : 'border-ink-100 shadow-card hover:border-primary-200'}`}>
                    <h3>
                      <button
                        type="button"
                        id={`role-btn-${i}`}
                        aria-expanded={isOpen}
                        aria-controls={`role-${i}`}
                        onClick={() => setOpen(isOpen ? -1 : i)}
                        className="flex w-full items-center justify-between gap-4 p-5 text-left sm:p-6"
                      >
                        <span className="flex min-w-0 items-center gap-4">
                          <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-glow sm:flex">
                            <RoleIcon className="h-6 w-6" aria-hidden="true" />
                          </span>
                          <span className="min-w-0">
                            <span className="wrap-safe block font-heading text-lg font-bold text-ink-900 sm:text-xl">{r.title}</span>
                            <span className="mt-1 inline-block rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary-600">{r.department}</span>
                          </span>
                        </span>
                        <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition duration-300 ${isOpen ? 'bg-brand-gradient text-white shadow-glow' : 'bg-primary-50 text-primary-600'}`}>
                          <Plus className={`h-5 w-5 transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`} strokeWidth={2.5} aria-hidden="true" />
                        </span>
                      </button>
                    </h3>
                    <div id={`role-${i}`} role="region" aria-labelledby={`role-btn-${i}`} className={`grid transition-[grid-template-rows] duration-300 ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                      <div className="overflow-hidden">
                        <div className="grid gap-8 border-t border-ink-100 p-5 sm:p-6 lg:grid-cols-12">
                          <div className="lg:col-span-7">
                            <p className="text-base leading-relaxed text-ink-500 sm:text-lg">{r.description}</p>
                            <ul className="mt-5 flex flex-wrap gap-2">
                              {[r.location, r.type, r.experience].map((t, k) => {
                                const MetaIcon = META_ICONS[k]
                                return (
                                  <li key={t} className="flex items-center gap-1.5 rounded-full border border-ink-200 bg-ink-50 px-3 py-1.5 text-sm font-medium text-ink-600">
                                    <MetaIcon className="h-3.5 w-3.5 text-primary-500" aria-hidden="true" />
                                    {t}
                                  </li>
                                )
                              })}
                            </ul>
                          </div>
                          <div className="lg:col-span-5">
                            <p className="text-xs font-semibold uppercase tracking-wide text-primary-600">Requirements:</p>
                            <ul className="mt-3 space-y-2.5">
                              {r.requirements.map((n) => (
                                <li key={n} className="flex gap-2.5 text-sm leading-relaxed text-ink-600 sm:text-base"><Check className="mt-1 h-4 w-4 shrink-0 text-emerald-500" strokeWidth={3} aria-hidden="true" />{n}</li>
                              ))}
                            </ul>
                            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                              <Link to="/career/apply" state={{ role: r.title }} onClick={() => track('apply_full_click', { role: r.title })} className="btn btn-primary btn-sm">
                                Quick Apply
                              </Link>
                              <Link to="/career/apply" state={{ role: r.title }} onClick={() => track('apply_full_click', { role: r.title })} className="btn btn-outline btn-sm">
                                Full Application
                              </Link>
                            </div>
                          </div>
                        </div>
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
              <Gradient dark words={2}>Our Hiring Process</Gradient>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-300 sm:text-lg">Simple, transparent, and fast. Here&apos;s how we collaborate from the first chat to joining.</p>
          </AnimatedSection>
          <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CAREER_STEPS.map((s, i) => (
              <li key={s.title}>
                <AnimatedSection delay={i * 0.07}>
                  <div className="glass-card relative h-full rounded-3xl p-6 transition duration-300 hover:-translate-y-1 hover:border-primary-400/40">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-gradient font-heading text-lg font-bold text-white shadow-glow">{s.step}</span>
                    <h3 className="mt-5 font-heading text-xl font-bold text-white">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-300 sm:text-base">{s.description}</p>
                  </div>
                </AnimatedSection>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CTASection
        heading="Don't see your role?"
        sub="Send your resume and portfolio. We'll reach out when there's a fit."
        words={2}
        onPrimaryClick={() => track('cta_click', { location: 'career_bottom_cta' })}
      />
    </div>
  )
}

export default Career
