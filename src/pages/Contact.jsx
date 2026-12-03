import { useState } from 'react'
import { Clock, ExternalLink, Mail, Send } from 'lucide-react'
import AnimatedSection from '../components/AnimatedSection'
import Faq from '../components/Faq'
import Gradient from '../components/Gradient'
import PageHero from '../components/PageHero'
import { Field, TextInput, TextArea, SelectInput, DemoSuccess } from '../components/Field'
import { CONTACT_FAQS, CONTACT_SERVICES } from '../data/content'
import { SITE } from '../data/site'
import { isEmail, mailtoHref } from '../utils/validate'
import { track } from '../utils/tracking'

const EMPTY = { name: '', email: '', phone: '', company: '', service: '', message: '' }

// General map view only - deliberately not centered on (or marking) our business address.
const MAP_SRC = 'https://www.google.com/maps?ll=51.5074,-0.1278&z=15&output=embed'

const Contact = () => {
  const [v, setV] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [done, setDone] = useState(false)

  const set = (name, value) => {
    setV((s) => ({ ...s, [name]: value }))
    if (errors[name]) setErrors((e) => ({ ...e, [name]: undefined }))
  }

  const submit = (ev) => {
    ev.preventDefault()
    const e = {}
    if (!v.name.trim()) e.name = 'Name is required'
    if (!v.email.trim()) e.email = 'Email is required'
    else if (!isEmail(v.email)) e.email = 'Enter a valid email address'
    if (v.phone.trim() && v.phone.replace(/\D/g, '').length < 7) e.phone = 'Enter a valid phone number'
    if (!v.message.trim()) e.message = 'Message is required'
    else if (v.message.trim().length < 10) e.message = 'A few more words please (10 characters minimum)'
    setErrors(e)
    const first = Object.keys(e)[0]
    if (first) {
      document.getElementById(first)?.focus()
      return
    }
    track('contact_submit', { form: 'contact' })
    setDone(true)
  }

  const INFO = [
    {
      icon: Mail,
      t: 'Email',
      note: 'Send us an email anytime',
      body: <a className="wrap-safe font-semibold text-primary-700 underline decoration-primary-300 underline-offset-4 hover:text-primary-600" href={`mailto:${SITE.email}`}>{SITE.email}</a>,
    },
    {
      icon: Clock,
      t: 'Business Hours',
      note: "We're here to help",
      body: <span className="text-ink-600">{SITE.hoursFull.map((l) => <span key={l} className="block">{l}</span>)}</span>,
    },
  ]

  return (
    <div>
      <PageHero
        kicker="Let's talk"
        title="Contact Us"
        sub="Ready to start your next project? We'd love to hear from you. Send us a message and we'll respond as soon as possible."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
      />

      <section className="bg-ink-50 py-16 sm:py-24">
        <div className="container-p grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <AnimatedSection delay={0.1}>
              {done ? (
                <DemoSuccess
                  title="Thank you for your message!"
                  summary="Your message passed our checks. One click opens it in your own email app, ready to send."
                  mailto={mailtoHref(SITE.email, `Hello from ${v.name}`, [
                    `Name: ${v.name}`,
                    `Email: ${v.email}`,
                    v.phone && `Phone: ${v.phone}`,
                    v.company && `Company: ${v.company}`,
                    v.service && `Service Interested In: ${v.service}`,
                    '',
                    v.message,
                  ])}
                  onReset={() => { setV(EMPTY); setErrors({}); setDone(false) }}
                />
              ) : (
                <form onSubmit={submit} noValidate className="card relative space-y-5 overflow-hidden p-5 sm:p-8" aria-label="Contact form">
                  <div className="absolute inset-x-0 top-0 h-1.5 bg-brand-gradient" aria-hidden="true" />
                  <h2 className="h2 pt-2 !text-2xl sm:!text-3xl">
                    <Gradient words={2}>Send Us a Message</Gradient>
                  </h2>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Name" name="name" required error={errors.name}>
                      <TextInput name="name" autoComplete="name" value={v.name} error={errors.name} placeholder="Your full name" onChange={(e) => set('name', e.target.value)} />
                    </Field>
                    <Field label="Email" name="email" required error={errors.email}>
                      <TextInput name="email" type="email" autoComplete="email" value={v.email} error={errors.email} placeholder="info@playmonetix.com" onChange={(e) => set('email', e.target.value)} />
                    </Field>
                    <Field label="Phone" name="phone" error={errors.phone}>
                      <TextInput name="phone" type="tel" autoComplete="tel" value={v.phone} error={errors.phone} placeholder="Your phone number" onChange={(e) => set('phone', e.target.value)} />
                    </Field>
                    <Field label="Company" name="company">
                      <TextInput name="company" autoComplete="organization" value={v.company} placeholder="Your company name" onChange={(e) => set('company', e.target.value)} />
                    </Field>
                  </div>
                  <Field label="Service Interested In" name="service">
                    <SelectInput name="service" options={CONTACT_SERVICES} value={v.service} onChange={(e) => set('service', e.target.value)} placeholder="Select a service" />
                  </Field>
                  <Field label="Message" name="message" required error={errors.message}>
                    <TextArea name="message" value={v.message} error={errors.message} placeholder="Tell us about your project..." onChange={(e) => set('message', e.target.value)} />
                  </Field>
                  <button type="submit" className="btn btn-primary w-full sm:w-auto">
                    <Send className="h-5 w-5" aria-hidden="true" />
                    Send Message
                  </button>
                  <p className="text-sm text-ink-400">Demo form: validation runs in your browser and nothing is sent to a server.</p>
                </form>
              )}
            </AnimatedSection>
          </div>

          <div className="space-y-5 lg:col-span-5">
            {INFO.map((i, idx) => (
              <AnimatedSection key={i.t} delay={idx * 0.07}>
                <div className="card card-hover flex gap-4 p-5 sm:p-6">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-glow">
                    <i.icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h2 className="font-heading text-lg font-bold text-ink-900">{i.t}</h2>
                    <div className="mt-1 text-base leading-relaxed">{i.body}</div>
                    <p className="mt-1.5 text-sm text-ink-400">{i.note}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}

            <AnimatedSection delay={0.1}>
              <h2 className="font-heading text-xl font-bold text-ink-900">Find Us</h2>
              <div className="mt-3 overflow-hidden rounded-3xl border border-ink-100 bg-white shadow-card">
                <div className="relative h-64 w-full">
                  <iframe
                    title="Map"
                    src={MAP_SRC}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full border-0"
                  />
                  {/* General map view - no business address or marker shown. Opens Google Maps with no predefined location. */}
                  <a
                    href="https://www.google.com/maps"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[13px] font-semibold text-primary-600 shadow-card transition-colors hover:bg-ink-50"
                  >
                    Open in Maps
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.15}>
              <div className="card p-5 sm:p-6">
                <h3 className="font-heading text-lg font-bold text-ink-900">Quick Response</h3>
                <p className="mt-2 text-base leading-relaxed text-ink-500">
                  We typically respond to all inquiries within 24 hours. For urgent matters, please email us directly.
                </p>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <div className="card p-5 sm:p-6">
                <h3 className="font-heading text-lg font-bold text-ink-900">Free Consultation</h3>
                <p className="mt-2 text-base leading-relaxed text-ink-500">
                  Schedule a free 30-minute consultation to discuss your project requirements and get expert advice.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-28">
        <div className="container-p grid gap-10 lg:grid-cols-12 lg:gap-14">
          <AnimatedSection className="lg:col-span-4">
            <h2 className="h2">
              <Gradient words={2}>Frequently Asked Questions</Gradient>
            </h2>
          </AnimatedSection>
          <div className="lg:col-span-8">
            <Faq items={CONTACT_FAQS} />
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact
