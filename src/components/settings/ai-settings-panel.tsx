import { useState } from 'react'

import { aiSettings } from '@/lib/mock/settings'
import { cn } from '@/lib/utils'

function accuracyColor(accuracy: number) {
  if (accuracy >= 94) {
    return 'text-[#65a30d]'
  }

  if (accuracy >= 90) {
    return 'text-[#84cc16]'
  }

  return 'text-lime-600'
}

export function AiSettingsPanel() {
  const [enabledMap, setEnabledMap] = useState(() =>
    Object.fromEntries(aiSettings.map((item) => [item.id, item.enabled])),
  )

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold tracking-tight text-slate-900">
        AI Settings
      </h2>

      <div className="grid gap-4 md:grid-cols-2">
        {aiSettings.map((item) => {
          const enabled = enabledMap[item.id] ?? false

          return (
            <div
              key={item.id}
              className="rounded-2xl border border-slate-100 bg-white p-5 shadow-card"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-sm font-bold text-slate-900">{item.title}</h3>
                <button
                  type="button"
                  onClick={() =>
                    setEnabledMap((current) => ({
                      ...current,
                      [item.id]: !enabled,
                    }))
                  }
                  className={cn(
                    'shrink-0 rounded-full px-3 py-1 text-[11px] font-bold tracking-wide text-white transition-colors',
                    enabled
                      ? 'bg-[#84cc16] hover:bg-[#65a30d]'
                      : 'bg-slate-300 hover:bg-slate-400',
                  )}
                  aria-pressed={enabled}
                  aria-label={`${item.title} ${enabled ? 'on' : 'off'}`}
                >
                  {enabled ? 'ON' : 'OFF'}
                </button>
              </div>

              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                {item.description}
              </p>

              <p
                className={cn(
                  'mt-3 text-xs font-semibold',
                  accuracyColor(item.accuracy),
                )}
              >
                Accuracy: {item.accuracy}%
              </p>
            </div>
          )
        })}
      </div>
    </div>
  )
}
