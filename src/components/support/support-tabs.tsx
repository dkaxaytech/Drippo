import type { SupportTab } from '@/lib/mock/support'
import { supportTabs } from '@/lib/mock/support'
import { cn } from '@/lib/utils'

type SupportTabsProps = {
  activeTab: SupportTab
  onTabChange: (tab: SupportTab) => void
}

export function SupportTabs({ activeTab, onTabChange }: SupportTabsProps) {
  return (
    <div className="border-b border-slate-200">
      <nav className="-mb-px flex gap-1 overflow-x-auto">
        {supportTabs.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => onTabChange(tab)}
            className={cn(
              'shrink-0 border-b-2 px-4 py-3 text-sm font-medium transition-colors',
              activeTab === tab
                ? 'border-[#84cc16] text-slate-900'
                : 'border-transparent text-slate-500 hover:border-slate-200 hover:text-slate-700',
            )}
          >
            {tab}
          </button>
        ))}
      </nav>
    </div>
  )
}
