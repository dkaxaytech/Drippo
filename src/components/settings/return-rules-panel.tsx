import { useState } from 'react'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { returnRuleFields } from '@/lib/mock/settings'
import { cn } from '@/lib/utils'

export function ReturnRulesPanel() {
  const [values, setValues] = useState(() =>
    Object.fromEntries(returnRuleFields.map((field) => [field.id, field.value])),
  )

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold tracking-tight text-slate-900">
        Return Rules
      </h2>

      <div className="rounded-2xl border border-slate-100 bg-white shadow-card">
        {returnRuleFields.map((field, index) => {
          const isPrefix = field.unitPosition === 'prefix'

          return (
            <div
              key={field.id}
              className={cn(
                'flex items-center justify-between gap-4 px-5 py-4',
                index !== returnRuleFields.length - 1 &&
                  'border-b border-slate-100',
              )}
            >
              <label
                htmlFor={field.id}
                className="text-sm font-medium text-slate-800"
              >
                {field.label}
              </label>

              <div
                className={cn(
                  'relative shrink-0',
                  field.unit === 'business days' ? 'w-[180px]' : 'w-[140px]',
                )}
              >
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
                  className={cn(
                    'h-10 text-sm font-semibold tabular-nums',
                    isPrefix ? 'pl-7 pr-3' : 'pr-16',
                    field.unit === 'business days' && 'pr-24',
                    field.unit === '%' && 'pr-8',
                  )}
                />
                <span
                  className={cn(
                    'pointer-events-none absolute top-1/2 -translate-y-1/2 text-xs text-slate-400',
                    isPrefix ? 'left-3' : 'right-3',
                  )}
                >
                  {field.unit}
                </span>
              </div>
            </div>
          )
        })}
      </div>

      <Button className="h-10 rounded-xl bg-[#84cc16] px-5 text-sm font-semibold text-white hover:bg-[#65a30d]">
        Save Changes
      </Button>
    </div>
  )
}
