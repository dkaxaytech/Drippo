import { TrendingDown, TrendingUp, type LucideIcon } from 'lucide-react'

import { cn } from '@/lib/utils'

type FinanceMetricCardProps = {
  label: string
  value: string
  valueColor: string
  change: string
  changeTone: 'positive' | 'negative'
  icon: LucideIcon
  iconBg: string
  iconColor: string
}

export function FinanceMetricCard({
  label,
  value,
  valueColor,
  change,
  changeTone,
  icon: Icon,
  iconBg,
  iconColor,
}: FinanceMetricCardProps) {
  const TrendIcon = changeTone === 'positive' ? TrendingUp : TrendingDown

  return (
    <div className="rounded-[10px] border border-slate-100 bg-white p-4 shadow-card">
      <div className="mb-3 flex items-start justify-between">
        <div
          className={cn(
            'flex size-9 items-center justify-center rounded-[10px]',
            iconBg,
          )}
        >
          <Icon className={cn('size-4', iconColor)} />
        </div>
      </div>
      <p
        className={cn(
          'text-2xl font-bold tracking-tight tabular-nums',
          valueColor,
        )}
      >
        {value}
      </p>
      <p className="mt-1 text-xs font-medium text-slate-500">{label}</p>
      <div
        className={cn(
          'mt-2 inline-flex items-center gap-1 text-xs font-semibold',
          changeTone === 'positive' ? 'text-[#65a30d]' : 'text-red-500',
        )}
      >
        <TrendIcon className="size-3.5 shrink-0" strokeWidth={2.25} />
        {change}
      </div>
    </div>
  )
}
