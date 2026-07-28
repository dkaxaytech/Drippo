import { ArrowLeft, Download, Pencil } from 'lucide-react'
import { Link } from 'react-router-dom'

import { Button } from '@/components/ui/button'
import { ROUTES } from '@/lib/constants'
import type { MapHub } from '@/lib/mock/live-hub'

type HubPageHeaderProps = {
  hub: MapHub
}

export function HubPageHeader({ hub }: HubPageHeaderProps) {
  const hubTypeLabel = hub.type === 'main' ? 'Main Hub' : 'Mini Hub'

  return (
    <div className="space-y-4">
      <nav className="text-sm text-slate-500">
        <Link
          to={ROUTES.liveHubMap}
          className="transition-colors hover:text-slate-700"
        >
          Live Hub Map & Performance
        </Link>
        <span className="mx-1.5 text-slate-400">›</span>
        <span className="font-semibold text-slate-900">{hub.name}</span>
      </nav>

      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex items-start gap-3">
          <Button
            variant="outline"
            size="icon"
            className="mt-0.5 size-10 shrink-0 rounded-xl border-slate-200 bg-white shadow-sm"
            asChild
          >
            <Link to={ROUTES.liveHubMap} aria-label="Go back">
              <ArrowLeft className="size-4" />
            </Link>
          </Button>

          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 lg:text-[28px]">
              {hub.name}
            </h2>
            <div className="mt-1.5 flex flex-wrap items-center gap-2 text-sm text-slate-500">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#65a30d]">
                <span className="size-2 rounded-full bg-[#84cc16]" />
                LIVE
              </span>
              <span>
                Hub ID: {hub.code} · {hubTypeLabel} · {hub.district}
              </span>
            </div>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <Button
            variant="outline"
            className="h-10 rounded-full border-slate-200 bg-white px-4 shadow-sm"
          >
            <Download className="size-4" />
            Export
          </Button>
          <Button className="h-10 rounded-full bg-[#84cc16] px-4 text-white hover:bg-[#65a30d]">
            <Pencil className="size-4" />
            Actions
          </Button>
        </div>
      </div>
    </div>
  )
}
