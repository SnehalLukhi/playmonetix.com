import { Link, useParams } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import AnimatedSection from '../components/AnimatedSection'
import CTASection from '../components/CTASection'
import Gradient from '../components/Gradient'
import PageHero from '../components/PageHero'
import Photo from '../components/Photo'
import { DETAILS } from '../data/details'
import { getService } from '../data/site'
import { SERVICE_ICONS, iconFor } from '../data/icons'
import { track } from '../utils/tracking'

// Decorative hero card: icon, number, service name and a non-numeric growth sketch.
const ServiceVisual = ({ s, Icon }) => (
  <div className="relative mx-auto w-full max-w-sm">
    <div className="pointer-events-none absolute -inset-6 rounded-full bg-primary-600/25 blur-3xl" aria-hidden="true" />
    <div className="glass-card relative rounded-4xl p-7 shadow-glow">
      <div className="flex items-start justify-between">
        <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-glow">
          <Icon className="h-8 w-8" aria-hidden="true" />
        </span>
        <span className="font-heading text-6xl font-bold leading-none text-white/15" aria-hidden="true">{s.num}</span>
      </div>
      <p className="wrap-safe mt-8 font-heading text-2xl font-bold leading-snug text-white">{s.title}</p>
      <svg viewBox="0 0 300 80" className="mt-6 h-16 w-full" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="sv-line" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#8389fb" />
            <stop offset="1" stopColor="#f0abfc" />
          </linearGradient>
          <linearGradient id="sv-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8389fb" stopOpacity="0.35" />
            <stop offset="1" stopColor="#8389fb" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M0 64 C40 60 60 44 100 48 S160 30 200 28 S260 12 300 6 V80 H0Z" fill="url(#sv-fill)" />
        <path d="M0 64 C40 60 60 44 100 48 S160 30 200 28 S260 12 300 6" fill="none" stroke="url(#sv-line)" strokeWidth="3" strokeLinecap="round" />
        <circle cx="300" cy="6" r="5" fill="#f0abfc" />
      </svg>
    </div>
  </div>
)

const Bullets = ({ items, tone = 'light' }) => (
  <ul className={`space-y-2.5 text-sm leading-relaxed ${tone === 'dark' ? 'text-ink-100' : 'text-ink-600'}`}>
    {items.map((b) => (
      <li key={b} className="flex gap-2.5">
        <Check className={`mt-0.5 h-4 w-4 shrink-0 ${tone === 'dark' ? 'text-primary-300' : 'text-primary-500'}`} strokeWidth={3} aria-hidden="true" />
        <span>{b}</span>
      </li>
    ))}
  </ul>
)

const Head = ({ title, sub }) =>
  title ? (
    <AnimatedSection className="mx-auto max-w-3xl text-center">
      <h2 className="h2 wrap-safe">
        <Gradient words={2}>{title}</Gradient>
      </h2>
      {sub && <p className="lead mt-4">{sub}</p>}
    </AnimatedSection>
  ) : null

const oddLast = (i, n) => (n % 2 === 1 && i === n - 1 ? 'md:col-span-2' : '')

// One renderer per section kind; each keeps the original heading, sub-heading and card copy.
const Section = ({ sec, index }) => {
  const bg = index % 2 === 0 ? 'bg-white' : 'bg-ink-50'
  const pad = 'py-20 sm:py-28'

  if (sec.kind === 'overview') {
    return (
      <section className={`${bg} ${pad}`}>
        <div className="container-p grid gap-5 md:grid-cols-3">
          {sec.items.map((o, i) => {
            const Icon = iconFor(o.icon)
            return (
              <AnimatedSection key={o.title} delay={i * 0.07}>
                <div className="card card-hover h-full p-6 sm:p-8">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-glow">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="h3 mt-5">{o.title}</h3>
                  <p className="mt-2 text-base leading-relaxed text-ink-400">{o.desc}</p>
                </div>
              </AnimatedSection>
            )
          })}
        </div>
      </section>
    )
  }

  if (sec.kind === 'cards') {
    return (
      <section className={`${bg} ${pad}`}>
        <div className="container-p">
          <Head title={sec.title} sub={sec.sub} />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {sec.items.map((c, i) => {
              const Icon = iconFor(c.icon)
              return (
                <AnimatedSection key={c.title} delay={(i % 3) * 0.06}>
                  <div className="group h-full rounded-3xl bg-gradient-to-br from-ink-100 to-ink-100 p-px transition duration-300 hover:-translate-y-1 hover:from-primary-400 hover:via-violet-400 hover:to-fuchsia-400 hover:shadow-card-hover">
                    <div className="flex h-full flex-col rounded-[23px] bg-white p-6">
                      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-glow">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <h3 className="h3 wrap-safe mt-5">{c.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-400 sm:text-base">{c.desc}</p>
                      {c.bullets && (
                        <div className="mt-5 border-t border-ink-100 pt-5">
                          <Bullets items={c.bullets} />
                        </div>
                      )}
                    </div>
                  </div>
                </AnimatedSection>
              )
            })}
          </div>
        </div>
      </section>
    )
  }

  if (sec.kind === 'photo') {
    return (
      <section className={`${bg} ${pad}`}>
        <div className="container-p">
          <Head title={sec.title} sub={sec.sub} />
          <div className={`mt-12 grid gap-5 sm:grid-cols-2 ${sec.wide ? '' : 'lg:grid-cols-4'}`}>
            {sec.items.map((p, i) => (
              <AnimatedSection key={p.title} delay={(i % 2) * 0.07} className={sec.wide ? oddLast(i, sec.items.length).replace('md:', 'sm:') : ''}>
                <article className="card card-hover flex h-full flex-col overflow-hidden">
                  <Photo src={p.img} fallback={sec.wide ? 'https://images.unsplash.com/photo-1495020689067-958852a7765e?q=80&w=1200&auto=format&fit=crop' : undefined} alt={p.title} className={sec.wide ? 'h-48 sm:h-56' : 'h-40'} />
                  <div className="flex-1 p-6">
                    <h3 className="h3 wrap-safe">{p.title}</h3>
                    <div className="mt-4 border-t border-ink-100 pt-4">
                      <Bullets items={p.bullets} />
                    </div>
                  </div>
                </article>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    )
  }

  if (sec.kind === 'engine') {
    return (
      <section className="relative overflow-hidden bg-ink-gradient py-20 sm:py-28">
        <div className="pointer-events-none absolute -right-24 top-0 h-96 w-96 animate-blob rounded-full bg-primary-600/20 blur-3xl" aria-hidden="true" />
        <div className="dotted-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="container-p relative grid gap-5 md:grid-cols-3">
          {sec.items.map((s, i) => (
            <AnimatedSection key={s.title} delay={i * 0.08}>
              <article className="glass-card h-full overflow-hidden rounded-3xl">
                <Photo src={s.img} alt={s.title} className="h-44" />
                <div className="p-6 sm:p-8">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-gradient font-heading text-lg font-bold text-white shadow-glow">{i + 1}</span>
                  <h3 className="mt-4 font-heading text-2xl font-bold text-white">{s.title}</h3>
                  <p className="mt-3 text-base leading-relaxed text-ink-300">{s.text}</p>
                </div>
              </article>
            </AnimatedSection>
          ))}
        </div>
      </section>
    )
  }

  if (sec.kind === 'tiles') {
    return (
      <section className={`${bg} ${pad}`}>
        <div className="container-p">
          <Head title={sec.title} sub={sec.sub} />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {sec.items.map((x, i) => (
              <AnimatedSection key={x.t} delay={i * 0.07}>
                <div className="card card-hover h-full p-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-gradient font-heading text-sm font-bold text-white shadow-glow">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="h3 mt-5">{x.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-400 sm:text-base">{x.d}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    )
  }

  if (sec.kind === 'bullets') {
    return (
      <section className={`${bg} ${pad}`}>
        <div className="container-p">
          <Head title={sec.title} sub={sec.sub} />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {sec.items.map((c, i) => (
              <AnimatedSection key={c.title} delay={(i % 3) * 0.06}>
                <div className="card card-hover relative h-full overflow-hidden p-6">
                  <div className="absolute inset-x-0 top-0 h-1 bg-brand-gradient" aria-hidden="true" />
                  <h3 className="h3 wrap-safe mt-1">{c.title}</h3>
                  <div className="mt-4 border-t border-ink-100 pt-4">
                    <Bullets items={c.bullets} />
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    )
  }

  if (sec.kind === 'included') {
    return (
      <section className={`${bg} ${pad}`}>
        <div className="container-p grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
          <AnimatedSection className="lg:col-span-7">
            <h2 className="h2">
              <Gradient words={2}>{sec.title}</Gradient>
            </h2>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {sec.items.map((f) => (
                <li key={f} className="flex items-start gap-3 text-base leading-relaxed text-ink-600">
                  <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                    <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
                  </span>
                  {f}
                </li>
              ))}
            </ul>
          </AnimatedSection>
          <AnimatedSection className="lg:col-span-5" delay={0.1}>
            <div className="card relative overflow-hidden">
              <Photo src={sec.image} alt="" className="h-48" />
              <div className="p-6 sm:p-8">
                <div className="absolute inset-x-0 top-0 h-1.5 bg-brand-gradient" aria-hidden="true" />
                <p className="font-heading text-2xl font-bold text-ink-900">{sec.price}</p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    )
  }

  return null
}

const ServiceDetail = () => {
  const { slug } = useParams()
  const s = getService(slug)
  const d = DETAILS[slug]

  if (!s || !d) {
    return (
      <PageHero title="Service not found" crumbs={[{ label: 'Home', to: '/' }, { label: 'Services', to: '/service' }]} words={2}>
        <Link to="/service" className="btn btn-primary">Back to Services</Link>
      </PageHero>
    )
  }

  const Icon = SERVICE_ICONS[s.slug]
  const visual = d.heroImage ? (
    <div className="relative mx-auto w-full max-w-lg">
      <div className="pointer-events-none absolute -inset-6 rounded-full bg-primary-600/25 blur-3xl" aria-hidden="true" />
      <Photo src={d.heroImage.src} fallback={d.heroImage.fallback} alt={d.heroImage.alt} className="relative aspect-[4/3] rounded-4xl border border-white/15 shadow-glow" />
    </div>
  ) : (
    <ServiceVisual s={s} Icon={Icon} />
  )

  return (
    <div>
      <PageHero
        kicker={d.kicker}
        title={d.title}
        words={d.title.split(' ').length > 3 ? 3 : 2}
        sub={d.sub}
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Services', to: '/service' }, { label: s.title }]}
        visual={visual}
      />

      {d.intro && (
        <section className="bg-white py-20 sm:py-28">
          <div className="container-p grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <AnimatedSection className="lg:col-span-6">
              <Photo src={d.intro.image.src} alt={d.intro.image.alt} className="aspect-[3/2] rounded-4xl shadow-card-hover" />
            </AnimatedSection>
            <AnimatedSection className="lg:col-span-6" delay={0.1}>
              <div className="space-y-5">
                {d.intro.paragraphs.map((p, i) => (
                  <p key={p} className={i === 0 ? 'font-heading text-xl font-semibold leading-snug text-ink-900 sm:text-2xl' : 'text-base leading-relaxed text-ink-500 sm:text-lg'}>
                    {p}
                  </p>
                ))}
              </div>
              <Link to={d.intro.button.to} onClick={() => track('cta_click', { location: `service_intro_${s.slug}` })} className="btn btn-primary mt-8">
                {d.intro.button.label} <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
            </AnimatedSection>
          </div>
        </section>
      )}

      {d.sections.map((sec, i) => (
        <Section key={`${sec.kind}-${i}`} sec={sec} index={i + (d.intro ? 1 : 0)} />
      ))}

      {d.cta && (
        <CTASection
          heading={d.cta.heading}
          sub={d.cta.sub}
          primary={d.cta.primary}
          secondary={d.cta.secondary ?? null}
          words={d.cta.secondary ? 2 : 3}
          onPrimaryClick={() => track('cta_click', { location: `service_bottom_${s.slug}` })}
        />
      )}
    </div>
  )
}

export default ServiceDetail
