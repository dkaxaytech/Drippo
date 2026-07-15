import { partnerActivity } from '@/lib/mock/partnerships'
import { cn } from '@/lib/utils'

const toneStyles = {
  success: 'bg-[#84cc16]',
  info: 'bg-sky-500',
  warning: 'bg-amber-400',
} as const

export function PartnerActivityTimeline() {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-card">
      <h3 className="mb-4 text-base font-bold text-slate-900">
        Activity Timeline
      </h3>

      <ul className="space-y-0">
        {partnerActivity.map((item, index) => (
          <li key={item.id} className="flex gap-3">
            <div className="flex flex-col items-center pt-1">
              <span
                className={cn(
                  'size-2.5 shrink-0 rounded-full',
                  toneStyles[item.tone],
                )}
              />
              {index !== partnerActivity.length - 1 && (
                <span className="mt-1 w-px flex-1 bg-slate-200" />
              )}
            </div>
            <div
              className={cn(
                'min-w-0 flex-1 pb-4',
                index === partnerActivity.length - 1 && 'pb-0',
              )}
            >
              <div className="flex items-start justify-between gap-3">
                <p className="text-sm font-medium text-slate-900">{item.title}</p>
                <span className="shrink-0 text-xs text-slate-400">{item.time}</span>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
