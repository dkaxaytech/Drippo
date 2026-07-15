import { topShops } from '@/lib/mock/dashboard'
import { cn } from '@/lib/utils'

export function TopShops() {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-card">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-base font-bold text-slate-900">Top 5 Shops</h3>
        <button
          type="button"
          className="text-sm font-semibold text-[#65a30d] transition-colors hover:text-[#4d7c0f]"
        >
          View All →
        </button>
      </div>

      <ul className="space-y-3">
        {topShops.map((shop) => (
          <li key={shop.id} className="flex items-center gap-3">
            <div
              className={cn(
                'flex size-10 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white',
                shop.avatarColor,
              )}
            >
              {shop.initials}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-slate-900">
                {shop.name}
              </p>
              <p className="truncate text-xs text-slate-500">{shop.meta}</p>
            </div>
            <span className="shrink-0 text-sm font-semibold text-[#65a30d]">
              {shop.performance}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
