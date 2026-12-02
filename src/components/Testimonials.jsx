import { Quote, Star } from 'lucide-react'
import AnimatedSection from './AnimatedSection'
import Gradient from './Gradient'

// "Client Love" block: quote cards with star rating and an initial avatar.
const Testimonials = ({ items = [] }) => {
  if (!items.length) return null
  return (
    <section className="relative overflow-hidden bg-ink-50 py-20 sm:py-28">
      <div className="dotted-grid-light pointer-events-none absolute inset-x-0 top-0 h-64 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden="true" />
      <div className="container-p relative">
        <AnimatedSection className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">Client Love</span>
          <h2 className="h2 mt-5">
            <Gradient words={2}>What Clients Say</Gradient>
          </h2>
        </AnimatedSection>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {items.map((t, i) => (
            <AnimatedSection key={t.name} delay={i * 0.08}>
              <figure className="card card-hover relative flex h-full flex-col p-6 sm:p-8">
                <Quote className="h-9 w-9 text-primary-200" aria-hidden="true" />
                <div className="mt-4 flex gap-1" role="img" aria-label={`${t.rating || 5} out of 5 stars`}>
                  {[...Array(t.rating || 5)].map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-amber-400 text-amber-400" aria-hidden="true" />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 text-base leading-relaxed text-ink-600">&ldquo;{t.content}&rdquo;</blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-ink-100 pt-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-gradient font-heading text-base font-bold text-white shadow-glow" aria-hidden="true">
                    {(t.name || '?').charAt(0)}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-heading text-sm font-bold text-ink-900">{t.name}</span>
                    <span className="wrap-safe block text-sm text-ink-400">
                      {t.role}
                      {t.company ? `, ${t.company}` : ''}
                    </span>
                  </span>
                </figcaption>
              </figure>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
