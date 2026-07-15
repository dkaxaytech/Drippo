import { useState } from 'react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
} from 'recharts'

import { financeHubFilters, hubFinanceData } from '@/lib/mock/finance'
import { cn } from '@/lib/utils'

function ChartTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean
  payload?: Array<{ name: string; value: number; color: string }>
  label?: string
}) {
  if (!active || !payload?.length) {
    return null
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white px-3 py-2 shadow-elevated">
      <p className="mb-1.5 text-sm font-medium text-slate-900">{label}</p>
      <div className="space-y-1">
        {payload.map((entry) => (
          <div key={entry.name} className="flex items-center gap-2 text-sm">
            <span
              className="size-2 rounded-full"
              style={{ backgroundColor: entry.color }}
            />
            <span className="capitalize text-slate-500">{entry.name}</span>
            <span className="ml-auto font-semibold tabular-nums text-slate-900">
              ₹{entry.value}K
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export function HubFinanceChart() {
  const [filter, setFilter] = useState<string>('Overall')

  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-card">
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h3 className="text-base font-bold text-slate-900">
          Revenue vs Profit by Hub
        </h3>
        <div className="flex flex-wrap gap-1.5 rounded-full bg-slate-100 p-1">
          {financeHubFilters.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              className={cn(
                'rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors',
                filter === item
                  ? 'bg-[#84cc16] text-white shadow-sm'
                  : 'text-slate-500 hover:text-slate-700',
              )}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="h-[280px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={hubFinanceData}
            margin={{ top: 8, right: 8, left: 0, bottom: 0 }}
            barGap={6}
            barCategoryGap="28%"
          >
            <CartesianGrid
              stroke="#e2e8f0"
              strokeDasharray="4 4"
              vertical={false}
            />
            <XAxis
              dataKey="hub"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#94a3b8', fontSize: 11 }}
              interval={0}
              dy={8}
            />
            <Tooltip content={<ChartTooltip />} cursor={{ fill: '#f8fafc' }} />
            <Legend
              verticalAlign="bottom"
              height={36}
              iconType="circle"
              iconSize={8}
              formatter={(value) => (
                <span className="text-xs capitalize text-slate-500">{value}</span>
              )}
            />
            <Bar
              dataKey="revenue"
              name="Revenue"
              fill="#bef264"
              radius={[4, 4, 0, 0]}
              maxBarSize={22}
            />
            <Bar
              dataKey="profit"
              name="Profit"
              fill="#84cc16"
              radius={[4, 4, 0, 0]}
              maxBarSize={22}
            />
            <Bar
              dataKey="expense"
              name="Expense"
              fill="#fbbf24"
              radius={[4, 4, 0, 0]}
              maxBarSize={22}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
