import {
  ArrowLeft,
  Download,
  TriangleAlert,
} from 'lucide-react'
import { Link } from 'react-router-dom'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ROUTES } from '@/lib/constants'
import { supportTicket } from '@/lib/mock/support'

export function SupportPageHeader() {
  return (
    <div className="space-y-4">
      <nav className="text-sm text-slate-500">
        <Link
          to={ROUTES.support}
          className="font-medium text-[#65a30d] transition-colors hover:text-[#4d7c0f]"
        >
          Support Center
        </Link>
        <span className="mx-1.5 text-slate-400">›</span>
        <span className="font-semibold text-slate-900">{supportTicket.id}</span>
      </nav>

      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex items-start gap-3">
          <Button
            variant="outline"
            size="icon"
            className="mt-0.5 size-10 shrink-0 rounded-xl border-slate-200 bg-white shadow-sm"
            asChild
          >
            <Link to={ROUTES.support} aria-label="Go back">
              <ArrowLeft className="size-4" />
            </Link>
          </Button>

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 lg:text-[28px]">
                {supportTicket.title}
              </h2>
              <Badge className="border-transparent bg-red-100 text-red-700 capitalize hover:bg-red-100">
                {supportTicket.status}
              </Badge>
              <Badge className="border-transparent bg-amber-100 text-amber-700 capitalize hover:bg-amber-100">
                {supportTicket.priority}
              </Badge>
            </div>
            <p className="mt-1.5 text-sm text-slate-500">
              {supportTicket.hub} · {supportTicket.age}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 self-end lg:self-auto">
          <Button
            variant="outline"
            className="h-10 rounded-full border-slate-200 bg-white px-4 shadow-sm"
          >
            <Download className="size-4" />
            Export
          </Button>
          <Button
            variant="outline"
            className="h-10 rounded-full border-slate-200 bg-white px-4 shadow-sm"
          >
            Assign
          </Button>
          <Button className="h-10 rounded-full bg-orange-500 px-4 text-white hover:bg-orange-600">
            Escalate
          </Button>
          <Button className="h-10 rounded-full bg-[#84cc16] px-4 text-white hover:bg-[#65a30d]">
            Resolve
          </Button>
          <Button className="h-10 rounded-full bg-red-500 px-4 text-white hover:bg-red-600">
            Close
          </Button>
        </div>
      </div>

      <div className="flex items-start gap-3 rounded-2xl border border-orange-100 bg-[#fff7ed] px-4 py-3.5">
        <TriangleAlert className="mt-0.5 size-5 shrink-0 text-amber-500" />
        <div>
          <p className="text-sm font-bold text-slate-900">
            {supportTicket.subject}
          </p>
          <p className="mt-0.5 text-sm text-slate-600">
            Customer: {supportTicket.customer} · Assigned to:{' '}
            {supportTicket.assignee}
          </p>
        </div>
      </div>
    </div>
  )
}
