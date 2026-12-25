import { useState } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2, Mail, MapPin, Send } from 'lucide-react'
import { TextReveal } from '@/components/ui/text-reveal'
import { MagneticButton } from '@/components/ui/magnetic-button'
import {
  CINEMATIC_EASE,
  VIEWPORT_ONCE,
  fadeUpVariants,
  staggerContainerVariants,
} from '@/lib/motion'
import { cn } from '@/lib/utils'

interface ContactProps {
  selectedProjectType: string
  onProjectTypeChange: (projectType: string) => void
}

interface FormFields {
  name: string
  email: string
  message: string
}

interface FormErrors {
  name?: string
  email?: string
  projectType?: string
  message?: string
}

const PROJECT_TYPES = [
  'Music Video',
  'Short Film',
  'Web Series',
  'Feature Film',
  'Other Visual Production',
]

export function Contact({
  selectedProjectType,
  onProjectTypeChange,
}: ContactProps) {
  const [fields, setFields] = useState<FormFields>({
    name: '',
    email: '',
    message: '',
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitted, setSubmitted] = useState(false)

  const validate = (values: FormFields, projectType: string): FormErrors => {
    const next: FormErrors = {}
    if (!values.name.trim() || values.name.trim().length < 2) {
      next.name = 'Please enter your name or production entity (at least 2 characters).'
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!values.email.trim() || !emailPattern.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.'
    }
    if (!projectType) {
      next.projectType = 'Please select a production category.'
    }
    if (!values.message.trim() || values.message.trim().length < 15) {
      next.message =
        'Please share a brief overview of your concept (at least 15 characters).'
    }
    return next
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const validationErrors = validate(fields, selectedProjectType)
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) {
      return
    }
    setSubmitted(true)
  }

  const handleReset = () => {
    setFields({
      name: '',
      email: '',
      message: '',
    })
    onProjectTypeChange('Music Video')
    setErrors({})
    setSubmitted(false)
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative border-t border-[#080808]/12 bg-[#080808] py-24 text-[#F5F3EF] sm:py-32 lg:py-40"
    >
      <div
        aria-hidden="true"
        className="film-grain pointer-events-none absolute inset-0 opacity-[0.03]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={fadeUpVariants}
          className="mb-10 flex items-center justify-between border-b border-white/10 pb-5 sm:mb-14"
        >
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.28em] text-[#C5A46D]">
            05 / START A PROJECT
          </span>
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.24em] text-[#858585]">
            COLLABORATE WITH BEF
          </span>
        </motion.div>

        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5">
            <TextReveal
              as="h2"
              lines={['HAVE A STORY', 'TO TELL?']}
              className="font-display text-4xl font-light uppercase leading-[1.02] tracking-wide text-[#F5F3EF] sm:text-5xl lg:text-6xl"
            />
            <span id="contact-heading" className="sr-only">
              Have a story to tell?
            </span>

            <motion.p
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              variants={fadeUpVariants}
              className="mt-6 text-base leading-relaxed text-[#F5F3EF]/80"
            >
              Let&apos;s bring your next creative vision to life.
            </motion.p>

            {/* Editable Placeholder Contact Details */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              variants={staggerContainerVariants}
              className="mt-12 space-y-6 border-t border-white/10 pt-8"
            >
              <motion.div variants={fadeUpVariants} className="flex items-start gap-4">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A46D]" aria-hidden="true" />
                <div>
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#858585]">
                    Studio Location
                  </p>
                  <p className="mt-1 text-sm text-[#F5F3EF]">
                    Mumbai, Maharashtra, India
                  </p>
                </div>
              </motion.div>

              <motion.div variants={fadeUpVariants} className="flex items-start gap-4">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A46D]" aria-hidden="true" />
                <div>
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#858585]">
                    Enquiry Email (Editable Placeholder)
                  </p>
                  <p className="mt-1 text-sm text-[#F5F3EF]">
                    contact@blueevolutionfilms.example
                  </p>
                </div>
              </motion.div>

              <motion.div
                variants={fadeUpVariants}
                className="border border-white/10 bg-[#111111] p-4 text-xs leading-relaxed text-[#858585]"
              >
                <span className="block font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#C5A46D]">
                  Demo Notice
                </span>
                This frontend demonstration validates enquiries locally in the
                browser. No personal data is transmitted or stored on any server.
              </motion.div>
            </motion.div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7">
            <div className="border border-white/10 bg-[#111111] p-6 sm:p-10">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: CINEMATIC_EASE }}
                  className="py-10 text-left"
                >
                  <div className="inline-flex items-center gap-2.5 text-[#C5A46D]">
                    <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                    <span className="font-mono-tech text-xs uppercase tracking-[0.24em]">
                      Simulated Enquiry Preview Ready
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-3xl font-light text-[#F5F3EF] sm:text-4xl">
                    Thank you, {fields.name}.
                  </h3>

                  <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#858585]">
                    This is a frontend-only demonstration for Blue Evolution Films,
                    so no message was sent to a server. In the live production
                    build, your{' '}
                    <span className="text-[#F5F3EF]">{selectedProjectType}</span>{' '}
                    brief from <span className="text-[#F5F3EF]">{fields.email}</span>{' '}
                    would be routed directly to the Mumbai production desk.
                  </p>

                  <div className="mt-8 border-t border-white/10 pt-6">
                    <MagneticButton variant="outline" onClick={handleReset}>
                      START ANOTHER BRIEF
                    </MagneticButton>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  onSubmit={handleSubmit}
                  noValidate
                  initial="hidden"
                  whileInView="visible"
                  viewport={VIEWPORT_ONCE}
                  variants={staggerContainerVariants}
                  className="space-y-6"
                >
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <motion.div variants={fadeUpVariants}>
                      <label
                        htmlFor="contact-name"
                        className="block font-mono-tech text-[10px] uppercase tracking-[0.24em] text-[#858585]"
                      >
                        Name / Organization *
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={fields.name}
                        onChange={(e) => {
                          const val = e.target.value
                          setFields((prev) => ({ ...prev, name: val }))
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }))
                        }}
                        placeholder="Your name"
                        className={cn(
                          'mt-2.5 w-full border-b bg-transparent py-3 text-sm text-[#F5F3EF] placeholder:text-[#858585]/60 focus:outline-none',
                          errors.name
                            ? 'border-red-400/80'
                            : 'border-white/15 focus:border-[#C5A46D]'
                        )}
                      />
                      {errors.name && (
                        <p role="alert" className="mt-2 text-xs text-red-400">
                          {errors.name}
                        </p>
                      )}
                    </motion.div>

                    <motion.div variants={fadeUpVariants}>
                      <label
                        htmlFor="contact-email"
                        className="block font-mono-tech text-[10px] uppercase tracking-[0.24em] text-[#858585]"
                      >
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={fields.email}
                        onChange={(e) => {
                          const val = e.target.value
                          setFields((prev) => ({ ...prev, email: val }))
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }))
                        }}
                        placeholder="you@domain.com"
                        className={cn(
                          'mt-2.5 w-full border-b bg-transparent py-3 text-sm text-[#F5F3EF] placeholder:text-[#858585]/60 focus:outline-none',
                          errors.email
                            ? 'border-red-400/80'
                            : 'border-white/15 focus:border-[#C5A46D]'
                        )}
                      />
                      {errors.email && (
                        <p role="alert" className="mt-2 text-xs text-red-400">
                          {errors.email}
                        </p>
                      )}
                    </motion.div>
                  </div>

                  <motion.div variants={fadeUpVariants}>
                    <span className="block font-mono-tech text-[10px] uppercase tracking-[0.24em] text-[#858585]">
                      Project Category *
                    </span>
                    <div
                      role="radiogroup"
                      aria-label="Project Category"
                      className="mt-3 flex flex-wrap gap-2.5"
                    >
                      {PROJECT_TYPES.map((type) => {
                        const selected = selectedProjectType === type
                        return (
                          <button
                            key={type}
                            type="button"
                            role="radio"
                            aria-checked={selected}
                            onClick={() => {
                              onProjectTypeChange(type)
                              if (errors.projectType) {
                                setErrors((prev) => ({
                                  ...prev,
                                  projectType: undefined,
                                }))
                              }
                            }}
                            className={cn(
                              'min-h-[40px] border px-4 py-2 text-[11px] uppercase tracking-[0.18em] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C5A46D]',
                              selected
                                ? 'border-[#C5A46D] bg-[#C5A46D] font-medium text-[#080808]'
                                : 'border-white/15 bg-[#111111] text-[#F5F3EF]/80 hover:border-[#C5A46D]/50 hover:text-[#F5F3EF]'
                            )}
                          >
                            {type}
                          </button>
                        )
                      })}
                    </div>
                    {errors.projectType && (
                      <p role="alert" className="mt-2 text-xs text-red-400">
                        {errors.projectType}
                      </p>
                    )}
                  </motion.div>

                  <motion.div variants={fadeUpVariants}>
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="contact-message"
                        className="block font-mono-tech text-[10px] uppercase tracking-[0.24em] text-[#858585]"
                      >
                        Project Brief / Message *
                      </label>
                      <span className="font-mono-tech text-[10px] text-[#858585]">
                        {fields.message.trim().length} chars
                      </span>
                    </div>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={fields.message}
                      onChange={(e) => {
                        const val = e.target.value
                        setFields((prev) => ({ ...prev, message: val }))
                        if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }))
                      }}
                      placeholder="Share your concept, timeline, or production vision..."
                      className={cn(
                        'mt-2.5 w-full resize-y border bg-[#111111]/60 p-4 text-sm leading-relaxed text-[#F5F3EF] placeholder:text-[#858585]/60 focus:outline-none',
                        errors.message
                          ? 'border-red-400/80'
                          : 'border-white/15 focus:border-[#C5A46D]'
                      )}
                    />
                    {errors.message && (
                      <p role="alert" className="mt-2 text-xs text-red-400">
                        {errors.message}
                      </p>
                    )}
                  </motion.div>

                  <motion.div
                    variants={fadeUpVariants}
                    className="flex flex-col items-start justify-between gap-4 pt-2 sm:flex-row sm:items-center"
                  >
                    <MagneticButton type="submit" variant="primary" className="w-full sm:w-auto">
                      <span>SUBMIT DEMO BRIEF</span>
                      <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    </MagneticButton>

                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#858585]">
                      Simulated Form · No Backend
                    </span>
                  </motion.div>
                </motion.form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
