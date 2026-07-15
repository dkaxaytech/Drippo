import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
} from 'recharts'

import { analyticsTrend } from '@/lib/mock/analytics'

function ChartTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean
  payload?: Array<{ value: number; dataKey: string }>
  label?: string
}) {
  if (!active || !payload?.length) {
    return null
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white px-3 py-2 shadow-elevated">
      <p className="mb-1 text-xs text-slate-500">{label}</p>
      {payload.map((entry) => (
        <p
          key={entry.dataKey}
          className="text-sm font-semibold tabular-nums text-slate-900"
        >
          {entry.dataKey === 'revenue'
            ? `₹${entry.value}L`
            : `${entry.value}K orders`}
        </p>
      ))}
    </div>
  )
}

export function AnalyticsTrendChart() {
  return (
    <div>
      <h3 className="mb-4 text-base font-bold text-slate-900">
        Revenue & Orders Trend
      </h3>

      <div className="h-[240px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={analyticsTrend}
            margin={{ top: 8, right: 8, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id="analyticsRevenueFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#84cc16" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#84cc16" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid
              stroke="#e2e8f0"
              strokeDasharray="4 4"
              vertical={false}
            />
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#94a3b8', fontSize: 12 }}
              dy={8}
            />
            <Tooltip content={<ChartTooltip />} />
            <Area
              type="monotone"
              dataKey="orders"
              stroke="#38bdf8"
              strokeWidth={1.5}
              fill="transparent"
              dot={false}
            />
            <Area
              type="monotone"
              dataKey="revenue"
              stroke="#84cc16"
              strokeWidth={2.5}
              fill="url(#analyticsRevenueFill)"
              activeDot={{
                r: 5,
                fill: '#84cc16',
                stroke: '#fff',
                strokeWidth: 2,
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
