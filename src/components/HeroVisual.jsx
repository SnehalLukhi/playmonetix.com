import { motion, useReducedMotion } from 'framer-motion'
import { Coins, MousePointerClick, TrendingUp } from 'lucide-react'

// Illustrative demo data only. Not a client result.
const DEMO_BARS = [
  { d: 'Mon', spend: 38, rev: 44 },
  { d: 'Tue', spend: 46, rev: 58 },
  { d: 'Wed', spend: 42, rev: 49 },
  { d: 'Thu', spend: 55, rev: 74 },
  { d: 'Fri', spend: 60, rev: 70 },
  { d: 'Sat', spend: 48, rev: 66 },
  { d: 'Sun', spend: 40, rev: 61 },
]

// Smooth revenue line through the bar tops (viewBox is 0..100 on both axes).
const linePath = () => {
  const pts = DEMO_BARS.map((b, i) => [((i + 0.5) * 100) / DEMO_BARS.length, 100 - b.rev])
  return pts
    .map(([x, y], i) => {
      if (i === 0) return `M${x.toFixed(2)} ${y}`
      const [px, py] = pts[i - 1]
      const mx = ((px + x) / 2).toFixed(2)
      return `C${mx} ${py} ${mx} ${y} ${x.toFixed(2)} ${y}`
    })
    .join(' ')
}

// Click-to-revenue composition: floating icon chips joined by a dashed flow line around a demo dashboard.
const HeroVisual = () => {
  const reduce = useReducedMotion()
  return (
    <div className="relative mx-auto w-full max-w-[540px]">
      {/* Flow line from click to coin to growth */}
      <svg className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path
          d="M5 6 C 40 -6, 99 10, 96 52 S 40 108, 6 94"
          fill="none"
          stroke="#8389fb"
          strokeOpacity="0.55"
          strokeWidth="2"
          strokeDasharray="6 6"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          className="animate-flow"
        />
      </svg>

      {/* Chips (icons only) */}
      <div className="absolute left-0 top-0 z-20 animate-float-slow" aria-hidden="true">
        <span className="absolute inset-0 animate-pulse-ring rounded-2xl bg-primary-500/40" />
        <span className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-glow sm:h-14 sm:w-14">
          <MousePointerClick className="h-6 w-6" />
        </span>
      </div>
      <div className="absolute right-0 top-[46%] z-20 animate-float" style={{ animationDelay: '1s' }} aria-hidden="true">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-300 to-amber-500 text-ink-900 shadow-lg sm:h-14 sm:w-14">
          <Coins className="h-6 w-6" />
        </span>
      </div>
      <div className="absolute bottom-0 left-2 z-20 animate-float-slow" style={{ animationDelay: '2s' }} aria-hidden="true">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500 text-white shadow-glow-emerald sm:h-14 sm:w-14">
          <TrendingUp className="h-6 w-6" />
        </span>
      </div>

      {/* Dashboard */}
      <div className="glass-card relative z-10 mx-5 my-9 rounded-3xl p-5 shadow-glow sm:mx-9 sm:my-11 sm:p-6">
        <span className="absolute -top-3.5 right-5 rounded-full bg-amber-300 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-ink-900 shadow-lg">
          Illustrative demo data
        </span>
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3 pt-1">
          <p className="font-heading text-base font-bold text-white sm:text-lg">Weekly scoreboard</p>
          <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-wide text-ink-300">
            <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-white/35" />Spend</span>
            <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-gradient-to-br from-primary-400 to-fuchsia-400" />Revenue</span>
          </div>
        </div>

        <div
          className="relative mt-5 h-40 border-b border-white/15 sm:h-48"
          role="img"
          aria-label="Illustrative bar chart: revenue bars sit above spend bars across a sample week. Demo data, not client results."
        >
          <div className="absolute inset-0 flex flex-col justify-between" aria-hidden="true">
            {[0, 1, 2, 3].map((n) => <span key={n} className="h-px w-full bg-white/[0.06]" />)}
          </div>
          <div className="absolute inset-0 flex items-end gap-1.5 sm:gap-3">
            {DEMO_BARS.map((b, i) => (
              <div key={b.d} className="flex h-full flex-1 items-end gap-[3px]">
                {[['spend', 'bg-white/30'], ['rev', 'bg-gradient-to-t from-primary-500 to-fuchsia-400']].map(([k, c], j) => (
                  <motion.div
                    key={k}
                    className={`w-1/2 rounded-t-md ${c}`}
                    initial={reduce ? false : { height: 0 }}
                    animate={{ height: `${b[k]}%` }}
                    transition={{ delay: 0.4 + i * 0.07 + j * 0.04, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  />
                ))}
              </div>
            ))}
          </div>
          <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
            <motion.path
              d={linePath()}
              fill="none"
              stroke="#e0e3ff"
              strokeWidth="2"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              initial={reduce ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: 0.9, duration: 1.2, ease: 'easeInOut' }}
            />
          </svg>
        </div>
        <div className="mt-2 flex justify-between text-[11px] font-semibold uppercase tracking-wide text-ink-300">
          {DEMO_BARS.map((b) => <span key={b.d} className="flex-1 text-center">{b.d}</span>)}
        </div>
        <p className="mt-4 text-xs leading-relaxed text-ink-300 sm:text-sm">Sample numbers to show how we report spend against revenue. Your real dashboard is built from your own tracking.</p>
      </div>
    </div>
  )
}

export default HeroVisual
