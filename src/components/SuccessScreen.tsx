import { useEffect, useState } from 'react'
import { CalendarDays, MapPin, Clock, RefreshCw } from 'lucide-react'
import type { Booking } from '../types'

interface Props {
  booking: Booking
  onReset: () => void
}

export default function SuccessScreen({ booking, onReset }: Props) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    // Tiny delay to trigger animation after mount
    const t = setTimeout(() => setVisible(true), 50)
    return () => clearTimeout(t)
  }, [])

  const displayDate = booking.pickupDate
    ? new Date(booking.pickupDate + 'T12:00:00').toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
      })
    : ''

  return (
    <div
      className={`
        min-h-dvh bg-canvas flex flex-col items-center justify-center px-6 pt-safe pb-safe
        transition-opacity duration-500
        ${visible ? 'opacity-100' : 'opacity-0'}
      `}
    >
      {/* Animated checkmark */}
      <div className="mb-8 relative">
        <svg
          className="w-24 h-24 drop-shadow-lg text-brand-500"
          viewBox="0 0 52 52"
          fill="none"
        >
          {/* Background circle */}
          <circle cx="26" cy="26" r="25" fill="currentColor" opacity="0.12" />
          {/* Animated stroke circle */}
          <circle
            cx="26"
            cy="26"
            r="25"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
            className="checkmark-circle"
            style={{ transformOrigin: 'center', transform: 'rotate(-90deg)' }}
          />
          {/* Checkmark */}
          <path
            d="M14 26L22 34L38 18"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="checkmark-check"
          />
        </svg>
      </div>

      {/* Headline */}
      <div
        className="text-center mb-8"
        style={{
          animation: visible ? 'slide-up-enter 0.5s ease-out 0.4s both' : undefined,
        }}
      >
        <h1 className="text-[32px] font-extrabold text-ink tracking-tight leading-tight mb-2">
          You're booked!
        </h1>
        <p className="text-[17px] text-muted leading-relaxed max-w-[280px] mx-auto">
          We'll text <span className="font-semibold text-ink">{booking.phone}</span> 30 minutes before arrival.
        </p>
      </div>

      {/* Booking summary card */}
      <div
        className="w-full max-w-sm bg-surface rounded-3xl border border-border p-5 space-y-4 mb-8"
        style={{
          animation: visible ? 'slide-up-enter 0.5s ease-out 0.55s both' : undefined,
          boxShadow: '0 2px 16px rgba(0,0,0,0.06)',
        }}
      >
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-brand-50 flex items-center justify-center shrink-0">
            <MapPin className="w-4 h-4 text-brand-500" />
          </div>
          <div>
            <p className="text-[12px] font-semibold text-muted uppercase tracking-wide">Location</p>
            <p className="text-[16px] font-semibold text-ink">{booking.dorm}, Room {booking.room}</p>
          </div>
        </div>

        <div className="h-px bg-border" />

        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-brand-50 flex items-center justify-center shrink-0">
            <CalendarDays className="w-4 h-4 text-brand-500" />
          </div>
          <div>
            <p className="text-[12px] font-semibold text-muted uppercase tracking-wide">Date</p>
            <p className="text-[16px] font-semibold text-ink">{displayDate}</p>
          </div>
        </div>

        <div className="h-px bg-border" />

        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-brand-50 flex items-center justify-center shrink-0">
            <Clock className="w-4 h-4 text-brand-500" />
          </div>
          <div>
            <p className="text-[12px] font-semibold text-muted uppercase tracking-wide">Time Window</p>
            <p className="text-[16px] font-semibold text-ink">{booking.pickupSlot}</p>
          </div>
        </div>

        {booking.items.length > 0 && (
          <>
            <div className="h-px bg-border" />
            <div>
              <p className="text-[12px] font-semibold text-muted uppercase tracking-wide mb-2">Items</p>
              <div className="flex flex-wrap gap-1.5">
                {booking.items.map((item) => (
                  <span
                    key={item}
                    className="px-2.5 py-1 bg-brand-50 text-brand-700 text-[12px] font-semibold rounded-full border border-brand-100"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </>
        )}
      </div>

      {/* Reset CTA */}
      <div
        className="w-full max-w-sm"
        style={{
          animation: visible ? 'slide-up-enter 0.5s ease-out 0.7s both' : undefined,
        }}
      >
        <button
          type="button"
          onClick={onReset}
          className="btn-secondary flex items-center justify-center gap-2"
        >
          <RefreshCw className="w-4 h-4" />
          Book another pickup
        </button>
      </div>

      {/* Footer note */}
      <p
        className="mt-6 text-[13px] text-muted text-center"
        style={{
          animation: visible ? 'slide-up-enter 0.5s ease-out 0.8s both' : undefined,
        }}
      >
        Questions? Text us at <span className="font-semibold text-ink">(650) 555-0199</span>
      </p>
    </div>
  )
}
