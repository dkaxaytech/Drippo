import { Box } from 'lucide-react'
import { useState } from 'react'

import { productDetail } from '@/lib/mock/products'
import { cn } from '@/lib/utils'

export function ProductSummaryCard() {
  const [selectedSize, setSelectedSize] = useState(productDetail.selectedSize)
  const [selectedColor, setSelectedColor] = useState(
    productDetail.selectedColor,
  )

  return (
    <div className="h-full rounded-2xl border border-slate-100 bg-white p-5 shadow-card">
      <div className="mb-3 flex aspect-[4/3] items-center justify-center rounded-2xl bg-lime-50">
        <Box className="size-16 text-[#84cc16]" strokeWidth={1.5} />
      </div>

      <div className="mb-5 flex gap-2">
        {[0, 1, 2].map((index) => (
          <div
            key={index}
            className={cn(
              'flex size-14 items-center justify-center rounded-xl border bg-slate-50',
              index === 0 ? 'border-[#84cc16]' : 'border-slate-100',
            )}
          >
            <Box className="size-5 text-slate-300" strokeWidth={1.5} />
          </div>
        ))}
      </div>

      <div className="mb-5">
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-bold tabular-nums text-[#65a30d]">
            ₹{productDetail.price}
          </span>
          <span className="text-base text-slate-400 line-through tabular-nums">
            ₹{productDetail.mrp}
          </span>
        </div>
        <p className="mt-1 text-sm font-medium text-[#65a30d]">
          Saving ₹{productDetail.savings} ({productDetail.discountPercent}% off)
        </p>
      </div>

      <div className="mb-4">
        <p className="mb-2 text-xs font-semibold tracking-wide text-slate-400 uppercase">
          Sizes
        </p>
        <div className="flex flex-wrap gap-2">
          {productDetail.sizes.map((size) => (
            <button
              key={size}
              type="button"
              onClick={() => setSelectedSize(size)}
              className={cn(
                'flex size-10 items-center justify-center rounded-full text-sm font-semibold transition-colors',
                selectedSize === size
                  ? 'bg-[#84cc16] text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200',
              )}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="mb-2 text-xs font-semibold tracking-wide text-slate-400 uppercase">
          Colors
        </p>
        <div className="flex flex-wrap gap-2">
          {productDetail.colors.map((color) => (
            <button
              key={color}
              type="button"
              onClick={() => setSelectedColor(color)}
              className={cn(
                'rounded-full px-4 py-1.5 text-sm font-semibold transition-colors',
                selectedColor === color
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200',
              )}
            >
              {color}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
