import { Link } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import AnimatedSection from '../components/AnimatedSection'
import Faq from '../components/Faq'
import Gradient from '../components/Gradient'
import PageHero from '../components/PageHero'
import Photo from '../components/Photo'
import { OFFER_BULLETS, OFFER_FAQ, OFFER_TIERS } from '../data/content'
import { track } from '../utils/tracking'

const Offer = () => (
  <div>
    <PageHero
      kicker="Partner Offer"
      title="Growth & Monetisation Blueprint"
      words={2}
      sub="A step-by-step plan to acquire users, increase conversions, and maximize revenue across paid, organic, CRO, and affiliates."
      crumbs={[{ label: 'Home', to: '/' }, { label: 'Offer' }]}
    />

    <section className="bg-white py-20 sm:py-28">
      <div className="container-p grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <AnimatedSection className="lg:col-span-6">
          <h2 className="h2">
            <Gradient words={2}>What you get</Gradient>
          </h2>
          <ul className="mt-8 space-y-4">
            {OFFER_BULLETS.map((g) => (
              <li key={g} className="flex items-start gap-3 text-base leading-relaxed text-ink-600 sm:text-lg">
                <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                  <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
                </span>
                {g}
              </li>
            ))}
          </ul>
          <Link to="/contact" onClick={() => track('cta_click', { location: 'offer_top_cta' })} className="btn btn-primary mt-8">
            Get Your Blueprint <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>
        </AnimatedSection>
        <AnimatedSection className="lg:col-span-6" delay={0.1}>
          <div className="relative">
            <div className="pointer-events-none absolute -inset-4 rounded-full bg-primary-600/10 blur-3xl" aria-hidden="true" />
            <Photo
              src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1200&h=700&fit=crop"
              alt="Growth Plan"
              className="relative aspect-[12/7] rounded-4xl shadow-card-hover"
              width="1200"
              height="700"
            />
          </div>
        </AnimatedSection>
      </div>
    </section>

    <section className="bg-ink-50 py-20 sm:py-28">
      <div className="container-p">
        <AnimatedSection className="mx-auto max-w-3xl text-center">
          <h2 className="h2">
            <Gradient>Plans</Gradient>
          </h2>
        </AnimatedSection>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {OFFER_TIERS.map((t, i) => (
            <AnimatedSection key={t.name} delay={i * 0.07}>
              <div className={`h-full rounded-[1.75rem] p-px transition duration-300 hover:-translate-y-1 hover:shadow-card-hover ${t.featured ? 'bg-brand-gradient shadow-glow' : 'bg-ink-100'}`}>
                <div className="relative flex h-full flex-col rounded-[27px] bg-white p-6 sm:p-8">
                  {t.featured && (
                    <span className="absolute right-5 top-5 rounded-full bg-brand-gradient px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">Most Popular</span>
                  )}
                  <h3 className="font-heading text-2xl font-bold text-ink-900">{t.name}</h3>
                  <p className="text-gradient mt-2 font-heading text-4xl font-bold">{t.price}</p>
                  <ul className="mt-6 flex-1 space-y-2.5 border-t border-ink-100 pt-5 text-sm font-medium text-ink-600 sm:text-base">
                    {t.items.map((it) => (
                      <li key={it} className="flex gap-2.5"><Check className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" strokeWidth={3} aria-hidden="true" />{it}</li>
                    ))}
                  </ul>
                  <Link to="/contact" onClick={() => track('cta_click', { location: `offer_tier_${t.name}` })} className={`btn btn-sm mt-7 ${t.featured ? 'btn-primary' : 'btn-outline'}`}>
                    Choose {t.name}
                  </Link>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    <section className="bg-white py-20 sm:py-28">
      <div className="container-p grid gap-10 lg:grid-cols-12 lg:gap-14">
        <AnimatedSection className="lg:col-span-4"><h2 className="h2"><Gradient>FAQ</Gradient></h2></AnimatedSection>
        <div className="lg:col-span-8"><Faq items={OFFER_FAQ} /></div>
      </div>
    </section>
  </div>
)

export default Offer
