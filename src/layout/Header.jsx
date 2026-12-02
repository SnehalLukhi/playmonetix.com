import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ChevronDown, Mail, MapPin, Menu, X } from 'lucide-react'
import logo from '../assets/logo.svg'
import logoDark from '../assets/logo1.svg'
import { HEADER_SERVICES, NAV, SITE } from '../data/site'
import { SERVICE_ICONS } from '../data/icons'

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const [svcOpen, setSvcOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const closeTimer = useRef(null)
  const reduce = useReducedMotion()
  const { pathname } = useLocation()

  // Close menus on navigation
  useEffect(() => {
    setMenuOpen(false)
    setSvcOpen(false)
  }, [pathname])

  // Compact the bar once the page scrolls
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock page scroll behind the drawer, close on Escape
  useEffect(() => {
    if (!menuOpen) return undefined
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [menuOpen])

  const openSvc = () => {
    clearTimeout(closeTimer.current)
    setSvcOpen(true)
  }
  const closeSvc = () => {
    clearTimeout(closeTimer.current)
    closeTimer.current = setTimeout(() => setSvcOpen(false), 140)
  }

  const pill = (
    <>
      <motion.span
        layoutId="nav-pill"
        className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-[#7657F5]/10 to-[#D044C8]/10 ring-1 ring-[#7657F5]/15"
        transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 34 }}
      />
      <motion.span
        layoutId="nav-dot"
        className="absolute -bottom-1 left-1/2 h-1 w-5 -translate-x-1/2 rounded-full bg-gradient-to-r from-[#7657F5] to-[#D044C8]"
        transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 34 }}
      />
    </>
  )

  const itemCls = (active) =>
    `relative isolate inline-flex items-center gap-1 rounded-full px-4 py-2 text-[13.5px] font-medium tracking-tight transition-colors duration-200 ${
      active ? 'text-[#7657F5]' : 'text-ink-600 hover:text-[#7657F5]'
    }`

  const servicesActive = pathname.startsWith('/service')

  return (
    <header className="sticky top-0 z-50">
      {/* Utility bar */}
      <div className={`overflow-hidden bg-gradient-to-r from-ink-950 via-[#1b1340] to-ink-950 text-ink-200 transition-[max-height] duration-300 ${scrolled ? 'max-h-0' : 'max-h-12'}`}>
        <div className="container-p flex items-center justify-between gap-4 py-2 text-xs">
          <a href={`mailto:${SITE.email}`} className="flex min-w-0 items-center gap-2 hover:text-white">
            <Mail className="h-3.5 w-3.5 shrink-0 text-[#D044C8]" aria-hidden="true" />
            <span className="truncate">{SITE.email}</span>
          </a>
          <Link to="/offer" className="flex shrink-0 items-center gap-1.5 hover:text-white">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" aria-hidden="true" />
            Free strategy consultation available
          </Link>
        </div>
      </div>

      {/* Floating glass nav */}
      <div className={`px-3 transition-[padding] duration-300 sm:px-4 ${scrolled ? 'py-2' : 'py-3'}`}>
        <nav
          aria-label="Main"
          className={`mx-auto max-w-6xl rounded-full border transition-all duration-300 ${
            scrolled ? 'border-white/60 bg-white/80 shadow-[0_12px_40px_-12px_rgba(118,87,245,0.35)] backdrop-blur-xl' : 'border-white/70 bg-white/90 shadow-[0_8px_30px_-14px_rgba(118,87,245,0.3)] backdrop-blur-lg'
          }`}
        >
          <div className={`flex items-center justify-between gap-3 pl-4 pr-2 transition-all duration-300 sm:pl-6 sm:pr-2.5 ${scrolled ? 'h-14' : 'h-[60px]'}`}>
            <Link to="/" aria-label="Playmonetix home" className="shrink-0">
              <img src={logo} alt="Playmonetix" className="h-8 w-auto sm:h-9" width="320" height="44" />
            </Link>

            <div className="hidden items-center gap-0.5 lg:flex">
              {NAV.map((item) =>
                item.name === 'Services' ? (
                  <div
                    key={item.name}
                    className="relative"
                    onMouseEnter={openSvc}
                    onMouseLeave={closeSvc}
                    onBlur={(e) => {
                      if (!e.currentTarget.contains(e.relatedTarget)) setSvcOpen(false)
                    }}
                    onKeyDown={(e) => e.key === 'Escape' && setSvcOpen(false)}
                  >
                    <NavLink to="/service" end className={() => itemCls(servicesActive)} onFocus={openSvc} aria-haspopup="true" aria-expanded={svcOpen}>
                      {servicesActive && pill}
                      Services
                      <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-300 ${svcOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
                    </NavLink>
                    <AnimatePresence>
                      {svcOpen && (
                        <motion.div
                          initial={reduce ? false : { opacity: 0, y: 10, scale: 0.97 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={reduce ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.98 }}
                          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                          className="absolute left-1/2 top-full z-50 w-[min(640px,88vw)] -translate-x-1/2 pt-3"
                        >
                          <div className="relative grid gap-1 overflow-hidden rounded-3xl border border-white/70 bg-white/95 p-3 shadow-[0_30px_80px_-20px_rgba(118,87,245,0.45)] backdrop-blur-xl sm:grid-cols-2"><span className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#D044C8]/15 blur-2xl" aria-hidden="true" />
                            {HEADER_SERVICES.map((s) => {
                              const Icon = SERVICE_ICONS[s.slug]
                              return (
                                <Link
                                  key={s.slug}
                                  to={`/service/${s.slug}`}
                                  className="group relative flex items-start gap-3 rounded-2xl p-3 transition duration-200 hover:bg-gradient-to-br hover:from-[#7657F5]/[0.07] hover:to-[#D044C8]/[0.07]"
                                >
                                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#7657F5] to-[#D044C8] text-white shadow-[0_8px_20px_-6px_rgba(118,87,245,0.6)] transition duration-300 group-hover:scale-105 group-hover:-rotate-3">
                                    <Icon className="h-5 w-5" aria-hidden="true" />
                                  </span>
                                  <span className="min-w-0">
                                    <span className="flex items-center gap-1.5 text-sm font-semibold text-ink-900 group-hover:text-[#7657F5]">
                                      {s.title}
                                      <ArrowRight className="h-3.5 w-3.5 -translate-x-1 opacity-0 transition duration-300 group-hover:translate-x-0 group-hover:opacity-100" aria-hidden="true" />
                                    </span>
                                    <span className="mt-0.5 block text-xs leading-snug text-ink-400">{s.short}</span>
                                  </span>
                                </Link>
                              )
                            })}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <NavLink key={item.name} to={item.href} end className={({ isActive }) => itemCls(isActive)}>
                    {({ isActive }) => (
                      <>
                        {isActive && pill}
                        {item.name}
                      </>
                    )}
                  </NavLink>
                ),
              )}
            </div>

            <div className="flex items-center gap-2">
              <Link to="/quote" className="group relative hidden items-center gap-1.5 overflow-hidden whitespace-nowrap rounded-full bg-gradient-to-r from-[#7657F5] to-[#D044C8] px-5 py-2.5 text-[13.5px] font-semibold text-white shadow-[0_10px_28px_-8px_rgba(208,68,200,0.65)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_-8px_rgba(118,87,245,0.8)] active:translate-y-0 sm:inline-flex">
                <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" aria-hidden="true" />
                <span className="relative">Get Quote</span>
                <ArrowRight className="relative h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
              <button
                type="button"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[#7657F5]/10 to-[#D044C8]/10 text-[#7657F5] ring-1 ring-[#7657F5]/15 transition hover:from-[#7657F5]/20 hover:to-[#D044C8]/20 lg:hidden"
                aria-label="Open menu"
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                onClick={() => setMenuOpen(true)}
              >
                <Menu className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>
          </div>
        </nav>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <div className="fixed inset-0 z-[70] lg:hidden">
            <motion.div
              className="absolute inset-0 bg-ink-950/70 backdrop-blur-sm"
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
              aria-hidden="true"
            />
            <motion.div
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              className="absolute right-0 top-0 flex h-full w-[90%] max-w-sm flex-col overflow-y-auto bg-ink-gradient text-white shadow-2xl"
              initial={reduce ? false : { x: '100%' }}
              animate={{ x: 0 }}
              exit={reduce ? { opacity: 0 } : { x: '100%' }}
              transition={{ type: 'tween', duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#7657F5]/40 blur-3xl" aria-hidden="true" />
              <div className="relative flex h-16 shrink-0 items-center justify-between border-b border-white/10 px-5">
                <Link to="/" aria-label="Playmonetix home">
                  <img src={logoDark} alt="Playmonetix" className="h-8 w-auto" width="320" height="44" />
                </Link>
                <button
                  type="button"
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
                  aria-label="Close menu"
                  onClick={() => setMenuOpen(false)}
                  autoFocus
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="relative flex flex-1 flex-col justify-between gap-8 px-5 py-6">
                <ul className="space-y-1">
                  {NAV.map((item) => {
                    const active = item.name === 'Services' ? servicesActive : pathname === item.href
                    return (
                      <li key={item.name}>
                        <Link
                          to={item.href}
                          aria-current={pathname === item.href ? 'page' : undefined}
                          className={`flex items-center justify-between rounded-2xl px-4 py-3 font-heading text-lg font-semibold transition ${
                            active ? 'bg-gradient-to-r from-[#7657F5]/30 to-[#D044C8]/20 text-white ring-1 ring-white/10' : 'text-ink-200 hover:bg-white/5 hover:text-white'
                          }`}
                        >
                          {item.name}
                          {active ? <span className="h-2 w-2 rounded-full bg-gradient-to-r from-[#7657F5] to-[#D044C8]" aria-hidden="true" /> : <ArrowRight className="h-4 w-4 text-ink-400" aria-hidden="true" />}
                        </Link>
                        {item.name === 'Services' && (
                          <ul className="mb-2 ml-4 mt-1 space-y-1 border-l border-white/10 pl-3">
                            {HEADER_SERVICES.map((s) => {
                              const Icon = SERVICE_ICONS[s.slug]
                              return (
                                <li key={s.slug}>
                                  <Link to={`/service/${s.slug}`} className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm text-ink-300 hover:bg-white/5 hover:text-white">
                                    <Icon className="h-4 w-4 text-primary-300" aria-hidden="true" />
                                    {s.title}
                                  </Link>
                                </li>
                              )
                            })}
                          </ul>
                        )}
                      </li>
                    )
                  })}
                </ul>
                <div>
                  <Link to="/quote" className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#7657F5] to-[#D044C8] px-6 py-3.5 text-base font-semibold text-white shadow-[0_12px_32px_-8px_rgba(208,68,200,0.7)] transition active:scale-[0.98]">
                    Get Quote <ArrowRight className="h-5 w-5" aria-hidden="true" />
                  </Link>
                  <div className="mt-6 space-y-3 text-sm text-ink-300">
                    <p className="flex items-start gap-2.5">
                      <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary-300" aria-hidden="true" />
                      <span className="wrap-safe">{SITE.email}</span>
                    </p>
                    <p className="flex items-start gap-2.5">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary-300" aria-hidden="true" />
                      <span>{SITE.addressLines.join(', ')}</span>
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Header
