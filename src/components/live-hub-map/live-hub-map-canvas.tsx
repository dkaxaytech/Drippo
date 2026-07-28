import { Link } from 'react-router-dom'

import {
  hubStatusColors,
  mapActivityDots,
  mapLegend,
  type MapHub,
} from '@/lib/mock/live-hub'
import { ROUTES } from '@/lib/constants'
import { cn } from '@/lib/utils'

type LiveHubMapCanvasProps = {
  hubs: MapHub[]
}

function HubPin({ hub }: { hub: MapHub }) {
  const color = hubStatusColors[hub.tone]

  return (
    <Link
      to={ROUTES.liveHubDetail(hub.id)}
      className="absolute z-10 -translate-x-1/2 -translate-y-full transition-transform hover:z-30 hover:scale-105 focus-visible:z-30 focus-visible:outline-none"
      style={{ left: `${hub.x}%`, top: `${hub.y}%` }}
      aria-label={`View ${hub.name}`}
    >
      <div className="flex flex-col items-center">
        <span className="mb-1.5 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-800 shadow-sm">
          {hub.shortName}
        </span>
        <svg
          width="28"
          height="36"
          viewBox="0 0 28 36"
          fill="none"
          aria-hidden
          className="drop-shadow-md"
        >
          <path
            d="M14 0C6.268 0 0 6.268 0 14c0 10.5 14 22 14 22s14-11.5 14-22C28 6.268 21.732 0 14 0z"
            fill={color}
          />
          <circle cx="14" cy="13" r="5" fill="white" />
        </svg>
      </div>
    </Link>
  )
}

export function LiveHubMapCanvas({ hubs }: LiveHubMapCanvasProps) {
  return (
    <div className="relative h-[min(72vh,720px)] min-h-[480px] overflow-hidden rounded-2xl border border-lime-100 bg-[#f7fee7] bg-[linear-gradient(to_right,#d9f99d_1px,transparent_1px),linear-gradient(to_bottom,#d9f99d_1px,transparent_1px)] bg-[size:28px_28px]">
      <div className="absolute top-4 left-4 z-20 rounded-xl border border-slate-200/80 bg-white px-3 py-1.5 text-sm font-semibold text-slate-800 shadow-sm">
        Ramanathapuram District — Live Map
      </div>

      {mapActivityDots.map((dot) => (
        <span
          key={dot.id}
          className="absolute z-[5] size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white shadow-sm"
          style={{
            left: `${dot.x}%`,
            top: `${dot.y}%`,
            backgroundColor: hubStatusColors[dot.tone],
          }}
          aria-hidden
        />
      ))}

      {hubs.map((hub) => (
        <HubPin key={hub.id} hub={hub} />
      ))}

      <div className="absolute bottom-4 left-4 z-20 w-[180px] rounded-2xl border border-slate-200 bg-white p-3.5 shadow-card">
        <p className="mb-2.5 text-sm font-bold text-slate-900">Map Legend</p>
        <ul className="space-y-2">
          {mapLegend.map((item) => (
            <li key={item.tone} className="flex items-center gap-2.5">
              <span
                className={cn('size-2.5 shrink-0 rounded-full')}
                style={{ backgroundColor: item.color }}
              />
              <span className="text-xs font-medium text-slate-600">
                {item.label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
