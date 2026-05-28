import { useState, useEffect, useCallback } from 'react'
import {
  CheckCircle2,
  Circle,
  Trash2,
  RefreshCw,
  ArrowUpDown,
  Phone,
  MapPin,
  Clock,
  Package,
  ChevronDown,
  ChevronUp,
} from 'lucide-react'
import type { Booking } from '../types'
import { getBookings, updateBooking, deleteBooking, clearAllBookings } from '../lib/storage'

type SortKey = 'pickupDate' | 'name' | 'dorm' | 'completed'
type SortDir = 'asc' | 'desc'

function formatDate(iso: string) {
  if (!iso) return '—'
  return new Date(iso + 'T12:00:00').toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  })
}

export default function AdminDashboard() {
  const [bookings, setBookings] = useState<Booking[]>([])
  const [sortKey, setSortKey] = useState<SortKey>('pickupDate')
  const [sortDir, setSortDir] = useState<SortDir>('asc')
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [confirmClear, setConfirmClear] = useState(false)

  const load = useCallback(() => {
    setBookings(getBookings())
  }, [])

  useEffect(() => {
    load()
  }, [load])

  function handleSort(key: SortKey) {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortKey(key)
      setSortDir('asc')
    }
  }

  function toggleComplete(id: string, current: boolean) {
    updateBooking(id, { completed: !current })
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, completed: !current } : b))
    )
  }

  function handleDelete(id: string) {
    deleteBooking(id)
    setBookings((prev) => prev.filter((b) => b.id !== id))
    if (expandedId === id) setExpandedId(null)
  }

  function handleClearAll() {
    if (!confirmClear) {
      setConfirmClear(true)
      return
    }
    clearAllBookings()
    setBookings([])
    setConfirmClear(false)
  }

  const sorted = [...bookings].sort((a, b) => {
    let cmp = 0
    if (sortKey === 'pickupDate') {
      cmp = `${a.pickupDate} ${a.pickupSlot}`.localeCompare(`${b.pickupDate} ${b.pickupSlot}`)
    } else if (sortKey === 'name') {
      cmp = a.name.localeCompare(b.name)
    } else if (sortKey === 'dorm') {
      cmp = a.dorm.localeCompare(b.dorm)
    } else if (sortKey === 'completed') {
      cmp = Number(a.completed) - Number(b.completed)
    }
    return sortDir === 'asc' ? cmp : -cmp
  })

  const pending = bookings.filter((b) => !b.completed).length
  const done = bookings.filter((b) => b.completed).length

  function SortIcon({ field }: { field: SortKey }) {
    if (sortKey !== field) return <ArrowUpDown className="w-3 h-3 opacity-40" />
    return sortDir === 'asc'
      ? <ChevronUp className="w-3 h-3 text-brand-500" />
      : <ChevronDown className="w-3 h-3 text-brand-500" />
  }

  return (
    <div className="min-h-dvh bg-canvas pt-safe pb-safe">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-canvas/90 backdrop-blur-md border-b border-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-0.5">
              <span className="text-[11px] font-bold tracking-widest uppercase text-brand-500">MoveOut Panic</span>
              <span className="text-[11px] px-2 py-0.5 bg-amber-100 text-amber-700 font-bold rounded-full tracking-wide">
                ADMIN
              </span>
            </div>
            <h1 className="text-[20px] font-extrabold text-ink tracking-tight">Pickup Dashboard</h1>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={load}
              className="btn-ghost p-2.5"
              title="Refresh"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
            {bookings.length > 0 && (
              <button
                onClick={handleClearAll}
                onBlur={() => setConfirmClear(false)}
                className={`btn-ghost p-2.5 ${confirmClear ? 'text-red-500 hover:text-red-600' : ''}`}
                title={confirmClear ? 'Click again to confirm' : 'Clear all bookings'}
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
        {/* Stats */}
        {bookings.length > 0 && (
          <div className="grid grid-cols-3 gap-3 mb-6">
            {[
              { label: 'Total', value: bookings.length, color: 'text-ink' },
              { label: 'Pending', value: pending, color: 'text-amber-600' },
              { label: 'Done', value: done, color: 'text-green-600' },
            ].map(({ label, value, color }) => (
              <div key={label} className="bg-surface rounded-2xl border border-border p-4 text-center">
                <p className={`text-[28px] font-extrabold ${color}`}>{value}</p>
                <p className="text-[12px] font-semibold text-muted uppercase tracking-wide">{label}</p>
              </div>
            ))}
          </div>
        )}

        {/* Sort bar */}
        {bookings.length > 0 && (
          <div className="flex items-center gap-2 mb-4 overflow-x-auto scrollbar-hide pb-1">
            <span className="text-[12px] font-semibold text-muted shrink-0">Sort:</span>
            {(
              [
                { key: 'pickupDate', label: 'Date/Time' },
                { key: 'name', label: 'Name' },
                { key: 'dorm', label: 'Dorm' },
                { key: 'completed', label: 'Status' },
              ] as { key: SortKey; label: string }[]
            ).map(({ key, label }) => (
              <button
                key={key}
                onClick={() => handleSort(key)}
                className={`pill-btn shrink-0 gap-1 py-1.5 text-[13px] ${sortKey === key ? 'selected' : ''}`}
              >
                {label}
                <SortIcon field={key} />
              </button>
            ))}
          </div>
        )}

        {/* Empty state */}
        {bookings.length === 0 && (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-20 h-20 rounded-3xl bg-surface border border-border flex items-center justify-center mb-5">
              <Package className="w-9 h-9 text-muted/40" />
            </div>
            <h2 className="text-[20px] font-bold text-ink mb-2">No pickups yet</h2>
            <p className="text-muted text-[15px] max-w-[240px] leading-relaxed">
              Bookings submitted through the form will appear here.
            </p>
            <a
              href="/"
              className="mt-6 inline-flex items-center gap-2 px-5 py-3 bg-ink text-white rounded-2xl text-[15px] font-semibold"
            >
              Go to booking form
            </a>
          </div>
        )}

        {/* Booking list */}
        {sorted.length > 0 && (
          <div className="space-y-3">
            {sorted.map((booking) => {
              const isExpanded = expandedId === booking.id
              return (
                <div
                  key={booking.id}
                  className={`bg-surface rounded-2xl border transition-all duration-200
                    ${booking.completed
                      ? 'border-green-200 opacity-70'
                      : 'border-border shadow-card'
                    }
                  `}
                >
                  {/* Row header */}
                  <div
                    className="flex items-center gap-3 p-4 cursor-pointer"
                    onClick={() => setExpandedId(isExpanded ? null : booking.id)}
                  >
                    {/* Complete toggle */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        toggleComplete(booking.id, booking.completed)
                      }}
                      className="shrink-0 transition-transform active:scale-90"
                      title={booking.completed ? 'Mark incomplete' : 'Mark complete'}
                    >
                      {booking.completed ? (
                        <CheckCircle2 className="w-6 h-6 text-green-500" />
                      ) : (
                        <Circle className="w-6 h-6 text-border hover:text-brand-500 transition-colors" />
                      )}
                    </button>

                    {/* Main info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p
                          className={`text-[16px] font-bold truncate
                            ${booking.completed ? 'line-through text-muted' : 'text-ink'}`}
                        >
                          {booking.name}
                        </p>
                        {booking.completed && (
                          <span className="text-[11px] px-2 py-0.5 bg-green-100 text-green-700 font-bold rounded-full tracking-wide shrink-0">
                            Done
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-3 mt-0.5 flex-wrap">
                        <span className="flex items-center gap-1 text-[13px] text-muted">
                          <MapPin className="w-3 h-3" />
                          {booking.dorm} · Rm {booking.room}
                        </span>
                        <span className="flex items-center gap-1 text-[13px] text-muted">
                          <Clock className="w-3 h-3" />
                          {formatDate(booking.pickupDate)} · {booking.pickupSlot}
                        </span>
                      </div>
                    </div>

                    {/* Expand chevron */}
                    <div className="shrink-0 text-muted">
                      {isExpanded
                        ? <ChevronUp className="w-4 h-4" />
                        : <ChevronDown className="w-4 h-4" />
                      }
                    </div>
                  </div>

                  {/* Expanded details */}
                  {isExpanded && (
                    <div className="px-4 pb-4 border-t border-border pt-3 space-y-3 animate-fade-in">
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <p className="text-[11px] font-semibold text-muted uppercase tracking-wide mb-1">Phone</p>
                          <a
                            href={`tel:${booking.phone.replace(/\D/g, '')}`}
                            className="flex items-center gap-1.5 text-[14px] font-medium text-brand-500"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <Phone className="w-3.5 h-3.5" />
                            {booking.phone}
                          </a>
                        </div>
                        <div>
                          <p className="text-[11px] font-semibold text-muted uppercase tracking-wide mb-1">Booked At</p>
                          <p className="text-[14px] font-medium text-ink">
                            {new Date(booking.createdAt).toLocaleString('en-US', {
                              month: 'short',
                              day: 'numeric',
                              hour: 'numeric',
                              minute: '2-digit',
                            })}
                          </p>
                        </div>
                      </div>

                      {booking.items.length > 0 && (
                        <div>
                          <p className="text-[11px] font-semibold text-muted uppercase tracking-wide mb-1.5">Items</p>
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
                      )}

                      {booking.notes && (
                        <div>
                          <p className="text-[11px] font-semibold text-muted uppercase tracking-wide mb-1">Notes</p>
                          <p className="text-[14px] text-ink bg-canvas rounded-xl p-3 border border-border leading-relaxed">
                            {booking.notes}
                          </p>
                        </div>
                      )}

                      {/* Row actions */}
                      <div className="flex gap-2 pt-1">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation()
                            toggleComplete(booking.id, booking.completed)
                          }}
                          className={`flex-1 py-2.5 rounded-xl text-[13px] font-semibold transition-colors
                            ${booking.completed
                              ? 'bg-canvas border border-border text-muted hover:text-ink'
                              : 'bg-green-500 text-white hover:bg-green-600'
                            }`}
                        >
                          {booking.completed ? 'Mark Incomplete' : 'Mark Complete'}
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation()
                            handleDelete(booking.id)
                          }}
                          className="py-2.5 px-4 rounded-xl text-[13px] font-semibold text-red-500 border border-red-200 hover:bg-red-50 transition-colors"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        )}

        {confirmClear && (
          <p className="text-center text-[13px] text-red-500 font-medium mt-4 animate-fade-in">
            Click the trash icon again to confirm — this cannot be undone.
          </p>
        )}
      </div>
    </div>
  )
}
