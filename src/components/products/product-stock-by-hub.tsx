import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

import { stockByHub } from '@/lib/mock/products'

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
        {payload[0].value} units
      </p>
    </div>
  )
}

export function ProductStockByHub() {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-card">
      <h3 className="mb-4 text-base font-bold text-slate-900">Stock by Hub</h3>

      <div className="h-[220px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={stockByHub}
            layout="vertical"
            margin={{ top: 0, right: 16, left: 8, bottom: 0 }}
            barSize={14}
          >
            <CartesianGrid
              stroke="#e2e8f0"
              strokeDasharray="4 4"
              horizontal={false}
            />
            <XAxis type="number" hide />
            <YAxis
              type="category"
              dataKey="hub"
              axisLine={false}
              tickLine={false}
              width={100}
              tick={{ fill: '#64748b', fontSize: 12 }}
            />
            <Tooltip content={<ChartTooltip />} />
            <Bar dataKey="stock" fill="#84cc16" radius={[0, 6, 6, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
