import { Cell, Pie, PieChart, ResponsiveContainer } from 'recharts'

import {
  hubCategories as defaultCategories,
  type CategorySlice,
} from '@/lib/mock/live-hub'

type HubCategoriesChartProps = {
  data?: CategorySlice[]
}

export function HubCategoriesChart({
  data = defaultCategories,
}: HubCategoriesChartProps) {
  return (
    <div className="h-full rounded-2xl border border-slate-100 bg-white p-5 shadow-card">
      <h3 className="mb-4 text-base font-bold text-slate-900">Top Categories</h3>

      <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="h-[200px] w-[200px] shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={80}
                paddingAngle={2}
                strokeWidth={0}
              >
                {data.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>

        <ul className="w-full space-y-2.5 sm:w-auto sm:min-w-[140px]">
          {data.map((category) => (
            <li
              key={category.name}
              className="flex items-center justify-between gap-4 text-sm"
            >
              <div className="flex items-center gap-2">
                <span
                  className="size-2.5 rounded-full"
                  style={{ backgroundColor: category.color }}
                />
                <span className="text-slate-600">{category.name}</span>
              </div>
              <span className="font-semibold tabular-nums text-slate-900">
                {category.value}%
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
