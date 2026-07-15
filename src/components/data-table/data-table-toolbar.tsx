import type { Table } from '@tanstack/react-table'
import { Search } from 'lucide-react'

import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

type FilterConfig = {
  columnId: string
  label: string
  options: { label: string; value: string }[]
}

type DataTableToolbarProps<TData> = {
  table: Table<TData>
  searchColumnId: string
  searchPlaceholder?: string
  filters?: FilterConfig[]
}

export function DataTableToolbar<TData>({
  table,
  searchColumnId,
  searchPlaceholder = 'Search...',
  filters = [],
}: DataTableToolbarProps<TData>) {
  const searchColumn = table.getColumn(searchColumnId)

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <div className="relative flex-1 sm:max-w-sm">
        <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder={searchPlaceholder}
          value={(searchColumn?.getFilterValue() as string) ?? ''}
          onChange={(event) =>
            searchColumn?.setFilterValue(event.target.value)
          }
          className="pl-9"
        />
      </div>

      <div className="flex flex-wrap gap-2">
        {filters.map((filter) => {
          const column = table.getColumn(filter.columnId)
          const value = (column?.getFilterValue() as string) ?? 'all'

          return (
            <Select
              key={filter.columnId}
              value={value}
              onValueChange={(nextValue) =>
                column?.setFilterValue(nextValue === 'all' ? undefined : nextValue)
              }
            >
              <SelectTrigger className="w-[160px]">
                <SelectValue placeholder={filter.label} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All {filter.label.toLowerCase()}</SelectItem>
                {filter.options.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )
        })}
      </div>
    </div>
  )
}
