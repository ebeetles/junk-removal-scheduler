import { useState } from 'react'
import { ChevronLeft, Loader2 } from 'lucide-react'
import type { FormData } from '../../types'
import { TIME_SLOTS, PRIORITY_PICKUP_DATES } from '../../types'

interface Props {
  data: FormData
  update: <K extends keyof FormData>(key: K, value: FormData[K]) => void
  onSubmit: () => Promise<void>
  onBack: () => void
  isSubmitting: boolean
}

export default function Step3Schedule({ data, update, onSubmit, onBack, isSubmitting }: Props) {
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [touched, setTouched] = useState(false)

  async function handleSubmit() {
    setTouched(true)
    const newErrors: Record<string, string> = {}
    if (!data.pickupDate) newErrors.date = 'Please select a pickup date'
    if (!data.pickupSlot) newErrors.slot = 'Please select a time slot'
    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) return
    await onSubmit()
  }

  return (
    <div className="space-y-6 pb-8">
      {/* Date selector */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <p className="text-[13px] font-semibold text-muted uppercase tracking-wider">
            Pickup Date · Peak Priority Days
          </p>
          {touched && errors.date && (
            <p className="text-[12px] text-red-500 font-medium">{errors.date}</p>
          )}
        </div>

        {/* Horizontal scrolling date strip */}
        <div className="flex gap-2.5 overflow-x-auto scrollbar-hide pb-2 -mx-1 px-1">
          {PRIORITY_PICKUP_DATES.map(({ iso, day, num, note }) => {
            const isSelected = data.pickupDate === iso
            return (
              <button
                key={iso}
                type="button"
                onClick={() => {
                  update('pickupDate', iso)
                  setErrors((p) => { const n = { ...p }; delete n.date; return n })
                }}
                className={`date-card shrink-0 min-w-[148px] h-[92px] ${isSelected ? 'selected' : ''}`}
              >
                <span
                  className={`text-[11px] font-semibold uppercase tracking-wider date-day
                    ${isSelected ? 'text-white/80' : 'text-muted'}`}
                >
                  {day}
                </span>
                <span
                  className={`text-[22px] font-bold leading-none date-num
                    ${isSelected ? 'text-white' : 'text-ink'}`}
                >
                  {num}
                </span>
                <span
                  className={`text-[10px] font-medium leading-tight mt-0.5
                    ${isSelected ? 'text-white/90' : 'text-muted'}`}
                >
                  {note}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Time slot selector */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <p className="text-[13px] font-semibold text-muted uppercase tracking-wider">Time Slot</p>
          {touched && errors.slot && (
            <p className="text-[12px] text-red-500 font-medium">{errors.slot}</p>
          )}
        </div>

        {!data.pickupDate ? (
          <div className="p-4 rounded-2xl bg-surface border border-border text-center">
            <p className="text-muted text-[14px]">Select a date above to see available slots</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-2.5">
            {TIME_SLOTS.map((slot) => {
              const selected = data.pickupSlot === slot
              return (
                <button
                  key={slot}
                  type="button"
                  onClick={() => {
                    update('pickupSlot', slot)
                    setErrors((p) => { const n = { ...p }; delete n.slot; return n })
                  }}
                  className={`
                    py-4 px-3 rounded-2xl border-2 text-[15px] font-semibold
                    transition-all duration-200 text-center
                    ${selected
                      ? 'border-brand-500 bg-brand-500 text-white shadow-md'
                      : 'border-border bg-surface text-ink active:scale-95'
                    }
                  `}
                >
                  {slot}
                </button>
              )
            })}
          </div>
        )}
      </div>

      {/* Summary card */}
      {data.pickupDate && data.pickupSlot && (
        <div className="animate-scale-in p-4 rounded-2xl bg-brand-50 border border-brand-100">
          <p className="text-[13px] font-semibold text-brand-700 uppercase tracking-wide mb-1">Your Pickup</p>
          <p className="text-[17px] font-bold text-brand-700">
            {new Date(data.pickupDate + 'T12:00:00').toLocaleDateString('en-US', {
              weekday: 'long',
              month: 'long',
              day: 'numeric',
            })}
          </p>
          <p className="text-[15px] text-brand-600 font-medium">{data.pickupSlot}</p>
          <p className="text-[13px] text-brand-500 mt-1">
            {data.dorm} · Room {data.room}
          </p>
        </div>
      )}

      {/* CTAs */}
      <div className="space-y-3 pt-2">
        <button
          type="button"
          onClick={handleSubmit}
          disabled={isSubmitting}
          className="btn-primary"
        >
          {isSubmitting ? (
            <span className="flex items-center justify-center gap-2">
              <Loader2 className="w-5 h-5 animate-spin" />
              Booking...
            </span>
          ) : (
            'Confirm Pickup'
          )}
        </button>
        <button type="button" onClick={onBack} disabled={isSubmitting} className="btn-ghost w-full justify-center">
          <ChevronLeft className="w-4 h-4" />
          Back
        </button>
      </div>
    </div>
  )
}
