import { deliveryInfo } from '@/lib/mock/delivery'

export function DeliveryDetailsCard() {
  return (
    <div className="h-full rounded-2xl border border-slate-100 bg-white p-5 shadow-card">
      <h3 className="mb-4 text-base font-bold text-slate-900">
        Delivery Details
      </h3>

      <dl className="divide-y divide-slate-100">
        {deliveryInfo.map((row) => (
          <div
            key={row.label}
            className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0"
          >
            <dt className="text-sm text-slate-500">{row.label}</dt>
            <dd className="text-right text-sm font-semibold text-slate-900">
              {row.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
