import {
  hubActivity as defaultActivity,
  type ActivityItem,
} from '@/lib/mock/live-hub'
import { cn } from '@/lib/utils'

const toneStyles = {
  success: 'bg-lime-100 text-lime-600',
  warning: 'bg-amber-100 text-amber-600',
  info: 'bg-sky-100 text-sky-600',
} as const

type HubActivityTimelineProps = {
  items?: ActivityItem[]
}

export function HubActivityTimeline({
  items = defaultActivity,
}: HubActivityTimelineProps) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-card">
      <h3 className="mb-4 text-base font-bold text-slate-900">
        Activity Timeline
      </h3>

      <ul className="space-y-4">
        {items.map((item, index) => (
          <li key={item.id} className="flex gap-3">
            <div className="flex flex-col items-center">
              <span
                className={cn(
                  'flex size-8 shrink-0 items-center justify-center rounded-full text-xs font-bold',
                  toneStyles[item.tone],
                )}
              >
                {index + 1}
              </span>
              {index !== items.length - 1 && (
                <span className="mt-1 w-px flex-1 bg-slate-200" />
              )}
            </div>
            <div className="min-w-0 flex-1 pb-1">
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-semibold text-slate-900">
                  {item.title}
                </p>
                <span className="shrink-0 text-xs text-slate-400">
                  {item.time}
                </span>
              </div>
              <p className="mt-0.5 text-sm text-slate-500">{item.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
