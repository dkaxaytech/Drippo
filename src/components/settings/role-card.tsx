import { Button } from '@/components/ui/button'
import type { RoleCard } from '@/lib/mock/settings'
import { cn } from '@/lib/utils'

type RoleCardProps = {
  role: RoleCard
}

export function RoleCardItem({ role }: RoleCardProps) {
  const Icon = role.icon

  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-card">
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-3">
          <div
            className={cn(
              'flex size-10 shrink-0 items-center justify-center rounded-xl',
              role.iconBg,
            )}
          >
            <Icon className={cn('size-5', role.iconColor)} />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-bold text-slate-900">{role.name}</p>
            <p className="mt-0.5 text-xs text-slate-500">
              {role.members} members
            </p>
          </div>
        </div>

        <Button
          variant="outline"
          size="sm"
          className="h-8 shrink-0 rounded-full border-slate-200 px-3 text-xs font-semibold text-slate-600 shadow-sm"
        >
          Manage
        </Button>
      </div>

      <p className="mt-3 text-xs leading-relaxed text-slate-500">
        {role.description}
      </p>

      <div className="mt-3">
        <span
          className={cn(
            'inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold',
            role.badgeBg,
            role.badgeColor,
          )}
        >
          {role.badge}
        </span>
      </div>
    </div>
  )
}
