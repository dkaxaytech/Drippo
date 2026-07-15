import { topProducts } from '@/lib/mock/dashboard'
import { cn } from '@/lib/utils'

export function TopProducts() {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-card">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-base font-bold text-slate-900">Top 5 Products</h3>
        <button
          type="button"
          className="text-sm font-semibold text-[#65a30d] transition-colors hover:text-[#4d7c0f]"
        >
          View All →
        </button>
      </div>

      <ul className="space-y-3">
        {topProducts.map((product) => (
          <li key={product.id} className="flex items-center gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white">
              #{product.rank}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-slate-900">
                {product.name}
              </p>
              <p className="truncate text-xs text-slate-500">{product.meta}</p>
            </div>
            <span
              className={cn(
                'shrink-0 text-sm font-semibold',
                product.returnTone === 'positive'
                  ? 'text-[#65a30d]'
                  : 'text-red-500',
              )}
            >
              {product.returnRate}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
