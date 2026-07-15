import { quickStats } from '@/lib/mock/dashboard'
import { cn } from '@/lib/utils'

export function QuickStats() {
  return (
    <div className="h-full rounded-2xl border border-slate-100 bg-white p-5 shadow-card">
      <h3 className="mb-4 text-base font-bold text-slate-900">Quick Stats</h3>
      <div className="grid grid-cols-2 gap-3">
        {quickStats.map((stat) => {
          const Icon = stat.icon

          return (
            <div
              key={stat.id}
              className="rounded-xl border border-slate-100 bg-slate-50/80 p-3"
            >
              <div
                className={cn(
                  'mb-2.5 flex size-8 items-center justify-center rounded-lg',
                  stat.iconBg,
                )}
              >
                <Icon className={cn('size-4', stat.iconColor)} />
              </div>
              <p className="text-lg font-bold tracking-tight text-slate-900 tabular-nums">
                {stat.value}
              </p>
              <p className="mt-0.5 text-xs text-slate-500">{stat.label}</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}
