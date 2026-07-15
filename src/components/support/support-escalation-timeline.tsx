import { Check } from 'lucide-react'

import { escalationTimeline } from '@/lib/mock/support'
import { cn } from '@/lib/utils'

export function SupportEscalationTimeline() {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-card">
      <h3 className="mb-5 text-base font-bold text-slate-900">
        Escalation Timeline
      </h3>

      <ul>
        {escalationTimeline.map((step, index) => (
          <li key={step.id} className="flex gap-3">
            <div className="flex flex-col items-center">
              <span
                className={cn(
                  'flex size-6 shrink-0 items-center justify-center rounded-full',
                  step.status === 'done' && 'bg-[#84cc16] text-white',
                  step.status === 'current' && 'bg-amber-400',
                  step.status === 'pending' &&
                    'border-2 border-slate-200 bg-white',
                )}
              >
                {step.status === 'done' && <Check className="size-3.5" />}
                {step.status === 'current' && (
                  <span className="size-2 rounded-full bg-white" />
                )}
              </span>
              {index !== escalationTimeline.length - 1 && (
                <span
                  className={cn(
                    'my-1 w-px flex-1 min-h-6',
                    step.status === 'done' ? 'bg-[#84cc16]/50' : 'bg-slate-200',
                  )}
                />
              )}
            </div>

            <div
              className={cn(
                'flex min-w-0 flex-1 items-start justify-between gap-3 pb-5',
                index === escalationTimeline.length - 1 && 'pb-0',
              )}
            >
              <p
                className={cn(
                  'text-sm font-semibold',
                  step.status === 'pending'
                    ? 'text-slate-400'
                    : 'text-slate-900',
                )}
              >
                {step.title}
              </p>
              <span
                className={cn(
                  'shrink-0 text-xs',
                  step.status === 'pending'
                    ? 'text-slate-400'
                    : 'text-slate-500',
                )}
              >
                {step.time}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
