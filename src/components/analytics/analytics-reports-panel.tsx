import { Download } from 'lucide-react'
import { useState } from 'react'

import { AnalyticsCategoriesChart } from '@/components/analytics/analytics-categories-chart'
import { AnalyticsTrendChart } from '@/components/analytics/analytics-trend-chart'
import { Button } from '@/components/ui/button'
import { analyticsTabs } from '@/lib/mock/analytics'
import { cn } from '@/lib/utils'

const exportFormats = ['PDF', 'Excel', 'CSV'] as const

export function AnalyticsReportsPanel() {
  const [activeTab, setActiveTab] = useState<string>(analyticsTabs[0])

  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-card">
      <div className="mb-5 flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <div className="flex flex-wrap gap-1 border-b border-slate-100">
          {analyticsTabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={cn(
                '-mb-px border-b-2 px-3 py-2 text-sm font-medium transition-colors',
                activeTab === tab
                  ? 'border-[#84cc16] text-[#4d7c0f]'
                  : 'border-transparent text-slate-500 hover:text-slate-800',
              )}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {exportFormats.map((format) => (
            <Button
              key={format}
              variant="outline"
              size="sm"
              className="h-9 rounded-full border-slate-200 bg-white shadow-sm"
            >
              <Download className="size-3.5" />
              {format}
            </Button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <AnalyticsTrendChart />
        </div>
        <div className="lg:col-span-2">
          <AnalyticsCategoriesChart />
        </div>
      </div>
    </div>
  )
}
