import { auditLog } from '@/lib/mock/support'

export function SupportAuditLog() {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-card">
      <h3 className="mb-4 text-base font-bold text-slate-900">Audit Log</h3>

      <ul className="space-y-4">
        {auditLog.map((entry) => (
          <li key={entry.id} className="flex items-start gap-3">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#84cc16] text-xs font-bold text-white">
              {entry.initial}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-slate-900">
                {entry.title}
              </p>
              <p className="mt-0.5 text-xs text-slate-500">{entry.meta}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
