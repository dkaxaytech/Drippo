import { TrendingDown, TrendingUp } from 'lucide-react'

import type { MetricCard as MetricCardType } from '@/lib/mock/dashboard'
import { cn } from '@/lib/utils'

const badgeStyles = {
  positive: 'bg-[#F0FBE0] text-[#65a30d]',
  warning: 'bg-[#F0FBE0] text-[#65a30d]',
  negative: 'bg-red-50 text-red-500',
  live: 'bg-[#F0FBE0] text-[#65a30d]',
} as const

type MetricCardProps = {
  metric: MetricCardType
}

export function MetricCard({ metric }: MetricCardProps) {
  const Icon = metric.icon
  const isNegative = metric.badgeTone === 'negative'
  const TrendIcon = isNegative ? TrendingDown : TrendingUp

  return (
    <div className="rounded-[10px] border border-slate-100 bg-white p-4 shadow-card">
      <div className="mb-3 flex items-start justify-between gap-2">
        <div
          className={cn(
            'flex size-9 items-center justify-center rounded-[10px]',
            metric.iconBg,
          )}
        >
          <Icon className={cn('size-4', metric.iconColor)} />
        </div>
        <span
          className={cn(
            'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold',
            badgeStyles[metric.badgeTone],
          )}
        >
          <TrendIcon className="size-3.5 shrink-0" strokeWidth={2.25} />
          {metric.badge}
        </span>
      </div>
      <p className="text-2xl font-bold tracking-tight text-slate-900 tabular-nums">
        {metric.value}
      </p>
      <p className="mt-1 text-xs font-medium text-slate-500">{metric.label}</p>
    </div>
  )
}
