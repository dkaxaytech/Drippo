import { Activity } from 'lucide-react'

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { hubFilterTabs } from '@/lib/mock/live-hub'
import { cn } from '@/lib/utils'

type LiveHubFiltersProps = {
  activeTab: (typeof hubFilterTabs)[number]
  onTabChange: (tab: (typeof hubFilterTabs)[number]) => void
}

export function LiveHubFilters({ activeTab, onTabChange }: LiveHubFiltersProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-wrap items-center gap-2.5">
        <Select defaultValue="ramanathapuram">
          <SelectTrigger className="h-9 w-[160px] rounded-xl border-slate-200 bg-white shadow-sm">
            <SelectValue placeholder="District" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ramanathapuram">Ramanathapuram</SelectItem>
            <SelectItem value="madurai">Madurai</SelectItem>
            <SelectItem value="trichy">Trichy</SelectItem>
          </SelectContent>
        </Select>

        <div className="inline-flex items-center rounded-full border border-slate-200 bg-white p-1 shadow-sm">
          {hubFilterTabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => onTabChange(tab)}
              className={cn(
                'rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors',
                activeTab === tab
                  ? 'bg-[#84cc16] text-white shadow-sm'
                  : 'text-slate-500 hover:text-slate-800',
              )}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#65a30d]">
        <Activity className="size-4" />
        Live — Updated just now
      </div>
    </div>
  )
}
