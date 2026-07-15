import { ClipboardList } from 'lucide-react'

import { auditLogEntries } from '@/lib/mock/settings'
import { cn } from '@/lib/utils'

export function AuditLogsPanel() {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold tracking-tight text-slate-900">
        Audit Logs
      </h2>

      <div className="rounded-2xl border border-slate-100 bg-white shadow-card">
        {auditLogEntries.map((entry, index) => (
          <div
            key={entry.id}
            className={cn(
              'flex items-start gap-3 px-5 py-4 sm:items-center',
              index !== auditLogEntries.length - 1 && 'border-b border-slate-100',
            )}
          >
            <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-lime-100">
              <ClipboardList className="size-4 text-[#65a30d]" />
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-slate-900">
                {entry.title}
              </p>
              <p className="mt-0.5 text-xs text-slate-400">{entry.detail}</p>
            </div>

            <div className="shrink-0 text-right">
              <p className="text-xs font-medium text-slate-700">{entry.actor}</p>
              <p className="mt-0.5 text-[11px] text-slate-400">
                {entry.timestamp}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
