import { Download } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { financeReports } from '@/lib/mock/finance'
import { cn } from '@/lib/utils'

export function FinanceReportsCard() {
  return (
    <div className="h-full rounded-2xl border border-slate-100 bg-white p-5 shadow-card">
      <h3 className="mb-4 text-base font-bold text-slate-900">Finance Reports</h3>

      <ul className="space-y-3">
        {financeReports.map((report) => (
          <li
            key={report.id}
            className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50/70 px-3 py-3"
          >
            <span
              className={cn('size-2.5 shrink-0 rounded-full', report.dotColor)}
            />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-slate-900">
                {report.label}
              </p>
              <p className="text-xs text-slate-500">{report.meta}</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold tabular-nums text-slate-900">
                {report.value}
              </span>
              <Button
                variant="ghost"
                size="icon"
                className="size-8 text-slate-400 hover:text-slate-700"
                aria-label={`Download ${report.label}`}
              >
                <Download className="size-4" />
              </Button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
