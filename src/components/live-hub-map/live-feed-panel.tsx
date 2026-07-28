import { hubStatusColors, liveFeed } from '@/lib/mock/live-hub'

export function LiveFeedPanel() {
  return (
    <section className="flex min-h-0 flex-1 flex-col rounded-2xl border border-slate-100 bg-white p-4 shadow-card">
      <h3 className="mb-3 text-base font-bold text-slate-900">Live Feed</h3>
      <ul className="min-h-0 flex-1 space-y-1 overflow-y-auto">
        {liveFeed.map((item) => (
          <li
            key={item.id}
            className="flex items-start gap-3 rounded-xl px-2 py-2.5 transition-colors hover:bg-slate-50"
          >
            <span
              className="mt-1.5 size-2.5 shrink-0 rounded-full"
              style={{ backgroundColor: hubStatusColors[item.tone] }}
              aria-hidden
            />
            <div className="min-w-0">
              <p className="text-sm font-semibold text-slate-900">{item.title}</p>
              <p className="text-xs text-slate-500">
                {item.location} · {item.time}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
