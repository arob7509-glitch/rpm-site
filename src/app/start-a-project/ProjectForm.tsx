'use client'

import { useState } from 'react'

interface Option { value: string; label: string }

interface Props {
  budgetOptions: Option[]
  projectTypeOptions: Option[]
}

type FormState = 'idle' | 'submitting' | 'success' | 'error'

export default function ProjectForm({ budgetOptions, projectTypeOptions }: Props) {
  const [state, setState] = useState<FormState>('idle')

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setState('submitting')

    const formData = new FormData(e.currentTarget)
    const data = Object.fromEntries(formData.entries())

    try {
      // Netlify form handling: Next.js pages aren't static HTML, so Netlify
      // can't detect/accept submissions against this page directly. Instead
      // the form is registered via public/__forms.html (scanned at deploy
      // time) and submissions are POSTed to that static file.
      // See: https://opennext.js.org/netlify/forms
      const response = await fetch('/__forms.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(data as Record<string, string>).toString(),
      })
      if (response.ok) {
        setState('success')
      } else {
        setState('error')
      }
    } catch {
      setState('error')
    }
  }

  if (state === 'success') {
    return (
      <div className="bg-[#0F2D4A] p-10 text-white text-center">
        <div className="w-12 h-12 rounded-full bg-[#C9A43C]/20 flex items-center justify-center mx-auto mb-5">
          <svg className="w-6 h-6 text-[#C9A43C]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="font-[family-name:var(--font-playfair)] text-2xl font-bold mb-3">
          Got it — thanks.
        </h2>
        <p className="font-[family-name:var(--font-inter)] text-white/70 max-w-sm mx-auto">
          We&rsquo;ll review your project and be in touch within one business day.
        </p>
      </div>
    )
  }

  return (
    <form
      name="start-a-project"
      method="POST"
      data-netlify="true"
      data-netlify-honeypot="bot-field"
      onSubmit={handleSubmit}
      className="space-y-6"
      noValidate
    >
      {/* Netlify hidden inputs */}
      <input type="hidden" name="form-name" value="start-a-project" />
      <p className="hidden" aria-hidden="true">
        <label>
          Don&apos;t fill this out if you&apos;re human:{' '}
          <input name="bot-field" />
        </label>
      </p>

      {/* Row 1: Name + Organization */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="Your Name" name="name" required placeholder="Jane Smith" />
        <Field label="Organization" name="organization" required placeholder="Acme Corp / Fayetteville Nonprofit" />
      </div>

      {/* Email */}
      <Field label="Email" name="email" type="email" required placeholder="jane@company.com" />

      {/* Project type */}
      <div>
        <label className="field-label">
          Project Type <span className="text-red-500" aria-hidden="true">*</span>
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
          {projectTypeOptions.map((opt) => (
            <label
              key={opt.value}
              className="flex items-center gap-3 p-3 border border-[#E5E3DF] cursor-pointer has-[:checked]:border-[#0F2D4A] has-[:checked]:bg-[#F3F4FF] transition-colors"
            >
              <input
                type="radio"
                name="projectType"
                value={opt.value}
                required
                className="accent-[#0F2D4A]"
              />
              <span className="font-[family-name:var(--font-inter)] text-sm text-[#333]">
                {opt.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Budget */}
      <div>
        <label
          htmlFor="budget"
          className="font-[family-name:var(--font-inter)] text-xs font-semibold tracking-[0.1em] uppercase text-[#555] block mb-1.5"
        >
          Estimated Budget <span className="text-red-500" aria-hidden="true">*</span>
        </label>
        <select
          id="budget"
          name="budget"
          required
          className="w-full border border-[#E5E3DF] bg-white px-4 py-3 font-[family-name:var(--font-inter)] text-sm text-[#333] focus:outline-none focus:border-[#0F2D4A] transition-colors"
        >
          <option value="">Select a range...</option>
          {budgetOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {/* Timeline */}
      <Field
        label="Ideal Timeline"
        name="timeline"
        placeholder="e.g. We need to launch by October 2025"
      />

      {/* Project description */}
      <div>
        <label
          htmlFor="description"
          className="font-[family-name:var(--font-inter)] text-xs font-semibold tracking-[0.1em] uppercase text-[#555] block mb-1.5"
        >
          Tell us about your project <span className="text-red-500" aria-hidden="true">*</span>
        </label>
        <textarea
          id="description"
          name="description"
          required
          rows={5}
          placeholder="What do you need this video to accomplish? Who is the audience? What does success look like?"
          className="w-full border border-[#E5E3DF] bg-white px-4 py-3 font-[family-name:var(--font-inter)] text-sm text-[#333] focus:outline-none focus:border-[#0F2D4A] transition-colors resize-none"
        />
      </div>

      {/* Error state */}
      {state === 'error' && (
        <p className="font-[family-name:var(--font-inter)] text-sm text-red-600 bg-red-50 border border-red-200 p-4">
          Something went wrong. Please email us directly at{' '}
          <a href="mailto:todd@robertsonpromedia.com" className="underline">
            todd@robertsonpromedia.com
          </a>
          .
        </p>
      )}

      <button
        type="submit"
        disabled={state === 'submitting'}
        className="btn-primary disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {state === 'submitting' ? 'Sending...' : 'Send My Project Details'}
      </button>
    </form>
  )
}

function Field({
  label,
  name,
  type = 'text',
  required = false,
  placeholder = '',
}: {
  label: string
  name: string
  type?: string
  required?: boolean
  placeholder?: string
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="font-[family-name:var(--font-inter)] text-xs font-semibold tracking-[0.1em] uppercase text-[#555] block mb-1.5"
      >
        {label}{' '}
        {required && <span className="text-red-500" aria-hidden="true">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full border border-[#E5E3DF] bg-white px-4 py-3 font-[family-name:var(--font-inter)] text-sm text-[#333] placeholder:text-[#bbb] focus:outline-none focus:border-[#0F2D4A] transition-colors"
      />
    </div>
  )
}
