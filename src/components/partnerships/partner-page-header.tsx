import { ArrowLeft, Download, MoreHorizontal, Star } from 'lucide-react'
import { Link } from 'react-router-dom'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ROUTES } from '@/lib/constants'
import { partnerDetail } from '@/lib/mock/partnerships'

export function PartnerPageHeader() {
  return (
    <div className="space-y-4">
      <nav className="text-sm text-slate-500">
        <Link
          to={ROUTES.partnerships}
          className="font-medium text-[#65a30d] transition-colors hover:text-[#4d7c0f]"
        >
          Partnership Management
        </Link>
        <span className="mx-1.5 text-slate-400">›</span>
        <span className="font-semibold text-slate-900">{partnerDetail.name}</span>
      </nav>

      <div className="flex flex-col gap-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-card sm:p-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-start gap-3">
          <Button
            variant="outline"
            size="icon"
            className="mt-0.5 size-10 shrink-0 rounded-xl border-slate-200 bg-white shadow-sm"
            asChild
          >
            <Link to={ROUTES.partnerships} aria-label="Go back">
              <ArrowLeft className="size-4" />
            </Link>
          </Button>

          <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#84cc16] text-sm font-bold text-white">
            {partnerDetail.initials}
          </div>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-xl font-bold tracking-tight text-slate-900 lg:text-2xl">
                {partnerDetail.name}
              </h2>
              <Badge className="border-transparent bg-lime-100 text-[#4d7c0f] hover:bg-lime-100">
                {partnerDetail.status}
              </Badge>
              <span className="inline-flex items-center gap-1 text-sm font-semibold text-amber-500">
                <Star className="size-3.5 fill-amber-400 text-amber-400" />
                {partnerDetail.rating}
              </span>
            </div>
            <p className="mt-1 text-sm text-slate-500">{partnerDetail.location}</p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2 self-end lg:self-auto">
          <Button
            variant="outline"
            className="h-10 rounded-full border-slate-200 bg-white px-4 shadow-sm"
          >
            <Download className="size-4" />
            Export
          </Button>
          <Button className="h-10 rounded-full bg-slate-900 px-4 text-white hover:bg-slate-800">
            <MoreHorizontal className="size-4" />
            Actions
          </Button>
        </div>
      </div>
    </div>
  )
}
