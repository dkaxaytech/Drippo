import { Badge } from '@/components/ui/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { productOrders } from '@/lib/mock/products'

const statusStyles = {
  Delivered: 'bg-lime-100 text-[#4d7c0f] hover:bg-lime-100',
  'In Transit': 'bg-sky-100 text-sky-700 hover:bg-sky-100',
  Pending: 'bg-amber-100 text-amber-700 hover:bg-amber-100',
  Returned: 'bg-red-100 text-red-600 hover:bg-red-100',
} as const

export function ProductRecentOrders() {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-card">
      <h3 className="mb-4 text-base font-bold text-slate-900">
        Recent Orders of This Product
      </h3>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Order ID</TableHead>
            <TableHead>Customer</TableHead>
            <TableHead>Size</TableHead>
            <TableHead>Color</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {productOrders.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={6}
                className="h-24 text-center text-muted-foreground"
              >
                No recent orders.
              </TableCell>
            </TableRow>
          ) : (
            productOrders.map((order) => (
              <TableRow key={order.id}>
                <TableCell className="font-medium">{order.orderId}</TableCell>
                <TableCell>{order.customer}</TableCell>
                <TableCell>{order.size}</TableCell>
                <TableCell>{order.color}</TableCell>
                <TableCell className="text-slate-500">{order.date}</TableCell>
                <TableCell>
                  <Badge
                    className={`border-transparent ${statusStyles[order.status]}`}
                  >
                    {order.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  )
}
