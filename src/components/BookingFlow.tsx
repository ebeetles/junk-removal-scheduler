import { useState } from 'react'
import type { FormData, ItemCategory } from '../types'
import { submitPickupRequest } from '../lib/api'
import { saveBooking, generateId } from '../lib/storage'
import ProgressBar from './ProgressBar'
import Step1Contact from './steps/Step1Contact'
import Step2Items from './steps/Step2Items'
import Step3Schedule from './steps/Step3Schedule'
import SuccessScreen from './SuccessScreen'

const EMPTY_FORM: FormData = {
  name: '',
  phone: '',
  dorm: '',
  room: '',
  items: [] as ItemCategory[],
  notes: '',
  pickupDate: '',
  pickupSlot: '',
}

export default function BookingFlow() {
  const [step, setStep] = useState(1)
  const [form, setForm] = useState<FormData>(EMPTY_FORM)
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submissionError, setSubmissionError] = useState<string | null>(null)
  const [direction, setDirection] = useState<'forward' | 'back'>('forward')

  function update<K extends keyof FormData>(key: K, value: FormData[K]) {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  function goNext() {
    setDirection('forward')
    setStep((s) => s + 1)
  }

  function goBack() {
    setDirection('back')
    setStep((s) => s - 1)
  }

  async function handleSubmit() {
    setIsSubmitting(true)
    setSubmissionError(null)
    try {
      const booking = {
        id: generateId(),
        createdAt: new Date().toISOString(),
        ...form,
        completed: false,
      }
      saveBooking(booking)
      await submitPickupRequest(booking)
      setSubmitted(true)
    } catch (err) {
      console.error('Submission error:', err)
      setSubmissionError('Something went wrong. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  function reset() {
    setForm(EMPTY_FORM)
    setStep(1)
    setSubmitted(false)
    setDirection('forward')
  }

  if (submitted) {
    return <SuccessScreen booking={{ ...form, id: '', createdAt: '', completed: false }} onReset={reset} />
  }

  const animClass = direction === 'forward' ? 'animate-slide-in-right' : 'animate-slide-in-left'

  return (
    <div className="min-h-dvh bg-canvas flex flex-col">
      {/* Header */}
      <header className="pt-safe">
        <div className="px-6 pt-8 pb-2">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[13px] font-bold tracking-widest uppercase text-brand-500">
              MoveOut Panic
            </span>
          </div>
          <h1 className="text-[28px] font-extrabold text-ink leading-tight tracking-tight">
            {step === 1 && 'Where are you?'}
            {step === 2 && "What's staying behind?"}
            {step === 3 && 'Pick your slot.'}
          </h1>
          <p className="text-muted text-[15px] mt-1 leading-snug">
            {step === 1 && 'We pick up, you relax.'}
            {step === 2 && 'Optional — tell us what to expect.'}
            {step === 3 && 'We come to you on your schedule.'}
          </p>
        </div>
      </header>

      {/* Progress */}
      <div className="px-6 pt-5 pb-8">
        <ProgressBar currentStep={step} />
      </div>

      {/* Error banner */}
      {submissionError && (
        <div className="mx-6 mb-2 p-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-[14px] font-medium">
          {submissionError}
        </div>
      )}

      {/* Step Content */}
      <main className="flex-1 px-6 pb-safe overflow-y-auto" key={step}>
        <div className={animClass}>
          {step === 1 && (
            <Step1Contact
              data={form}
              update={update}
              onNext={goNext}
            />
          )}
          {step === 2 && (
            <Step2Items
              data={form}
              update={update}
              onNext={goNext}
              onBack={goBack}
            />
          )}
          {step === 3 && (
            <Step3Schedule
              data={form}
              update={update}
              onSubmit={handleSubmit}
              onBack={goBack}
              isSubmitting={isSubmitting}
            />
          )}
        </div>
      </main>
    </div>
  )
}
