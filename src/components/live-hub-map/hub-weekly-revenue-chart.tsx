import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

import {
  hubWeeklyRevenue as defaultWeeklyRevenue,
  type WeeklyRevenuePoint,
} from '@/lib/mock/live-hub'

function ChartTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean
  payload?: Array<{ value: number }>
  label?: string
}) {
  if (!active || !payload?.length) {
    return null
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white px-3 py-2 shadow-elevated">
      <p className="text-xs text-slate-500">{label}</p>
      <p className="text-sm font-semibold tabular-nums text-slate-900">
        ₹{payload[0].value.toLocaleString('en-IN')}
      </p>
    </div>
  )
}

type HubWeeklyRevenueChartProps = {
  data?: WeeklyRevenuePoint[]
}

export function HubWeeklyRevenueChart({
  data = defaultWeeklyRevenue,
}: HubWeeklyRevenueChartProps) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-card">
      <h3 className="mb-4 text-base font-bold text-slate-900">
        Weekly Revenue Trend
      </h3>

      <div className="h-[220px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 8, right: 8, left: -20, bottom: 0 }}
            barSize={32}
          >
            <CartesianGrid
              stroke="#e2e8f0"
              strokeDasharray="4 4"
              vertical={false}
            />
            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#94a3b8', fontSize: 12 }}
              dy={8}
            />
            <YAxis hide />
            <Tooltip content={<ChartTooltip />} />
            <Bar dataKey="revenue" fill="#84cc16" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
