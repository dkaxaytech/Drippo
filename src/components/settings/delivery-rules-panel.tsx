import { useState } from 'react'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { deliveryRuleFields } from '@/lib/mock/settings'
import { cn } from '@/lib/utils'

export function DeliveryRulesPanel() {
  const [values, setValues] = useState(() =>
    Object.fromEntries(deliveryRuleFields.map((field) => [field.id, field.value])),
  )

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold tracking-tight text-slate-900">
        Delivery Rules
      </h2>

      <div className="rounded-2xl border border-slate-100 bg-white shadow-card">
        {deliveryRuleFields.map((field, index) => (
          <div
            key={field.id}
            className={cn(
              'flex items-center justify-between gap-4 px-5 py-4',
              index !== deliveryRuleFields.length - 1 && 'border-b border-slate-100',
            )}
          >
            <label
              htmlFor={field.id}
              className="text-sm font-medium text-slate-800"
            >
              {field.label}
            </label>

            <div className="relative w-[140px] shrink-0">
              <Input
                id={field.id}
                type="number"
                min={0}
                value={values[field.id] ?? ''}
                onChange={(event) =>
                  setValues((current) => ({
                    ...current,
                    [field.id]: event.target.value,
                  }))
                }
                className="h-10 pr-16 text-sm font-semibold tabular-nums"
              />
              <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-xs text-slate-400">
                {field.unit}
              </span>
            </div>
          </div>
        ))}
      </div>

      <Button className="h-10 rounded-xl bg-[#84cc16] px-5 text-sm font-semibold text-white hover:bg-[#65a30d]">
        Save Changes
      </Button>
    </div>
  )
}
