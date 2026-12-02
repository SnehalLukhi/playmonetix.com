import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Briefcase, CheckCircle, Send, Upload } from 'lucide-react'
import AnimatedSection from '../components/AnimatedSection'
import PageHero from '../components/PageHero'
import { Field, TextInput, TextArea, SelectInput, DemoSuccess } from '../components/Field'
import { CAREER_POSITIONS } from '../data/content'
import { SITE } from '../data/site'
import { isEmail, mailtoHref } from '../utils/validate'
import { track } from '../utils/tracking'

const MAX_MB = 5
const OK_EXT = ['pdf', 'doc', 'docx']

const CareerApply = () => {
  const location = useLocation()
  const initialRole = CAREER_POSITIONS.find((r) => r === location.state?.role) || ''
  const blank = () => ({ position: initialRole, fullName: '', email: '', phone: '', years: '', working: 'no', company: '', currentSalary: '', expectedSalary: '', notice: '', message: '' })

  const [v, setV] = useState(blank)
  const [file, setFile] = useState(null)
  const [errors, setErrors] = useState({})
  const [done, setDone] = useState(false)

  const set = (name, value) => {
    setV((s) => ({ ...s, [name]: value }))
    if (errors[name]) setErrors((e) => ({ ...e, [name]: undefined }))
  }

  const takeFile = (f) => {
    if (!f) { setFile(null); return }
    const ext = f.name.split('.').pop().toLowerCase()
    if (!OK_EXT.includes(ext)) { setFile(null); setErrors((x) => ({ ...x, resume: 'Allowed types: PDF, DOC, DOCX' })); return }
    if (f.size > MAX_MB * 1024 * 1024) { setFile(null); setErrors((x) => ({ ...x, resume: `Max file size is ${MAX_MB}MB` })); return }
    setFile(f)
    setErrors((x) => ({ ...x, resume: undefined }))
  }

  const num = (s) => !Number.isNaN(Number(s))

  const submit = (ev) => {
    ev.preventDefault()
    const e = {}
    if (!v.position) e.position = 'Please select a position'
    if (!v.fullName.trim()) e.fullName = 'Full name is required'
    if (!v.email.trim()) e.email = 'Email is required'
    else if (!isEmail(v.email)) e.email = 'Enter a valid email'
    if (!v.phone.trim()) e.phone = 'Phone is required'
    else if (v.phone.replace(/\D/g, '').length < 7) e.phone = 'Enter a valid phone number'
    if (!v.years.trim()) e.years = 'Total experience is required'
    else if (!num(v.years) || Number(v.years) < 0 || Number(v.years) > 60) e.years = 'Enter a valid number'
    if (v.working === 'yes' && !v.company.trim()) e.company = 'Company name is required'
    if (!v.currentSalary.trim()) e.currentSalary = 'Current salary is required'
    else if (!num(v.currentSalary) || Number(v.currentSalary) < 0) e.currentSalary = 'Enter a valid amount'
    if (!v.expectedSalary.trim()) e.expectedSalary = 'Expected salary is required'
    else if (!num(v.expectedSalary) || Number(v.expectedSalary) < 0) e.expectedSalary = 'Enter a valid amount'
    if (!file) e.resume = errors.resume || 'Resume is required'
    setErrors(e)
    const first = Object.keys(e)[0]
    if (first) {
      document.getElementById(first)?.focus()
      return
    }
    track('apply_submit', { role: v.position })
    setDone(true)
  }

  const reset = () => { setV(blank()); setFile(null); setErrors({}); setDone(false) }

  return (
    <div>
      <PageHero
        kicker="Full Application"
        title="Apply for a Position"
        words={2}
        sub="Fill in all required fields and upload your resume."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Career', to: '/career/career-openings' }, { label: 'Apply' }]}
      />
      <section className="bg-ink-50 py-16 sm:py-24">
        <div className="container-p max-w-4xl">
          <AnimatedSection>
            {done ? (
              <DemoSuccess
                title="Application ready"
                summary={`Thanks, ${v.fullName.split(' ')[0] || 'friend'}. Your details passed our checks. Send them by email and attach your resume${file ? ` (${file.name})` : ''}, since this demo does not upload files.`}
                mailto={mailtoHref(SITE.email, `Application: ${v.position}`, [
                  `Position: ${v.position}`,
                  `Full Name: ${v.fullName}`,
                  `Email: ${v.email}`,
                  `Phone: ${v.phone}`,
                  `Total Experience (years): ${v.years}`,
                  v.working === 'yes' && `Current Company: ${v.company}`,
                  `Current Salary (CTC): ${v.currentSalary}`,
                  `Expected Salary (CTC): ${v.expectedSalary}`,
                  v.notice && `Notice Period: ${v.notice}`,
                  '',
                  v.message,
                  '',
                  '(Please attach your resume before sending.)',
                ])}
                onReset={reset}
              />
            ) : (
              <form onSubmit={submit} noValidate className="card relative space-y-6 overflow-hidden p-5 sm:p-8" aria-label="Job application form">
                <div className="absolute inset-x-0 top-0 h-1.5 bg-brand-gradient" aria-hidden="true" />
                <div className="grid gap-6 pt-2 sm:grid-cols-2">
                  <Field label="Position" name="position" required error={errors.position}>
                    <SelectInput name="position" error={errors.position} options={CAREER_POSITIONS} value={v.position} onChange={(e) => set('position', e.target.value)} placeholder="Select a position" />
                  </Field>
                  <Field label="Total Experience (years)" name="years" required error={errors.years}>
                    <TextInput name="years" type="number" min="0" step="0.1" inputMode="decimal" value={v.years} error={errors.years} placeholder="e.g., 4.5" onChange={(e) => set('years', e.target.value)} />
                  </Field>
                  <Field label="Full Name" name="fullName" required error={errors.fullName}>
                    <TextInput name="fullName" autoComplete="name" value={v.fullName} error={errors.fullName} placeholder="Your full name" onChange={(e) => set('fullName', e.target.value)} />
                  </Field>
                  <Field label="Email" name="email" required error={errors.email}>
                    <TextInput name="email" type="email" autoComplete="email" value={v.email} error={errors.email} placeholder="you@example.com" onChange={(e) => set('email', e.target.value)} />
                  </Field>
                  <Field label="Phone" name="phone" required error={errors.phone}>
                    <TextInput name="phone" type="tel" autoComplete="tel" value={v.phone} error={errors.phone} placeholder="Your phone number" onChange={(e) => set('phone', e.target.value)} />
                  </Field>
                </div>

                <fieldset className="pt-1">
                  <legend className="mb-2 text-sm font-semibold text-ink-700">Currently Working?<span className="ml-1 text-red-500" aria-hidden="true">*</span></legend>
                  <div className="flex gap-3">
                    {[['no', 'No'], ['yes', 'Yes']].map(([o, label]) => (
                      <label key={o} className={`flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full border px-6 text-sm font-semibold uppercase tracking-wide focus-within:outline focus-within:outline-[3px] focus-within:outline-offset-2 focus-within:outline-primary-400 ${v.working === o ? 'border-transparent bg-brand-gradient text-white shadow-glow' : 'border-ink-200 bg-white text-ink-600 hover:border-primary-300'}`}>
                        <input type="radio" name="working" value={o} checked={v.working === o} onChange={() => set('working', o)} className="sr-only" />
                        {label}
                      </label>
                    ))}
                  </div>
                </fieldset>

                {v.working === 'yes' && (
                  <Field label="Current Company" name="company" required error={errors.company}>
                    <TextInput name="company" value={v.company} error={errors.company} placeholder="Company name" onChange={(e) => set('company', e.target.value)} />
                  </Field>
                )}

                <div className="grid gap-6 sm:grid-cols-3">
                  <Field label="Current Salary (CTC)" name="currentSalary" required error={errors.currentSalary}>
                    <TextInput name="currentSalary" type="number" min="0" step="0.01" inputMode="decimal" value={v.currentSalary} error={errors.currentSalary} placeholder="e.g., 8.5" onChange={(e) => set('currentSalary', e.target.value)} />
                  </Field>
                  <Field label="Expected Salary (CTC)" name="expectedSalary" required error={errors.expectedSalary}>
                    <TextInput name="expectedSalary" type="number" min="0" step="0.01" inputMode="decimal" value={v.expectedSalary} error={errors.expectedSalary} placeholder="e.g., 12" onChange={(e) => set('expectedSalary', e.target.value)} />
                  </Field>
                  <Field label="Notice Period" name="notice">
                    <TextInput name="notice" value={v.notice} placeholder="e.g., 30 days" onChange={(e) => set('notice', e.target.value)} />
                  </Field>
                </div>

                <Field label={`Resume (PDF/DOC/DOCX, max ${MAX_MB}MB)`} name="resume" required error={errors.resume}>
                  <label
                    htmlFor="resume"
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => { e.preventDefault(); takeFile(e.dataTransfer.files?.[0]) }}
                    className="flex min-h-[64px] cursor-pointer flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-dashed border-primary-200 bg-primary-50/60 p-4 font-semibold text-ink-700 hover:border-primary-400 hover:bg-primary-50"
                  >
                    <span className="flex min-w-0 items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-gradient text-white shadow-glow"><Upload className="h-5 w-5" aria-hidden="true" /></span>
                      <span className="min-w-0">
                        <span className="wrap-safe block">{file ? file.name : 'Drag & drop or choose file'}</span>
                        <span className="block text-xs font-medium text-ink-400">Accepted: PDF, DOC, DOCX</span>
                      </span>
                    </span>
                    <span className="rounded-full border border-primary-200 bg-white px-4 py-1.5 text-sm font-semibold text-primary-700">Browse</span>
                  </label>
                  <input id="resume" name="resume" type="file" accept=".pdf,.doc,.docx" onChange={(e) => takeFile(e.target.files?.[0])} aria-invalid={errors.resume ? 'true' : 'false'} aria-describedby={errors.resume ? 'resume-error' : undefined} className="sr-only" />
                </Field>

                <Field label="Cover Letter / Message" name="message">
                  <TextArea name="message" rows={4} value={v.message} placeholder="Tell us about your relevant experience and results." onChange={(e) => set('message', e.target.value)} />
                </Field>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <Link to="/career/career-openings" className="btn btn-outline">Cancel</Link>
                  <button type="submit" className="btn btn-primary">
                    <Send className="h-5 w-5" aria-hidden="true" />
                    Submit Application
                  </button>
                </div>

                <p className="flex items-start gap-3 rounded-2xl border border-primary-100 bg-primary-50 p-4 text-sm leading-relaxed text-ink-600">
                  <Briefcase className="mt-0.5 h-4 w-4 shrink-0 text-primary-600" aria-hidden="true" />
                  <span>We only use your data for recruitment and do not share it externally.</span>
                </p>
                <p className="flex items-start gap-3 rounded-2xl border border-emerald-100 bg-emerald-50 p-4 text-sm leading-relaxed text-ink-600">
                  <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                  <span>Tip: Attach a portfolio or case studies with quantified results for faster review.</span>
                </p>
                <p className="text-sm text-ink-400">Demo form: checks run in your browser. Nothing is uploaded or sent to a server.</p>
              </form>
            )}
          </AnimatedSection>
        </div>
      </section>
    </div>
  )
}

export default CareerApply
