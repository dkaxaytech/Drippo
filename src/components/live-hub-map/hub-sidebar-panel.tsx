import { Link } from 'react-router-dom'

import { ROUTES } from '@/lib/constants'
import {
  hubHealthColors,
  hubStatusColors,
  liveFeed,
  type MapHub,
} from '@/lib/mock/live-hub'
import { cn } from '@/lib/utils'

type HubSidebarPanelProps = {
  hubs: MapHub[]
}

export function HubSidebarPanel({ hubs }: HubSidebarPanelProps) {
  return (
    <aside className="rounded-2xl border border-slate-100 bg-white shadow-card">
      <section className="p-4">
        <h3 className="mb-3 text-base font-bold text-slate-900">Hub Status</h3>
        <ul className="space-y-2">
          {hubs.map((hub) => (
            <li key={hub.id}>
              <Link
                to={ROUTES.liveHubDetail(hub.id)}
                className={cn(
                  'flex items-center gap-3 rounded-xl bg-slate-50 px-3 py-2.5 transition-colors',
                  'hover:bg-lime-50/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#84cc16]',
                )}
              >
                <span
                  className="size-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: hubHealthColors[hub.health] }}
                  aria-hidden
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-slate-900">
                    {hub.name}
                  </p>
                  <p className="text-xs text-slate-500">
                    {hub.riders} riders · {hub.orders} orders
                  </p>
                </div>
                {hub.alertCount != null && hub.alertCount > 0 && (
                  <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                    {hub.alertCount}
                  </span>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <div className="mx-4 border-t border-slate-200" />

      <section className="p-4">
        <h3 className="mb-3 text-base font-bold text-slate-900">Live Feed</h3>
        <ul className="space-y-3">
          {liveFeed.map((item) => (
            <li key={item.id} className="flex items-start gap-3">
              <span
                className="mt-1.5 size-2.5 shrink-0 rounded-full"
                style={{ backgroundColor: hubStatusColors[item.tone] }}
                aria-hidden
              />
              <div className="min-w-0">
                <p className="text-sm font-semibold text-slate-900">
                  {item.title}
                </p>
                <p className="text-xs text-slate-500">
                  {item.location} · {item.time}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </aside>
  )
}
