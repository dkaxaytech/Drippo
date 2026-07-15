import { TrendingDown, TrendingUp, type LucideIcon } from 'lucide-react'

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { cn } from '@/lib/utils'

type StatCardProps = {
  title: string
  value: string | number
  change?: {
    value: number
    label?: string
  }
  icon?: LucideIcon
  className?: string
}

export function StatCard({
  title,
  value,
  change,
  icon: Icon,
  className,
}: StatCardProps) {
  const isPositive = change ? change.value >= 0 : undefined

  return (
    <Card className={className}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        {Icon && (
          <div className="rounded-lg bg-primary/10 p-2">
            <Icon className="size-4 text-foreground" />
          </div>
        )}
      </CardHeader>
      <CardContent>
        <p className="text-3xl font-bold tabular-nums tracking-tight text-foreground">
          {value}
        </p>

        {change && (
          <div className="mt-2 flex items-center gap-1.5 text-sm">
            {isPositive ? (
              <TrendingUp className="size-4 text-success" />
            ) : (
              <TrendingDown className="size-4 text-destructive" />
            )}
            <span
              className={cn(
                'font-medium',
                isPositive ? 'text-success' : 'text-destructive',
              )}
            >
              {isPositive ? '+' : ''}
              {change.value}%
            </span>
            {change.label && (
              <span className="text-muted-foreground">{change.label}</span>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
