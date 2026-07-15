import { ArrowLeft, CheckCircle2, Plus } from 'lucide-react'
import { Link } from 'react-router-dom'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ROUTES } from '@/lib/constants'
import { deliveryDetail } from '@/lib/mock/delivery'

export function DeliveryPageHeader() {
  return (
    <div className="space-y-4">
      <nav className="text-sm text-slate-500">
        <Link
          to={ROUTES.delivery}
          className="font-medium text-[#65a30d] transition-colors hover:text-[#4d7c0f]"
        >
          Delivery Management
        </Link>
        <span className="mx-1.5 text-slate-400">›</span>
        <span className="font-semibold text-slate-900">{deliveryDetail.id}</span>
      </nav>

      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex items-start gap-3">
          <Button
            variant="outline"
            size="icon"
            className="mt-0.5 size-10 shrink-0 rounded-xl border-slate-200 bg-white shadow-sm"
            asChild
          >
            <Link to={ROUTES.delivery} aria-label="Go back">
              <ArrowLeft className="size-4" />
            </Link>
          </Button>

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 lg:text-[28px]">
                {deliveryDetail.title}
              </h2>
              <Badge className="gap-1 border-transparent bg-lime-100 text-[#4d7c0f] hover:bg-lime-100">
                <CheckCircle2 className="size-3.5" />
                {deliveryDetail.status}
              </Badge>
              <Badge className="gap-1.5 border-transparent bg-lime-50 text-[#65a30d] hover:bg-lime-50">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#84cc16] opacity-60" />
                  <span className="relative inline-flex size-2 rounded-full bg-[#84cc16]" />
                </span>
                {deliveryDetail.tracking}
              </Badge>
            </div>
          </div>
        </div>

        <Button className="h-10 shrink-0 self-end rounded-full bg-[#84cc16] px-4 text-white hover:bg-[#65a30d] lg:self-auto">
          <Plus className="size-4" />
          Actions
        </Button>
      </div>
    </div>
  )
}
