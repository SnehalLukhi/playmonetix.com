import { useState } from 'react'
import { Check, Info, Send, Star } from 'lucide-react'
import AnimatedSection from './AnimatedSection'
import Gradient from './Gradient'
import CTASection from './CTASection'
import PageHero from './PageHero'
import { Field, TextInput, TextArea, SelectInput, ChipGroup, DemoSuccess } from './Field'
import { isEmail, isUrl, mailtoHref } from '../utils/validate'
import { track } from '../utils/tracking'
import { SITE } from '../data/site'
import { iconFor } from '../data/icons'

const SectionHead = ({ title, sub }) => (
  <AnimatedSection className="mx-auto max-w-3xl text-center">
    <h2 className="h2 wrap-safe">
      <Gradient words={2}>{title}</Gradient>
    </h2>
    {sub && <p className="lead mt-4">{sub}</p>}
  </AnimatedSection>
)

const CheckItem = ({ children }) => (
  <li className="flex gap-2.5 text-sm leading-relaxed text-ink-600 sm:text-base">
    <Check className="mt-1 h-4 w-4 shrink-0 text-emerald-500" strokeWidth={3} aria-hidden="true" />
    <span>{children}</span>
  </li>
)

const MiniLabel = ({ children }) => <h4 className="text-xs font-semibold uppercase tracking-wide text-primary-600">{children}</h4>

