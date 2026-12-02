import { Link } from 'react-router-dom'
import { ArrowRight, ChevronRight, Sparkles } from 'lucide-react'
import AnimatedSection from './AnimatedSection'
import Gradient from './Gradient'

// Dark ink hero for inner pages: blobs, dotted grid, breadcrumb, gradient headline accent.
const PageHero = ({ kicker, title, words = 1, sub, crumbs = [], chips, flow = false, visual, children }) => (
  <section className="relative overflow-hidden bg-ink-gradient">
    <div className="pointer-events-none absolute -right-20 -top-24 h-[420px] w-[420px] animate-blob rounded-full bg-primary-600/25 blur-3xl sm:h-[560px] sm:w-[560px]" aria-hidden="true" />
    <div className="pointer-events-none absolute -bottom-32 -left-24 h-[360px] w-[360px] animate-blob rounded-full bg-fuchsia-600/15 blur-3xl" style={{ animationDelay: '3s' }} aria-hidden="true" />
    <div className="dotted-grid pointer-events-none absolute inset-0" aria-hidden="true" />
    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-primary-400/50 to-transparent" aria-hidden="true" />

    <div className="container-p relative py-14 sm:py-20 lg:py-24">
      <div className={visual ? 'grid items-center gap-12 lg:grid-cols-12' : ''}>
        <div className={visual ? 'lg:col-span-7' : 'max-w-4xl'}>
          {crumbs.length > 0 && (
            <nav aria-label="Breadcrumb" className="mb-7 flex flex-wrap items-center gap-1 text-sm text-ink-300">
              {crumbs.map((c, i) => (
                <span key={c.label} className="flex items-center gap-1">
                  {c.to ? (
                    <Link to={c.to} className="rounded-md hover:text-white">{c.label}</Link>
                  ) : (
                    <span className="text-white">{c.label}</span>
                  )}
                  {i < crumbs.length - 1 && <ChevronRight className="h-3.5 w-3.5 text-ink-400" aria-hidden="true" />}
                </span>
              ))}
            </nav>
          )}
          <AnimatedSection>
            {kicker && (
              <span className="eyebrow-dark">
                <Sparkles className="h-3.5 w-3.5 text-primary-300" aria-hidden="true" />
                {kicker}
              </span>
            )}
            <h1 className="h1 mt-5 break-words text-white">
              <Gradient dark words={words}>{title}</Gradient>
            </h1>
          </AnimatedSection>
          {sub && (
            <AnimatedSection delay={0.1}>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-300 sm:text-xl">{sub}</p>
            </AnimatedSection>
          )}
          {chips && chips.length > 0 && (
            <AnimatedSection delay={0.15}>
              <ul className="mt-8 flex flex-wrap items-center gap-2.5">
                {chips.map((c, i) => (
                  <li key={`${c}-${i}`} className="flex items-center gap-2.5">
                    <span className="glass-dark rounded-full px-4 py-2 text-sm font-medium text-ink-100">{c}</span>
                    {flow && i < chips.length - 1 && <ArrowRight className="h-4 w-4 text-primary-300" aria-hidden="true" />}
                  </li>
                ))}
              </ul>
            </AnimatedSection>
          )}
          {children && (
            <AnimatedSection delay={0.2}>
              <div className="mt-9">{children}</div>
            </AnimatedSection>
          )}
        </div>
        {visual && (
          <AnimatedSection className="lg:col-span-5" direction="left" delay={0.2}>
            {visual}
          </AnimatedSection>
        )}
      </div>
    </div>
  </section>
)

export default PageHero
