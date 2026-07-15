import { useState } from 'react'

import { Switch } from '@/components/ui/switch'
import { notificationSettings } from '@/lib/mock/settings'
import { cn } from '@/lib/utils'

export function NotificationsPanel() {
  const [enabledMap, setEnabledMap] = useState(() =>
    Object.fromEntries(
      notificationSettings.map((item) => [item.id, item.enabled]),
    ),
  )

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold tracking-tight text-slate-900">
        Notification Settings
      </h2>

      <div className="rounded-2xl border border-slate-100 bg-white shadow-card">
        {notificationSettings.map((item, index) => (
          <div
            key={item.id}
            className={cn(
              'flex items-center justify-between gap-4 px-5 py-4',
              index !== notificationSettings.length - 1 &&
                'border-b border-slate-100',
            )}
          >
            <div className="min-w-0">
              <p className="text-sm font-semibold text-slate-900">{item.title}</p>
              <p className="mt-0.5 text-xs text-slate-400">{item.channels}</p>
            </div>

            <Switch
              checked={enabledMap[item.id] ?? false}
              onCheckedChange={(checked) =>
                setEnabledMap((current) => ({
                  ...current,
                  [item.id]: checked,
                }))
              }
              className="data-[state=checked]:bg-[#84cc16]"
              aria-label={item.title}
            />
          </div>
        ))}
      </div>
    </div>
  )
}
