import { useState } from 'react'
import { ChevronRight } from 'lucide-react'
import type { FormData } from '../../types'
import { DORM_OPTIONS } from '../../types'

interface Props {
  data: FormData
  update: <K extends keyof FormData>(key: K, value: FormData[K]) => void
  onNext: () => void
}

function formatPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 10)
  if (digits.length <= 3) return digits
  if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`
}

function isValidPhone(phone: string): boolean {
  return phone.replace(/\D/g, '').length === 10
}

export default function Step1Contact({ data, update, onNext }: Props) {
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [touched, setTouched] = useState<Record<string, boolean>>({})

  function validate(): boolean {
    const newErrors: Record<string, string> = {}
    if (!data.name.trim()) newErrors.name = 'Full name is required'
    if (!data.phone.trim()) newErrors.phone = 'Phone number is required'
    else if (!isValidPhone(data.phone)) newErrors.phone = 'Enter a valid 10-digit number'
    if (!data.dorm) newErrors.dorm = 'Select your dorm'
    if (!data.room.trim()) newErrors.room = 'Room number is required'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  function handleNext() {
    setTouched({ name: true, phone: true, dorm: true, room: true })
    if (validate()) onNext()
  }

  function handlePhoneChange(e: React.ChangeEvent<HTMLInputElement>) {
    const formatted = formatPhone(e.target.value)
    update('phone', formatted)
  }

  function touchField(field: string) {
    setTouched((prev) => ({ ...prev, [field]: true }))
    // Re-run validation inline for touched field
    setErrors((prev) => {
      const next = { ...prev }
      if (field === 'name' && data.name.trim()) delete next.name
      if (field === 'phone' && isValidPhone(data.phone)) delete next.phone
      if (field === 'room' && data.room.trim()) delete next.room
      return next
    })
  }

  const showError = (field: string) => touched[field] && errors[field]

  return (
    <div className="space-y-4 pb-8">
      {/* Full Name */}
      <div className="float-label-group">
        <input
          type="text"
          id="name"
          autoComplete="name"
          placeholder="Full Name"
          value={data.name}
          onChange={(e) => update('name', e.target.value)}
          onBlur={() => touchField('name')}
          className={`float-label-input ${showError('name') ? 'border-red-400 focus:border-red-400 focus:ring-red-400/20' : ''}`}
        />
        <label htmlFor="name" className="float-label">Full Name</label>
        {showError('name') && (
          <p className="mt-1.5 text-[12px] text-red-500 font-medium px-1">{errors.name}</p>
        )}
      </div>

      {/* Phone */}
      <div className="float-label-group">
        <input
          type="tel"
          id="phone"
          autoComplete="tel"
          placeholder="Phone Number"
          value={data.phone}
          onChange={handlePhoneChange}
          onBlur={() => touchField('phone')}
          inputMode="tel"
          className={`float-label-input ${showError('phone') ? 'border-red-400 focus:border-red-400 focus:ring-red-400/20' : ''}`}
        />
        <label htmlFor="phone" className="float-label">Phone Number</label>
        {showError('phone') ? (
          <p className="mt-1.5 text-[12px] text-red-500 font-medium px-1">{errors.phone}</p>
        ) : (
          <p className="mt-1.5 text-[12px] text-muted px-1">We'll text you 30 min before arrival</p>
        )}
      </div>

      {/* Dorm Selector */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <p className="text-[13px] font-semibold text-muted uppercase tracking-wider">Dorm / Housing</p>
          {showError('dorm') && (
            <p className="text-[12px] text-red-500 font-medium">{errors.dorm}</p>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          {DORM_OPTIONS.map((dorm) => (
            <button
              key={dorm}
              type="button"
              onClick={() => {
                update('dorm', dorm)
                setTouched((p) => ({ ...p, dorm: true }))
                setErrors((p) => { const n = { ...p }; delete n.dorm; return n })
              }}
              className={`pill-btn ${data.dorm === dorm ? 'selected' : ''}`}
            >
              {dorm}
            </button>
          ))}
        </div>
        {/* Subtle ring highlight when dorm error */}
        {showError('dorm') && (
          <div className="mt-2 p-3 rounded-xl bg-red-50 border border-red-200">
            <p className="text-[12px] text-red-500">Please select your dorm or housing complex above.</p>
          </div>
        )}
      </div>

      {/* Room Number */}
      <div className="float-label-group">
        <input
          type="text"
          id="room"
          placeholder="Room Number"
          value={data.room}
          onChange={(e) => update('room', e.target.value)}
          onBlur={() => touchField('room')}
          inputMode="text"
          className={`float-label-input ${showError('room') ? 'border-red-400 focus:border-red-400 focus:ring-red-400/20' : ''}`}
        />
        <label htmlFor="room" className="float-label">Room Number</label>
        {showError('room') && (
          <p className="mt-1.5 text-[12px] text-red-500 font-medium px-1">{errors.room}</p>
        )}
      </div>

      {/* CTA */}
      <div className="pt-4">
        <button type="button" onClick={handleNext} className="btn-primary">
          <span className="flex items-center justify-center gap-2">
            Continue
            <ChevronRight className="w-5 h-5" />
          </span>
        </button>
      </div>
    </div>
  )
}
