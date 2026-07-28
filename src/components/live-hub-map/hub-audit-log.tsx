import {
  hubAuditLog as defaultAuditLog,
  type AuditLogItem,
} from '@/lib/mock/live-hub'

type HubAuditLogProps = {
  items?: AuditLogItem[]
}

export function HubAuditLog({ items = defaultAuditLog }: HubAuditLogProps) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-card">
      <h3 className="mb-4 text-base font-bold text-slate-900">
        Comments & Audit Log
      </h3>

      <ul className="space-y-3">
        {items.map((entry) => (
          <li
            key={entry.id}
            className="rounded-xl border border-slate-100 bg-slate-50/80 px-4 py-3"
          >
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-semibold text-slate-900">{entry.user}</p>
              <span className="text-xs text-slate-400">{entry.time}</span>
            </div>
            <p className="mt-1 text-sm text-slate-600">{entry.action}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