// Platform / partner showcase card.
const ShowcaseCard = ({ item, labels }) => {
  const Icon = iconFor(item.icon)
  return (
    <article className="card relative h-full overflow-hidden p-6 sm:p-8">
      <div className="absolute inset-x-0 top-0 h-1.5 bg-brand-gradient" aria-hidden="true" />
      <div className="flex items-start gap-4 pt-2">
        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-glow">
          <Icon className="h-7 w-7" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <h3 className="h3 wrap-safe">{item.name}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-ink-400 sm:text-base">{item.description}</p>
          {item.revenue && (
            <span className="mt-3 inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">{item.revenue}</span>
          )}
        </div>
      </div>
      <div className="mt-6">
        <MiniLabel>{labels.features}</MiniLabel>
        <ul className="mt-3 space-y-2.5">
          {item.features.map((f) => <CheckItem key={f}>{f}</CheckItem>)}
        </ul>
      </div>
      <div className="mt-6">
        <MiniLabel>{labels.benefits}</MiniLabel>
        <ul className="mt-3 flex flex-wrap gap-2">
          {item.benefits.map((b) => (
            <li key={b} className="rounded-full border border-primary-100 bg-primary-50 px-3 py-1 text-xs font-semibold text-primary-700 sm:text-sm">{b}</li>
          ))}
        </ul>
      </div>
      {item.stats && (
        <div className="mt-6">
          <MiniLabel>{labels.track}</MiniLabel>
          <ul className="mt-3 space-y-2">
            {item.stats.map((x) => (
              <li key={x} className="flex gap-2.5 text-sm leading-relaxed text-ink-600 sm:text-base">
                <Star className="mt-1 h-4 w-4 shrink-0 fill-amber-400 text-amber-400" aria-hidden="true" />
                <span>{x}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </article>
  )
}

// One config-driven quote scaffold shared by /quote and the three service quote pages.
const QuoteForm = ({ config }) => {
  const { kicker, title, words, sub, includesTitle, includes, ticker, stats, showcase, framework, formTitle, formSub, footnote, trackName, fields, chips, submitLabel, notes, why, cta } = config
  const initial = () => ({
    ...Object.fromEntries(fields.map((f) => [f.name, ''])),
    ...(chips ? { [chips.name]: [] } : {}),
  })
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})
  const [done, setDone] = useState(false)

  const set = (name, v) => {
    setValues((s) => ({ ...s, [name]: v }))
    if (errors[name]) setErrors((e) => ({ ...e, [name]: undefined }))
  }

  const validate = () => {
    const e = {}
    fields.forEach((f) => {
      const v = String(values[f.name] ?? '').trim()
      if (f.required && !v) e[f.name] = `${f.label} is required`
      else if (v && f.type === 'email' && !isEmail(v)) e[f.name] = 'Enter a valid email address'
      else if (v && f.type === 'url' && !isUrl(v)) e[f.name] = 'Enter a valid web address, like example.com'
    })
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const submit = (ev) => {
    ev.preventDefault()
    if (!validate()) {
      const firstBad = fields.find((f) => {
        const v = String(values[f.name] ?? '').trim()
        return (f.required && !v) || (v && f.type === 'email' && !isEmail(v)) || (v && f.type === 'url' && !isUrl(v))
      })
      if (firstBad) document.getElementById(firstBad.name)?.focus()
      return
    }
    // Only the form name is logged locally: no personal details.
    track('quote_submit', { form: trackName })
    setDone(true)
  }

  const lines = [
    ...fields.map((f) => (values[f.name] ? `${f.label}: ${values[f.name]}` : '')),
    chips && values[chips.name].length ? `${chips.label}: ${values[chips.name].join(', ')}` : '',
  ]

  const success = (
    <DemoSuccess
      title="Quote request ready"
      summary="Thanks. Your details passed our checks, so you can send them to us by email in one click."
      mailto={mailtoHref(SITE.email, `Quote request: ${kicker}`, lines)}
      onReset={() => {
        setValues(initial())
        setErrors({})
        setDone(false)
      }}
    />
  )

  const formEl = (
    <form onSubmit={submit} noValidate className="card relative space-y-5 overflow-hidden p-5 sm:p-8" aria-label={`${kicker} quote form`}>
      <div className="absolute inset-x-0 top-0 h-1.5 bg-brand-gradient" aria-hidden="true" />
      <div className="grid gap-5 pt-2 sm:grid-cols-2">
        {fields.map((f) => (
          <div key={f.name} className={f.full ? 'sm:col-span-2' : ''}>
            <Field label={f.label} name={f.name} error={errors[f.name]} required={f.required} hint={f.hint}>
              {f.type === 'select' ? (
                <SelectInput name={f.name} error={errors[f.name]} options={f.options} placeholder={f.placeholder} value={values[f.name]} onChange={(e) => set(f.name, e.target.value)} />
              ) : f.type === 'textarea' ? (
                <TextArea name={f.name} error={errors[f.name]} value={values[f.name]} placeholder={f.placeholder} onChange={(e) => set(f.name, e.target.value)} />
              ) : (
                <TextInput name={f.name} type={f.type === 'url' ? 'text' : f.type || 'text'} inputMode={f.type === 'url' ? 'url' : undefined} error={errors[f.name]} value={values[f.name]} placeholder={f.placeholder} onChange={(e) => set(f.name, e.target.value)} />
              )}
            </Field>
          </div>
        ))}
      </div>
      {chips && <ChipGroup label={chips.label} options={chips.options} value={values[chips.name]} onChange={(v) => set(chips.name, v)} />}
      <button type="submit" className="btn btn-primary w-full sm:w-auto">
        <Send className="h-5 w-5" aria-hidden="true" />
        {submitLabel || 'Request my quote'}
      </button>
      {footnote && <p className="text-sm font-medium text-ink-500">{footnote}</p>}
      <p className="text-sm text-ink-400">
        Demo form: validation runs in your browser and nothing is sent to a server.
      </p>
    </form>
  )

  const showcaseLabels = showcase?.labels || {}
  const oddLast = (i, n) => (n % 2 === 1 && i === n - 1 ? 'lg:col-span-2' : '')

  return (
    <div>
      <PageHero kicker={kicker} title={title} words={words} sub={sub} chips={ticker}>
        {stats && (
          <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {stats.map((st) => {
              const StatIcon = iconFor(st.icon)
              return (
                <li key={st.label} className="glass-dark rounded-2xl p-4 sm:p-5">
                  <StatIcon className="h-5 w-5 text-primary-300" aria-hidden="true" />
                  <p className="text-gradient-light mt-3 font-heading text-2xl font-bold sm:text-3xl">{st.value}</p>
                  <p className="mt-1 text-xs font-medium text-ink-200 sm:text-sm">{st.label}</p>
                </li>
              )
            })}
          </ul>
        )}
      </PageHero>

      {showcase && (
        <section className="bg-ink-50 py-20 sm:py-28">
          <div className="container-p">
            <SectionHead title={showcase.title} sub={showcase.sub} />
            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              {showcase.items.map((it, i) => (
                <AnimatedSection key={it.name} delay={(i % 2) * 0.07} className={oddLast(i, showcase.items.length)}>
                  <ShowcaseCard item={it} labels={showcaseLabels} />
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>
      )}

      {framework && (
        <section className="relative overflow-hidden bg-ink-gradient py-20 sm:py-28">
          <div className="pointer-events-none absolute -left-24 top-0 h-96 w-96 animate-blob rounded-full bg-primary-600/20 blur-3xl" aria-hidden="true" />
          <div className="dotted-grid pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="container-p relative">
            <AnimatedSection className="mx-auto max-w-3xl text-center">
              <h2 className="wrap-safe font-heading text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
                <Gradient dark words={2}>{framework.title}</Gradient>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-300 sm:text-lg">{framework.sub}</p>
            </AnimatedSection>
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {framework.items.map((it, i) => (
                <AnimatedSection key={it.title} delay={i * 0.07}>
                  <div className="glass-card h-full rounded-3xl p-6 transition duration-300 hover:-translate-y-1 hover:border-primary-400/40">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-gradient font-heading text-sm font-bold text-white shadow-glow">{String(i + 1).padStart(2, '0')}</span>
                    <h3 className="mt-5 font-heading text-xl font-bold text-white">{it.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-300 sm:text-base">{it.description}</p>
                    <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-5">
                      {it.features.map((f) => (
                        <li key={f} className="flex gap-2.5 text-sm leading-relaxed text-ink-200">
                          <Check className="mt-1 h-4 w-4 shrink-0 text-primary-300" strokeWidth={3} aria-hidden="true" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>
      )}

      {includes ? (
        <section id="quote-form" className="scroll-mt-24 bg-ink-50 py-14 sm:py-20">
          <div className="container-p grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <AnimatedSection>
                <h2 className="h2">
                  <Gradient>{includesTitle}</Gradient>
                </h2>
                <ul className="mt-7 space-y-4">
                  {includes.map((i) => (
                    <li key={i} className="flex items-start gap-3 text-base leading-relaxed text-ink-600 sm:text-lg">
                      <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                        <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
                      </span>
                      {i}
                    </li>
                  ))}
                </ul>
                {notes && (
                  <p className="mt-8 flex items-start gap-3 rounded-2xl border border-primary-100 bg-primary-50 p-4 text-sm leading-relaxed text-ink-600">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary-600" aria-hidden="true" />
                    <span>{notes}</span>
                  </p>
                )}
              </AnimatedSection>
            </div>
            <div className="lg:col-span-7">
              <AnimatedSection delay={0.1}>{done ? success : formEl}</AnimatedSection>
            </div>
          </div>
        </section>
      ) : (
        <section id="quote-form" className="scroll-mt-24 bg-white py-20 sm:py-28">
          <div className="container-p">
            <SectionHead title={formTitle} sub={formSub} />
            <div className="mx-auto mt-12 max-w-4xl">
              <AnimatedSection delay={0.1}>{done ? success : formEl}</AnimatedSection>
            </div>
          </div>
        </section>
      )}

      {why && (
        <section className="bg-ink-50 py-20 sm:py-28">
          <div className="container-p">
            <SectionHead title={why.title} sub={why.sub} />
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {why.items.map((it, i) => {
                const WhyIcon = iconFor(it.icon)
                return (
                  <AnimatedSection key={it.title} delay={i * 0.07}>
                    <div className="card card-hover h-full p-6">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-glow">
                        <WhyIcon className="h-6 w-6" aria-hidden="true" />
                      </span>
                      <h3 className="h3 wrap-safe mt-5">{it.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-400 sm:text-base">{it.description}</p>
                    </div>
                  </AnimatedSection>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {cta && <CTASection heading={cta.heading} sub={cta.sub} primary={cta.primary} secondary={cta.secondary} words={cta.words} />}
    </div>
  )
}

export default QuoteForm
