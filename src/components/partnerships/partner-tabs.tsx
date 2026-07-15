import { useState } from 'react'

import { partnerTabs } from '@/lib/mock/partnerships'
import { cn } from '@/lib/utils'

export function PartnerTabs() {
  const [activeTab, setActiveTab] = useState<string>('Overview')

  return (
    <div className="border-b border-slate-200">
      <nav className="-mb-px flex gap-1 overflow-x-auto">
        {partnerTabs.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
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
