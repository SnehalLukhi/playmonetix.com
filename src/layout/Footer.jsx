import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUp, Clock, Heart, Mail, MapPin } from 'lucide-react'
import logo from '../assets/logo1.svg'
import { FOOTER_SERVICES, NAV, SITE } from '../data/site'
import { isEmail } from '../utils/validate'
import { track } from '../utils/tracking'

const iconTile = 'flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5'
const linkCls = 'inline-block rounded-md text-sm text-ink-300 transition hover:translate-x-0.5 hover:text-white'

const Footer = () => {
  const year = new Date().getFullYear()
  const quickLinks = [...NAV, { name: 'Privacy Policy', href: '/privacy-policy' }]
  const [email, setEmail] = useState('')
  const [note, setNote] = useState('')

  const toTop = () => {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
  }

  // Front-end only: nothing is stored or sent anywhere.
  const subscribe = (e) => {
    e.preventDefault()
    if (!isEmail(email)) {
      setNote('Enter a valid email address.')
      return
    }
    track('newsletter_signup', { location: 'footer' })
    setEmail('')
    setNote('Demo only: this form is not connected to a server, so nothing was sent.')
  }

  return (
    <footer className="relative overflow-hidden bg-ink-gradient text-white">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-primary-400/60 to-transparent" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-primary-600/20 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-fuchsia-600/15 blur-3xl" aria-hidden="true" />
      <div className="dotted-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />

      {/* Newsletter band */}
      <div className="relative border-b border-white/10">
        <div className="container-p flex flex-col justify-between gap-6 py-8 lg:flex-row lg:items-center">
          <div>
            <h3 className="font-heading text-xl font-bold text-white sm:text-2xl">Get growth tips in your inbox</h3>
            <p className="mt-1 text-sm text-ink-300 sm:text-base">Monthly insights on performance marketing &amp; monetisation. No spam.</p>
          </div>
          <div className="w-full lg:max-w-md">
            <form onSubmit={subscribe} noValidate className="flex flex-col gap-3 sm:flex-row">
              <label htmlFor="footer-email" className="sr-only">Email address</label>
              <input
                id="footer-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  if (note) setNote('')
                }}
                placeholder="you@company.com"
                aria-describedby={note ? 'footer-email-note' : undefined}
                className="field min-w-0 flex-1 !border-white/15 !bg-white/10 !text-white placeholder:!text-ink-300 focus:!ring-primary-400/30"
              />
              <button type="submit" className="btn btn-primary">
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
                Subscribe
              </button>
            </form>
            {note && <p id="footer-email-note" role="status" className="mt-2 text-sm text-ink-300">{note}</p>}
          </div>
        </div>
      </div>

      <div className="container-p relative grid gap-12 py-14 sm:py-16 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Link to="/" aria-label="Playmonetix home" className="inline-block">
            <img src={logo} alt="Playmonetix" className="h-10 w-auto" width="360" height="50" />
          </Link>
          <p className="mt-6 max-w-md text-base leading-relaxed text-ink-300">
            Digital marketing and monetisation studio helping brands acquire customers, increase conversions, and grow revenue
            with data-driven campaigns.
          </p>
        </div>

        <nav aria-label="Our Services" className="lg:col-span-3">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-ink-400">Our Services</h2>
          <ul className="mt-5 space-y-3">
            {FOOTER_SERVICES.map((s) => (
              <li key={s}>
                <Link to="/service" className={linkCls}>{s}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Quick Links" className="lg:col-span-2">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-ink-400">Quick Links</h2>
          <ul className="mt-5 space-y-3">
            {quickLinks.map((l) => (
              <li key={l.name}>
                <Link to={l.href} className={linkCls}>{l.name}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-ink-400">Contact Info</h2>
          <ul className="mt-5 space-y-4 text-sm text-ink-300">
            <li className="flex items-start gap-3">
              <span className={iconTile}><Mail className="h-4 w-4 text-primary-300" aria-hidden="true" /></span>
              <a href={`mailto:${SITE.email}`} className="wrap-safe pt-2 hover:text-white">{SITE.email}</a>
            </li>
            <li className="flex items-start gap-3">
              <span className={iconTile}><MapPin className="h-4 w-4 text-primary-300" aria-hidden="true" /></span>
              <address className="pt-1 not-italic leading-relaxed">
                {SITE.addressLines.map((l) => (
                  <span key={l} className="block">{l}</span>
                ))}
              </address>
            </li>
            <li className="flex items-start gap-3">
              <span className={iconTile}><Clock className="h-4 w-4 text-primary-300" aria-hidden="true" /></span>
              <span className="pt-1 leading-relaxed">
                {SITE.hours.map((l) => (
                  <span key={l} className="block">{l}</span>
                ))}
              </span>
            </li>
          </ul>
        </div>
      </div>

      {/* Wordmark */}
      <div className="relative select-none px-4 sm:px-8" aria-hidden="true">
        <svg viewBox="0 0 1000 150" className="mx-auto block h-auto w-full max-w-7xl" role="presentation" focusable="false">
          <defs>
            <linearGradient id="footer-word" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#8389fb" stopOpacity="0.35" />
              <stop offset="1" stopColor="#8389fb" stopOpacity="0" />
            </linearGradient>
          </defs>
          <text x="30" y="132" textLength="940" lengthAdjust="spacingAndGlyphs" fontFamily="Sora, Inter, sans-serif" fontWeight="800" fontSize="135" fill="url(#footer-word)">PLAYMONETIX</text>
        </svg>
      </div>

      <div className="relative border-t border-white/10">
        <div className="container-p flex flex-col items-start justify-between gap-4 py-5 text-sm text-ink-400 sm:flex-row sm:items-center">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-6">
            <p>© {year} Playmonetix. All rights reserved.</p>
            <p className="flex items-center gap-1.5">
              Built with <Heart className="h-4 w-4 fill-fuchsia-400 text-fuchsia-400" aria-label="love" /> by Playmonetix Team
            </p>
          </div>
          <button type="button" onClick={toTop} className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-ink-100 hover:bg-white/10 hover:text-white">
            Back to top <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  )
}

export default Footer
