import { ChevronRight } from 'lucide-react'

import {
  settingsNavItems,
  type SettingsNavId,
} from '@/lib/mock/settings'
import { cn } from '@/lib/utils'

type SettingsSidebarProps = {
  activeId: SettingsNavId
  onSelect: (id: SettingsNavId) => void
}

export function SettingsSidebar({ activeId, onSelect }: SettingsSidebarProps) {
  return (
    <aside className="w-full shrink-0 rounded-2xl border border-slate-100 bg-white p-3 shadow-card lg:w-[240px]">
      <nav className="space-y-1">
        {settingsNavItems.map((item) => {
          const Icon = item.icon
          const isActive = item.id === activeId

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelect(item.id)}
              className={cn(
                'relative flex w-full items-center gap-2.5 rounded-[10px] px-3 py-2.5 text-left text-sm font-medium transition-colors',
                isActive
                  ? 'bg-[#F0FBE0] text-[#84cc16]'
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800',
              )}
            >
              <Icon
                className={cn(
                  'size-4 shrink-0',
                  isActive ? 'text-[#84cc16]' : 'text-slate-400',
                )}
              />
              <span className="min-w-0 flex-1 truncate">{item.label}</span>
              {isActive && <ChevronRight className="size-4 shrink-0 text-[#84cc16]" />}
            </button>
          )
        })}
      </nav>
    </aside>
  )
}
