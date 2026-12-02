import { useState } from 'react'
import { Plus } from 'lucide-react'

// Accessible accordion: one open at a time, animated with grid-rows.
const Faq = ({ items }) => {
  const [open, setOpen] = useState(0)
  return (
    <div className="space-y-3">
      {items.map((item, i) => {
        const isOpen = open === i
        return (
          <div
            key={item.q}
            className={`overflow-hidden rounded-2xl border transition duration-300 ${
              isOpen ? 'border-primary-200 bg-white shadow-card' : 'border-ink-100 bg-white hover:border-primary-200'
            }`}
          >
            <h3>
              <button
                type="button"
                id={`faq-btn-${i}`}
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${i}`}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-heading text-base font-semibold text-ink-900 sm:px-6 sm:py-5 sm:text-lg"
              >
                <span className="wrap-safe">{item.q}</span>
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition duration-300 ${
                    isOpen ? 'bg-brand-gradient text-white shadow-glow' : 'bg-primary-50 text-primary-600'
                  }`}
                >
                  <Plus className={`h-4 w-4 transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`} strokeWidth={2.5} aria-hidden="true" />
                </span>
              </button>
            </h3>
            <div
              id={`faq-panel-${i}`}
              role="region"
              aria-labelledby={`faq-btn-${i}`}
              className={`grid transition-[grid-template-rows] duration-300 ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
            >
              <div className="overflow-hidden">
                <p className="px-5 pb-5 text-base leading-relaxed text-ink-400 sm:px-6 sm:pb-6">{item.a}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default Faq
