import type { PartnerMetric } from '@/lib/mock/partnerships'
import { cn } from '@/lib/utils'

type PartnerMetricCardProps = {
  metric: PartnerMetric
}

export function PartnerMetricCard({ metric }: PartnerMetricCardProps) {
  const Icon = metric.icon

  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-card">
      <div
        className={cn(
          'mb-3 flex size-9 items-center justify-center rounded-xl',
          metric.iconBg,
        )}
      >
        <Icon className={cn('size-4', metric.iconColor)} />
      </div>
      <p
        className={cn(
          'text-2xl font-bold tracking-tight tabular-nums',
          metric.valueColor,
        )}
      >
        {metric.value}
      </p>
      <p className="mt-1 text-xs font-medium text-slate-500">{metric.label}</p>
    </div>
  )
}
