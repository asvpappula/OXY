import { useId, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { contact } from '../data/contact'
import { AlertCircle, Check } from './icons'

type Errors = Partial<Record<'name' | 'email' | 'inquiry' | 'message' | 'consent', string>>

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const fieldBase =
  'w-full rounded-[var(--radius-soft)] border bg-noir px-4 py-3 text-bone placeholder:text-ash-dim focus:outline-none min-h-11'

/**
 * Accessible, FRONTEND-ONLY enquiry form. Validates on submit, focuses the
 * first invalid field, and announces errors via role="alert".
 *
 * TODO (before launch): wire submission to a real backend — Formspree action,
 * Netlify Forms (`data-netlify`), or a Resend serverless function. Right now
 * `onSubmit` only simulates success and sends nothing.
 */
export function ContactForm() {
  const uid = useId()
  const [errors, setErrors] = useState<Errors>({})
  const [submitted, setSubmitted] = useState(false)

  const id = (name: string) => `${uid}-${name}`
  const errId = (name: string) => `${uid}-${name}-error`

  function validate(form: HTMLFormElement): Errors {
    const data = new FormData(form)
    const next: Errors = {}
    if (!String(data.get('name') ?? '').trim()) next.name = 'Please enter your name.'
    const email = String(data.get('email') ?? '').trim()
    if (!email) next.email = 'Please enter your email.'
    else if (!emailRe.test(email)) next.email = 'Please enter a valid email address.'
    if (!String(data.get('inquiry') ?? '')) next.inquiry = 'Please choose an enquiry type.'
    if (!String(data.get('message') ?? '').trim()) next.message = 'Please add a short message.'
    if (!data.get('consent')) next.consent = 'Please tick the consent box to continue.'
    return next
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const next = validate(form)
    setErrors(next)
    const firstKey = Object.keys(next)[0]
    if (firstKey) {
      form.querySelector<HTMLElement>(`[name="${firstKey}"]`)?.focus()
      return
    }
    // TODO: replace with a real submission. No data leaves the browser.
    setSubmitted(true)
    form.reset()
  }

  if (submitted) {
    return (
      <div
        role="status"
        className="flex flex-col items-start gap-4 border border-line bg-graphite p-8"
      >
        <span className="grid h-12 w-12 place-items-center rounded-full bg-crimson text-bone">
          <Check />
        </span>
        <h3 className="font-display text-2xl font-medium text-bone">Thanks, message noted.</h3>
        <p className="max-w-md text-[0.97rem] leading-relaxed text-ash">
          This is a concept form, so nothing was actually sent. Once it’s wired to the salon’s
          inbox, a real enquiry would land here. To book a chair now, use the booking link or give
          the salon a call.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="font-brand text-[0.74rem] font-semibold tracking-[0.16em] text-crimson-soft uppercase underline underline-offset-4 hover:text-bone"
        >
          Send another
        </button>
      </div>
    )
  }

  const errorCount = Object.keys(errors).length

  return (
    <form noValidate onSubmit={onSubmit} className="space-y-5">
      {errorCount > 0 && (
        <p
          role="alert"
          className="flex items-center gap-2 border border-error/40 bg-error/10 px-4 py-3 text-[0.9rem] text-error"
        >
          <AlertCircle size={18} />
          Please fix the {errorCount === 1 ? 'highlighted field' : `${errorCount} highlighted fields`}.
        </p>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" required htmlFor={id('name')} error={errors.name} errorId={errId('name')}>
          <input
            id={id('name')}
            name="name"
            type="text"
            autoComplete="name"
            aria-required="true"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? errId('name') : undefined}
            className={`${fieldBase} ${errors.name ? 'border-error' : 'border-line-strong'}`}
          />
        </Field>

        <Field label="Email" required htmlFor={id('email')} error={errors.email} errorId={errId('email')}>
          <input
            id={id('email')}
            name="email"
            type="email"
            autoComplete="email"
            aria-required="true"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? errId('email') : undefined}
            className={`${fieldBase} ${errors.email ? 'border-error' : 'border-line-strong'}`}
          />
        </Field>

        <Field label="Phone" htmlFor={id('phone')} hint="Optional">
          <input
            id={id('phone')}
            name="phone"
            type="tel"
            autoComplete="tel"
            className={`${fieldBase} border-line-strong`}
          />
        </Field>

        <Field
          label="Preferred date"
          htmlFor={id('date')}
          hint="Optional"
        >
          <input
            id={id('date')}
            name="date"
            type="date"
            className={`${fieldBase} border-line-strong [color-scheme:dark]`}
          />
        </Field>
      </div>

      <Field
        label="What’s this about?"
        required
        htmlFor={id('inquiry')}
        error={errors.inquiry}
        errorId={errId('inquiry')}
      >
        <select
          id={id('inquiry')}
          name="inquiry"
          defaultValue=""
          aria-required="true"
          aria-invalid={!!errors.inquiry}
          aria-describedby={errors.inquiry ? errId('inquiry') : undefined}
          className={`${fieldBase} ${errors.inquiry ? 'border-error' : 'border-line-strong'}`}
        >
          <option value="" disabled>
            Choose one…
          </option>
          {contact.inquiryTypes.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </Field>

      <Field
        label="Message"
        required
        htmlFor={id('message')}
        error={errors.message}
        errorId={errId('message')}
      >
        <textarea
          id={id('message')}
          name="message"
          rows={5}
          aria-required="true"
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? errId('message') : undefined}
          className={`${fieldBase} resize-y ${errors.message ? 'border-error' : 'border-line-strong'}`}
        />
      </Field>

      <div>
        <label htmlFor={id('consent')} className="flex items-start gap-3 text-[0.9rem] text-ash">
          <input
            id={id('consent')}
            name="consent"
            type="checkbox"
            aria-required="true"
            aria-invalid={!!errors.consent}
            aria-describedby={errors.consent ? errId('consent') : undefined}
            className="mt-1 h-5 w-5 shrink-0 accent-crimson"
          />
          <span>{contact.consentText}</span>
        </label>
        {errors.consent && (
          <p id={errId('consent')} className="mt-1.5 flex items-center gap-1.5 text-[0.85rem] text-error">
            <AlertCircle size={15} /> {errors.consent}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-[var(--radius-frame)] bg-crimson px-7 py-3 font-brand text-[0.8rem] font-semibold tracking-[0.2em] text-bone uppercase transition-colors duration-200 hover:bg-crimson-deep"
      >
        Send enquiry
      </button>
    </form>
  )
}

interface FieldProps {
  label: string
  htmlFor: string
  required?: boolean
  hint?: string
  error?: string
  errorId?: string
  children: ReactNode
}

function Field({ label, htmlFor, required, hint, error, errorId, children }: FieldProps) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="mb-1.5 flex items-center gap-2 font-brand text-[0.72rem] font-semibold tracking-[0.14em] text-ash uppercase"
      >
        {label}
        {required ? (
          <span className="text-crimson" aria-hidden>
            *
          </span>
        ) : (
          hint && <span className="text-ash-dim normal-case tracking-normal">({hint})</span>
        )}
      </label>
      {children}
      {error && errorId && (
        <p id={errorId} className="mt-1.5 flex items-center gap-1.5 text-[0.85rem] text-error">
          <AlertCircle size={15} /> {error}
        </p>
      )}
    </div>
  )
}
