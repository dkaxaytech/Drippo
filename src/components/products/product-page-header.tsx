import { ArrowLeft, Download, Pencil } from 'lucide-react'
import { Link } from 'react-router-dom'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ROUTES } from '@/lib/constants'
import { productDetail } from '@/lib/mock/products'

export function ProductPageHeader() {
  return (
    <div className="space-y-4">
      <nav className="text-sm text-slate-500">
        <Link
          to={ROUTES.products}
          className="font-medium text-[#65a30d] transition-colors hover:text-[#4d7c0f]"
        >
          Product Management
        </Link>
        <span className="mx-1.5 text-slate-400">›</span>
        <span className="font-semibold text-slate-900">{productDetail.name}</span>
      </nav>

      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex items-start gap-3">
          <Button
            variant="outline"
            size="icon"
            className="mt-0.5 size-10 shrink-0 rounded-xl border-slate-200 bg-white shadow-sm"
            asChild
          >
            <Link to={ROUTES.products} aria-label="Go back">
              <ArrowLeft className="size-4" />
            </Link>
          </Button>

          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 lg:text-[28px]">
              {productDetail.name}
            </h2>
            <div className="mt-1.5 flex flex-wrap items-center gap-2 text-sm text-slate-500">
              <span>
                {productDetail.sku} · {productDetail.category} ·{' '}
                {productDetail.hub}
              </span>
              <Badge className="border-transparent bg-lime-100 text-[#4d7c0f] capitalize hover:bg-lime-100">
                {productDetail.status}
              </Badge>
            </div>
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
          <Button className="h-10 rounded-full bg-[#84cc16] px-4 text-white hover:bg-[#65a30d]">
            <Pencil className="size-4" />
            Edit Product
          </Button>
        </div>
      </div>
    </div>
  )
}
