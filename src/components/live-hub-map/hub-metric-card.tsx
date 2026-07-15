import type { HubMetric } from '@/lib/mock/live-hub'
import { cn } from '@/lib/utils'

type HubMetricCardProps = {
  metric: HubMetric
}

export function HubMetricCard({ metric }: HubMetricCardProps) {
  const Icon = metric.icon

  return (
    <div className="relative rounded-2xl border border-slate-100 bg-white p-4 shadow-card">
      {metric.live && (
        <span className="absolute top-3 right-3 size-2 rounded-full bg-[#84cc16]" />
      )}
      <div
        className={cn(
          'mb-3 flex size-9 items-center justify-center rounded-xl',
          metric.iconBg,
        )}
      >
        <Icon className={cn('size-4', metric.iconColor)} />
      </div>
      <p className={cn('text-2xl font-bold tracking-tight tabular-nums', metric.valueColor)}>
        {metric.value}
      </p>
      <p className="mt-1 text-xs font-medium text-slate-500">{metric.label}</p>
    </div>
  )
}
