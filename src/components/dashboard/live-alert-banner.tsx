import { ArrowRight } from 'lucide-react'

import { liveAlert } from '@/lib/mock/dashboard'

const TOTAL_DOTS = 5

export function LiveAlertBanner() {
  const activeIndex = 0

  return (
    <div className="flex flex-col gap-3 rounded-[20px] border border-[#f5e6d8] bg-[#FDF8F3] px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
      <div className="flex min-w-0 items-center gap-2.5">
        <span className="size-2 shrink-0 rounded-full bg-[#F07167]" />
        <p className="truncate text-sm text-slate-800">
          <span className="font-bold tracking-wide text-[#F07167]">
            {liveAlert.title}
          </span>{' '}
          <span className="font-medium text-slate-700">{liveAlert.message}</span>
        </p>
      </div>

      <div className="flex items-center gap-3 self-end sm:self-auto">
        <div className="flex items-center gap-1.5" aria-hidden>
          {Array.from({ length: TOTAL_DOTS }).map((_, index) =>
            index === activeIndex ? (
              <span
                key={index}
                className="h-1.5 w-5 rounded-full bg-[#F07167]"
              />
            ) : (
              <span
                key={index}
                className="size-1.5 rounded-full bg-[#e8d5c4]"
              />
            ),
          )}
        </div>
        <button
          type="button"
          className="inline-flex items-center gap-1.5 rounded-full bg-[#F07167] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#e85d52]"
        >
          View All
          <ArrowRight className="size-3.5" strokeWidth={2} />
        </button>
      </div>
    </div>
  )
}
