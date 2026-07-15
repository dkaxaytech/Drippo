import { ChevronRight, Lightbulb } from 'lucide-react'

import { profitExample } from '@/lib/mock/finance'

export function ProfitCalculationBanner() {
  return (
    <div className="rounded-2xl border border-lime-100 bg-lime-50 px-4 py-4 sm:px-5">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-6">
        <div className="flex shrink-0 items-center gap-2.5">
          <div className="flex size-9 items-center justify-center rounded-xl bg-lime-100">
            <Lightbulb className="size-4 text-[#65a30d]" />
          </div>
          <p className="text-sm font-bold text-slate-900">
            Profit Calculation Example
          </p>
        </div>

        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
          {profitExample.map((step, index) => (
            <div key={step.label} className="flex items-center gap-2">
              <div className="rounded-xl border border-lime-100 bg-white px-3 py-2 text-xs font-semibold text-slate-800 shadow-sm sm:text-sm">
                {step.label}
              </div>
              {index !== profitExample.length - 1 && (
                <ChevronRight className="size-4 shrink-0 text-[#84cc16]" />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
