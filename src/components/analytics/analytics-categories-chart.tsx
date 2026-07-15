import { Cell, Pie, PieChart, ResponsiveContainer } from 'recharts'

import { analyticsCategories } from '@/lib/mock/analytics'

export function AnalyticsCategoriesChart() {
  return (
    <div>
      <h3 className="mb-4 text-base font-bold text-slate-900">Top Categories</h3>

      <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="h-[200px] w-[200px] shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={analyticsCategories}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={80}
                paddingAngle={2}
                strokeWidth={0}
              >
                {analyticsCategories.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>

        <ul className="w-full space-y-2.5 sm:w-auto sm:min-w-[140px]">
          {analyticsCategories.map((category) => (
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
