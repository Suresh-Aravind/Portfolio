import { useRef, useState } from 'react'
import emailjs from '@emailjs/browser'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2, Loader2, Mail, Send, TriangleAlert } from 'lucide-react'
import { emailConfig, isEmailConfigured } from '../../utils/emailConfig'
import { personal } from '../../data/personal'

const initialValues = { name: '', email: '', organisation: '', subject: '', message: '' }

function validate(values) {
  const errors = {}
  if (!values.name.trim()) errors.name = 'Please enter your full name.'
  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = 'Please enter a valid email address.'
  }
  if (!values.subject.trim()) errors.subject = 'Please add a subject.'
  if (!values.message.trim()) {
    errors.message = 'Please write a short message.'
  } else if (values.message.trim().length < 10) {
    errors.message = 'Message should be at least 10 characters.'
  }
  return errors
}

const fieldClass =
  'w-full rounded-xl border border-white/10 bg-slate-950/45 px-4 py-3 text-sm text-white placeholder:text-slate-600 transition duration-200 focus:border-sky-300/60 focus:outline-none focus:ring-4 focus:ring-sky-300/10'

export default function ContactForm() {
  const formRef = useRef(null)
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const validationErrors = validate(values)
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) {
      document.getElementById(Object.keys(validationErrors)[0])?.focus()
      return
    }

    if (!isEmailConfigured) {
      const body = [
        `Name: ${values.name}`,
        `Email: ${values.email}`,
        values.organisation ? `Organisation: ${values.organisation}` : '',
        '',
        values.message,
      ].filter(Boolean).join('\n')
      window.location.href = `mailto:${personal.email}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(body)}`
      setStatus('fallback')
      return
    }

    setStatus('loading')

    try {
      await emailjs.send(
        emailConfig.serviceId,
        emailConfig.templateId,
        {
          from_name: values.name,
          reply_to: values.email,
          organisation: values.organisation || 'Not specified',
          subject: values.subject,
          message: values.message,
        },
        { publicKey: emailConfig.publicKey }
      )
      setStatus('success')
      setValues(initialValues)
      formRef.current?.reset()
      setTimeout(() => setStatus('idle'), 5000)
    } catch (error) {
      if (import.meta.env.DEV) console.error(error)
      setStatus('error')
    }
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-slate-200">
            Full Name <span aria-hidden="true" className="text-sky-300">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            aria-required="true"
            value={values.name}
            onChange={handleChange}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'name-error' : undefined}
            className={fieldClass}
            placeholder="Your full name"
          />
          {errors.name && (
            <p id="name-error" className="mt-1.5 text-xs text-red-400">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-slate-200">
            Email Address <span aria-hidden="true" className="text-sky-300">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-required="true"
            value={values.email}
            onChange={handleChange}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
            className={fieldClass}
            placeholder="you@example.com"
          />
          {errors.email && (
            <p id="email-error" className="mt-1.5 text-xs text-red-400">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="organisation" className="mb-1.5 block text-sm font-medium text-slate-200">
          Organisation <span className="font-normal text-ink-muted">(optional)</span>
        </label>
        <input
          id="organisation"
          name="organisation"
          type="text"
          autoComplete="organization"
          value={values.organisation}
          onChange={handleChange}
          className={fieldClass}
          placeholder="Company or institution"
        />
      </div>

      <div>
        <label htmlFor="subject" className="mb-1.5 block text-sm font-medium text-slate-200">
          Subject <span aria-hidden="true" className="text-sky-300">*</span>
        </label>
        <input
          id="subject"
          name="subject"
          type="text"
          required
          aria-required="true"
          value={values.subject}
          onChange={handleChange}
          aria-invalid={Boolean(errors.subject)}
          aria-describedby={errors.subject ? 'subject-error' : undefined}
          className={fieldClass}
          placeholder="What is this regarding?"
        />
        {errors.subject && (
          <p id="subject-error" className="mt-1.5 text-xs text-red-400">
            {errors.subject}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-slate-200">
          Message <span aria-hidden="true" className="text-sky-300">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          aria-required="true"
          value={values.message}
          onChange={handleChange}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'message-error' : undefined}
          className={`${fieldClass} resize-none`}
          placeholder="Tell me a little about the opportunity or project..."
        />
        {errors.message && (
          <p id="message-error" className="mt-1.5 text-xs text-red-400">
            {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={status === 'loading'}
        className="button-primary mt-2 w-full disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === 'loading' ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Sending...
          </>
        ) : (
          <>
            {isEmailConfigured ? 'Send message' : 'Open email draft'}
            {isEmailConfigured ? <Send className="h-4 w-4" aria-hidden="true" /> : <Mail className="h-4 w-4" aria-hidden="true" />}
          </>
        )}
      </button>

      <AnimatePresence mode="wait">
        {status === 'success' && (
          <motion.p
            role="status"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="flex items-center gap-2 rounded-xl bg-accent-emerald/10 px-4 py-3 text-sm text-accent-emerald"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            Thank you. Your message has been sent, I will get back to you soon.
          </motion.p>
        )}
        {status === 'error' && (
          <motion.p
            role="alert"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="flex items-center gap-2 rounded-xl bg-red-500/10 px-4 py-3 text-sm text-red-400"
          >
            <TriangleAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
            Something went wrong sending your message. Please try again or email me directly.
          </motion.p>
        )}
        {status === 'fallback' && (
          <motion.p
            role="status"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="flex items-center gap-2 rounded-xl bg-sky-300/10 px-4 py-3 text-sm text-sky-200"
          >
            <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
            Your email app has been opened with a draft. Please review it and press Send there.
          </motion.p>
        )}
      </AnimatePresence>
    </form>
  )
}
