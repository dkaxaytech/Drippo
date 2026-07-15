import { demandHeatmap, heatmapDays } from '@/lib/mock/analytics'
import { cn } from '@/lib/utils'

const HEAT_STEPS = [
  { max: 99, className: 'bg-lime-50 text-slate-600' },
  { max: 149, className: 'bg-lime-100 text-slate-700' },
  { max: 199, className: 'bg-lime-200 text-slate-800' },
  { max: 249, className: 'bg-lime-300 text-slate-900' },
  { max: Infinity, className: 'bg-[#84cc16] text-white' },
]

function heatClass(value: number) {
  return HEAT_STEPS.find((step) => value <= step.max)?.className ?? ''
}

export function DemandHeatmap() {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-card">
      <h3 className="mb-4 text-base font-bold text-slate-900">
        Demand Heatmap – Orders by Hub & Day
      </h3>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] border-separate border-spacing-1.5">
          <thead>
            <tr>
              <th className="px-2 py-1.5 text-left text-xs font-semibold text-slate-400">
                Hub
              </th>
              {heatmapDays.map((day) => (
                <th
                  key={day}
                  className="px-2 py-1.5 text-center text-xs font-semibold text-slate-400"
                >
                  {day}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {demandHeatmap.map((row) => (
              <tr key={row.hub}>
                <td className="whitespace-nowrap px-2 py-1.5 text-sm font-medium text-slate-700">
                  {row.hub}
                </td>
                {row.values.map((value, index) => (
                  <td key={`${row.hub}-${index}`} className="p-0">
                    <div
                      className={cn(
                        'flex h-10 items-center justify-center rounded-lg text-xs font-semibold tabular-nums',
                        heatClass(value),
                      )}
                    >
                      {value}
                    </div>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex items-center gap-2">
        <span className="text-xs text-slate-400">Low</span>
        <div className="flex items-center gap-1">
          {['bg-lime-50', 'bg-lime-100', 'bg-lime-200', 'bg-lime-300', 'bg-[#84cc16]'].map(
            (color) => (
              <span
                key={color}
                className={cn('size-3 rounded-sm', color)}
              />
            ),
          )}
        </div>
        <span className="text-xs text-slate-400">High</span>
      </div>
    </div>
  )
}
