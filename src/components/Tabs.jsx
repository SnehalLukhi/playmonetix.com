// Accessible tab list (arrow keys, Home/End). Parent renders the matching panel.
// variant: 'light' segmented pills, 'steps' connected timeline steps for dark sections.
const Tabs = ({ tabs, active, onChange, idPrefix = 'tab', variant = 'light', className = '' }) => {
  const onKeyDown = (e) => {
    const i = tabs.findIndex((t) => t.id === active)
    let next = i
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (i + 1) % tabs.length
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (i - 1 + tabs.length) % tabs.length
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = tabs.length - 1
    else return
    e.preventDefault()
    onChange(tabs[next].id)
    document.getElementById(`${idPrefix}-${tabs[next].id}`)?.focus()
  }

  const steps = variant === 'steps'
  const wrap = steps
    ? 'grid grid-cols-2 gap-3 md:grid-cols-4'
    : 'inline-flex max-w-full flex-wrap gap-1.5 rounded-2xl border border-ink-100 bg-ink-50 p-1.5'

  return (
    <div role="tablist" className={`${wrap} ${className}`} onKeyDown={onKeyDown}>
      {tabs.map((t, i) => {
        const on = t.id === active
        const cls = steps
          ? `relative flex min-h-[56px] items-center gap-3 rounded-2xl border px-4 py-3 text-left font-heading text-sm font-semibold transition duration-300 sm:text-base ${
              on
                ? 'border-primary-400/60 bg-primary-500/20 text-white shadow-glow'
                : 'border-white/10 bg-white/5 text-ink-300 hover:border-white/25 hover:text-white'
            } ${i < tabs.length - 1 ? 'md:after:absolute md:after:left-full md:after:top-1/2 md:after:h-px md:after:w-3 md:after:bg-white/20' : ''}`
          : `min-h-[44px] rounded-xl px-4 py-2 text-sm font-semibold transition duration-300 sm:text-base ${
              on ? 'bg-white text-primary-700 shadow-sm ring-1 ring-primary-100' : 'text-ink-500 hover:text-primary-700'
            }`
        return (
          <button
            key={t.id}
            id={`${idPrefix}-${t.id}`}
            role="tab"
            type="button"
            aria-selected={on}
            aria-controls={`${idPrefix}-panel`}
            tabIndex={on ? 0 : -1}
            onClick={() => onChange(t.id)}
            className={cls}
          >
            {steps && (
              <span
                aria-hidden="true"
                className={`h-2.5 w-2.5 shrink-0 rounded-full transition duration-300 ${on ? 'bg-brand-gradient shadow-glow ring-4 ring-primary-400/25' : 'bg-white/25'}`}
              />
            )}
            {t.label}
          </button>
        )
      })}
    </div>
  )
}

export default Tabs
