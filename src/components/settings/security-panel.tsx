import { securitySettings } from '@/lib/mock/settings'
import { cn } from '@/lib/utils'

export function SecurityPanel() {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold tracking-tight text-slate-900">
        Security Settings
      </h2>

      <div className="space-y-3">
        {securitySettings.map((item) => {
          const enabled = item.status === 'Enabled'

          return (
            <div
              key={item.id}
              className="flex items-center justify-between gap-4 rounded-2xl border border-slate-100 bg-white px-5 py-4 shadow-card"
            >
              <div className="min-w-0">
                <p className="text-sm font-semibold text-slate-900">
                  {item.title}
                </p>
                <p className="mt-0.5 text-xs text-slate-400">
                  {item.description}
                </p>
              </div>

              <span
                className={cn(
                  'shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold',
                  enabled
                    ? 'bg-lime-50 text-[#4d7c0f]'
                    : 'bg-slate-100 text-slate-500',
                )}
              >
                {item.status}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
