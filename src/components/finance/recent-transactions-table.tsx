import { Download } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { recentTransactions } from '@/lib/mock/finance'

const statusStyles = {
  completed: 'border-transparent bg-lime-100 text-[#4d7c0f] hover:bg-lime-100',
  processing:
    'border-transparent bg-amber-100 text-amber-700 hover:bg-amber-100',
} as const

export function RecentTransactionsTable() {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-card">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h3 className="text-base font-bold text-slate-900">
          Recent Transactions
        </h3>
        <Button
          variant="outline"
          size="sm"
          className="h-9 rounded-full border-slate-200 bg-white shadow-sm"
        >
          <Download className="size-4" />
          Export
        </Button>
      </div>

      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead className="bg-slate-50 text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
              ID
            </TableHead>
            <TableHead className="bg-slate-50 text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
              Partner / Order
            </TableHead>
            <TableHead className="bg-slate-50 text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
              Type
            </TableHead>
            <TableHead className="bg-slate-50 text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
              Amount
            </TableHead>
            <TableHead className="bg-slate-50 text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
              Date
            </TableHead>
            <TableHead className="bg-slate-50 text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
              Status
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {recentTransactions.map((txn) => (
            <TableRow key={txn.id}>
              <TableCell className="font-medium">{txn.txnId}</TableCell>
              <TableCell>{txn.partner}</TableCell>
              <TableCell className="text-slate-500">{txn.type}</TableCell>
              <TableCell className="font-semibold tabular-nums">
                {txn.amount}
              </TableCell>
              <TableCell className="text-slate-500">{txn.date}</TableCell>
              <TableCell>
                <Badge className={statusStyles[txn.status]}>
                  {txn.status}
                </Badge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
