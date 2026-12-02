import { AlertTriangle, CheckCircle2, ChevronDown, Mail } from 'lucide-react'
import { SITE } from '../data/site'

export const Field = ({ label, name, error, hint, required, children }) => (
  <div>
    <label htmlFor={name} className="mb-2 block text-sm font-semibold text-ink-700">
      {label}
      {required && <span className="ml-1 text-red-500" aria-hidden="true">*</span>}
    </label>
    {children}
    {hint && !error && <p className="mt-1.5 text-sm text-ink-400">{hint}</p>}
    {error && (
      <p id={`${name}-error`} role="alert" className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-red-50 px-2.5 py-1 text-sm font-medium text-red-700">
        <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
        {error}
      </p>
    )}
  </div>
)

const aria = (name, error) => ({
  id: name,
  name,
  'aria-invalid': error ? 'true' : 'false',
  'aria-describedby': error ? `${name}-error` : undefined,
})

export const TextInput = ({ name, error, ...rest }) => <input {...aria(name, error)} className="field" {...rest} />

export const TextArea = ({ name, error, rows = 5, ...rest }) => (
  <textarea {...aria(name, error)} rows={rows} className="field resize-y" {...rest} />
)

export const SelectInput = ({ name, error, options, placeholder = 'Select...', ...rest }) => (
  <div className="relative">
    <select {...aria(name, error)} className="field appearance-none pr-11" {...rest}>
      <option value="">{placeholder}</option>
      {options.map((o) => (
        <option key={o.value ?? o} value={o.value ?? o}>
          {o.label ?? o}
        </option>
      ))}
    </select>
    <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" aria-hidden="true" />
  </div>
)

export const ChipGroup = ({ label, options, value, onChange }) => (
  <fieldset>
    <legend className="mb-2 text-sm font-semibold text-ink-700">{label}</legend>
    <div className="flex flex-wrap gap-2">
      {options.map((o) => {
        const on = value.includes(o)
        return (
          <button
            key={o}
            type="button"
            aria-pressed={on}
            onClick={() => onChange(on ? value.filter((x) => x !== o) : [...value, o])}
            className={`min-h-[40px] rounded-full border px-4 py-1.5 text-sm font-semibold transition duration-200 ${
              on
                ? 'border-transparent bg-brand-gradient text-white shadow-glow'
                : 'border-ink-200 bg-white text-ink-600 hover:border-primary-300 hover:text-primary-700'
            }`}
          >
            {o}
          </button>
        )
      })}
    </div>
  </fieldset>
)

// Honest confirmation: this front end has no server, so nothing has been sent.
export const DemoSuccess = ({ title = 'Got it!', summary, mailto, onReset }) => (
  <div className="card relative overflow-hidden p-6 sm:p-8" role="status">
    <div className="absolute inset-x-0 top-0 h-1.5 bg-brand-gradient" aria-hidden="true" />
    <span className="absolute right-5 top-5 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-amber-800">Demo mode</span>
    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
      <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
    </span>
    <h2 className="wrap-safe mt-5 font-heading text-2xl font-bold text-ink-900 sm:text-3xl">{title}</h2>
    <p className="mt-4 text-base leading-relaxed text-ink-500 sm:text-lg">{summary}</p>
    <p className="mt-4 rounded-2xl border border-primary-100 bg-primary-50 p-4 text-sm leading-relaxed text-ink-600">
      This is a front-end demo with no server connected, so nothing was transmitted or stored beyond your browser.
      To reach us for real, email <a className="font-semibold text-primary-700 underline underline-offset-4" href={`mailto:${SITE.email}`}>{SITE.email}</a>.
    </p>
    <div className="mt-6 flex flex-col gap-3 sm:flex-row">
      {mailto && (
        <a href={mailto} className="btn btn-primary">
          <Mail className="h-5 w-5" aria-hidden="true" />
          Open in my email app
        </a>
      )}
      <button type="button" onClick={onReset} className="btn btn-outline">
        Start over
      </button>
    </div>
  </div>
)
