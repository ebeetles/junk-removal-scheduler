interface ProgressBarProps {
  currentStep: number; // 1, 2, or 3
}

const STEPS = [
  { num: 1, label: 'You' },
  { num: 2, label: 'Items' },
  { num: 3, label: 'Schedule' },
]

export default function ProgressBar({ currentStep }: ProgressBarProps) {
  return (
    <div className="flex items-center gap-0 w-full px-2">
      {STEPS.map((step, idx) => {
        const isCompleted = currentStep > step.num
        const isActive = currentStep === step.num
        const isLast = idx === STEPS.length - 1

        return (
          <div key={step.num} className="flex items-center flex-1">
            {/* Step node */}
            <div className="flex flex-col items-center gap-1 relative">
              <div
                className={`
                  w-8 h-8 rounded-full flex items-center justify-center
                  text-[13px] font-bold transition-all duration-300
                  ${isCompleted
                    ? 'bg-brand-500 text-white'
                    : isActive
                    ? 'bg-ink text-white ring-4 ring-ink/10'
                    : 'bg-border text-muted'
                  }
                `}
              >
                {isCompleted ? (
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path
                      d="M2.5 7L5.5 10L11.5 4"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                ) : (
                  step.num
                )}
              </div>
              <span
                className={`text-[11px] font-medium tracking-wide absolute -bottom-5 whitespace-nowrap
                  ${isActive ? 'text-ink' : isCompleted ? 'text-brand-500' : 'text-muted'}
                `}
              >
                {step.label}
              </span>
            </div>

            {/* Connector line */}
            {!isLast && (
              <div className="flex-1 h-[2px] mx-1.5 rounded-full overflow-hidden bg-border">
                <div
                  className="h-full bg-brand-500 transition-all duration-500 ease-out rounded-full"
                  style={{ width: isCompleted ? '100%' : '0%' }}
                />
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
