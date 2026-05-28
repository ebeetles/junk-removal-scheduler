import {
  Monitor,
  Armchair,
  Refrigerator,
  Bike,
  Shirt,
  Sofa,
  Package,
  ChevronRight,
  ChevronLeft,
  type LucideIcon,
} from 'lucide-react'
import type { FormData, ItemCategory } from '../../types'
import { ITEM_CATEGORIES } from '../../types'

interface Props {
  data: FormData
  update: <K extends keyof FormData>(key: K, value: FormData[K]) => void
  onNext: () => void
  onBack: () => void
}

const ICON_MAP: Record<string, LucideIcon> = {
  Monitor,
  Armchair,
  Refrigerator,
  Bike,
  Shirt,
  Sofa,
  Package,
}

export default function Step2Items({ data, update, onNext, onBack }: Props) {
  function toggleItem(label: ItemCategory) {
    const current = data.items
    const next = current.includes(label)
      ? current.filter((i) => i !== label)
      : [...current, label]
    update('items', next)
  }

  return (
    <div className="space-y-6 pb-8">
      {/* Optional badge */}
      <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-amber-50 border border-amber-200 rounded-full">
        <span className="w-1.5 h-1.5 rounded-full bg-amber-400 inline-block" />
        <span className="text-[12px] font-semibold text-amber-700 tracking-wide">Optional — but helpful</span>
      </div>

      {/* Category grid */}
      <div>
        <p className="text-[13px] font-semibold text-muted uppercase tracking-wider mb-3">
          Select everything that applies
        </p>
        <div className="grid grid-cols-2 gap-3">
          {ITEM_CATEGORIES.map(({ label, icon }) => {
            const Icon = ICON_MAP[icon] ?? Package
            const isSelected = data.items.includes(label)
            return (
              <button
                key={label}
                type="button"
                onClick={() => toggleItem(label)}
                className={`category-card ${isSelected ? 'selected' : ''}`}
              >
                <div
                  className={`w-11 h-11 rounded-2xl flex items-center justify-center transition-colors duration-200
                    ${isSelected ? 'bg-brand-500 text-white' : 'bg-canvas text-muted'}`}
                >
                  <Icon className="w-5 h-5" strokeWidth={1.8} />
                </div>
                <span
                  className={`text-[14px] font-semibold leading-tight
                    ${isSelected ? 'text-brand-700' : 'text-ink'}`}
                >
                  {label}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Notes */}
      <div>
        <p className="text-[13px] font-semibold text-muted uppercase tracking-wider mb-3">
          Specific items or notes
        </p>
        <div className="float-label-group">
          <textarea
            id="notes"
            rows={3}
            placeholder="Specific items or notes"
            value={data.notes}
            onChange={(e) => update('notes', e.target.value)}
            className="float-label-textarea"
          />
          <label htmlFor="notes" className="float-label">
            e.g. "One 27" monitor, stand included"
          </label>
        </div>
      </div>

      {/* CTAs */}
      <div className="space-y-3 pt-2">
        <button type="button" onClick={onNext} className="btn-primary">
          <span className="flex items-center justify-center gap-2">
            {data.items.length > 0 ? `Continue with ${data.items.length} item${data.items.length > 1 ? 's' : ''}` : 'Continue'}
            <ChevronRight className="w-5 h-5" />
          </span>
        </button>
        <button type="button" onClick={onBack} className="btn-ghost w-full justify-center">
          <ChevronLeft className="w-4 h-4" />
          Back
        </button>
      </div>
    </div>
  )
}
