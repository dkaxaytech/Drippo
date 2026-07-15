import { Bike } from 'lucide-react'

export function LiveLocationMap() {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-card">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h3 className="text-base font-bold text-slate-900">
          Live Location Tracking
        </h3>
        <div className="inline-flex items-center gap-1.5 text-sm font-medium text-[#65a30d]">
          <span className="size-2 rounded-full bg-[#84cc16]" />
          Updated just now
        </div>
      </div>

      <div className="relative h-[280px] overflow-hidden rounded-2xl border border-lime-100 bg-[linear-gradient(to_right,#d9f99d_1px,transparent_1px),linear-gradient(to_bottom,#d9f99d_1px,transparent_1px)] bg-[size:28px_28px] bg-[#f7fee7]">
        <svg
          className="absolute inset-0 size-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden
        >
          <path
            d="M 18 55 C 35 40, 55 70, 82 48"
            fill="none"
            stroke="#84cc16"
            strokeWidth="1.2"
            strokeDasharray="3 2"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        {/* Hub — blue */}
        <div className="absolute top-[52%] left-[12%] -translate-y-1/2">
          <div className="flex flex-col items-center gap-1.5">
            <span className="size-3.5 rounded-full border-2 border-white bg-sky-500 shadow-sm" />
            <span className="rounded-md bg-white px-2 py-0.5 text-[11px] font-semibold text-slate-700 shadow-sm">
              Hub
            </span>
          </div>
        </div>

        {/* Rider — yellow/amber */}
        <div className="absolute top-[58%] left-[48%] -translate-x-1/2 -translate-y-1/2">
          <div className="flex flex-col items-center gap-1.5">
            <span className="flex size-11 items-center justify-center rounded-full border-[3px] border-white bg-amber-400 text-white shadow-md">
              <Bike className="size-5" />
            </span>
            <span className="rounded-md bg-white px-2 py-0.5 text-[11px] font-semibold text-slate-700 shadow-sm">
              Rider
            </span>
          </div>
        </div>

        {/* Customer — green */}
        <div className="absolute top-[45%] right-[12%] -translate-y-1/2">
          <div className="flex flex-col items-center gap-1.5">
            <span className="size-3.5 rounded-full border-2 border-white bg-[#84cc16] shadow-sm" />
            <span className="rounded-md bg-white px-2 py-0.5 text-[11px] font-semibold text-slate-700 shadow-sm">
              Customer
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
