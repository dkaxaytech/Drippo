import { CheckCircle2 } from 'lucide-react'

import { partnerSupport } from '@/lib/mock/partnerships'

export function PartnerSupportHistory() {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-card">
      <h3 className="mb-4 text-base font-bold text-slate-900">
        Recent Support History
      </h3>

      <ul className="space-y-2.5">
        {partnerSupport.map((ticket) => (
          <li
            key={ticket.id}
            className="flex items-start gap-3 rounded-xl bg-slate-50 px-4 py-3"
          >
            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#84cc16]" />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-slate-900">
                <span className="font-semibold">{ticket.code}</span>
                {' – '}
                {ticket.description}
              </p>
              <p className="mt-0.5 text-xs text-slate-400">{ticket.date}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
