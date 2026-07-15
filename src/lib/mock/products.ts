import {
  Package,
  RefreshCw,
  ShoppingBag,
  Star,
  TrendingUp,
  type LucideIcon,
} from 'lucide-react'

export type ProductMetric = {
  id: string
  label: string
  value: string
  valueColor: string
  icon: LucideIcon
  iconBg: string
  iconColor: string
}

export type SalesPoint = {
  day: string
  sales: number
}

export type HubStock = {
  hub: string
  stock: number
}

export type ProductOrder = {
  id: string
  orderId: string
  customer: string
  size: string
  color: string
  date: string
  status: 'Delivered' | 'In Transit' | 'Pending' | 'Returned'
}

export const productTabs = [
  'Overview',
  'Orders',
  'Performance',
  'Inventory',
  'History',
] as const

export const productDetail = {
  name: 'Slim Fit Shirt – White',
  sku: 'PRD001',
  category: 'Shirts',
  hub: 'Style Hub',
  status: 'active',
  price: 749,
  mrp: 899,
  savings: 150,
  discountPercent: 17,
  sizes: ['S', 'M', 'L', 'XL'] as const,
  selectedSize: 'M',
  colors: ['White'] as const,
  selectedColor: 'White',
}

export const productMetrics: ProductMetric[] = [
  {
    id: 'orders',
    label: 'Total Orders',
    value: '312',
    valueColor: 'text-[#65a30d]',
    icon: ShoppingBag,
    iconBg: 'bg-lime-100',
    iconColor: 'text-lime-600',
  },
  {
    id: 'revenue',
    label: 'Total Revenue',
    value: '₹62.4K',
    valueColor: 'text-violet-600',
    icon: TrendingUp,
    iconBg: 'bg-violet-100',
    iconColor: 'text-violet-600',
  },
  {
    id: 'stock',
    label: 'Current Stock',
    value: '48',
    valueColor: 'text-slate-800',
    icon: Package,
    iconBg: 'bg-slate-100',
    iconColor: 'text-slate-700',
  },
  {
    id: 'returns',
    label: 'Return Rate',
    value: '4.2%',
    valueColor: 'text-[#65a30d]',
    icon: RefreshCw,
    iconBg: 'bg-lime-100',
    iconColor: 'text-lime-600',
  },
  {
    id: 'rating',
    label: 'Rating',
    value: '4.5 ★',
    valueColor: 'text-amber-500',
    icon: Star,
    iconBg: 'bg-amber-100',
    iconColor: 'text-amber-500',
  },
]

export const weeklySales: SalesPoint[] = [
  { day: 'Tue', sales: 12 },
  { day: 'Wed', sales: 18 },
  { day: 'Thu', sales: 25 },
  { day: 'Fri', sales: 38 },
  { day: 'Sat', sales: 52 },
  { day: 'Sun', sales: 64 },
]

export const stockByHub: HubStock[] = [
  { hub: 'Main Hub', stock: 22 },
  { hub: 'Rameswaram', stock: 10 },
  { hub: 'Keelakarai', stock: 7 },
  { hub: 'Mandapam', stock: 5 },
  { hub: 'Devipattinam', stock: 4 },
]

export const productOrders: ProductOrder[] = [
  {
    id: '1',
    orderId: 'ORD-8842',
    customer: 'Arun Kumar',
    size: 'M',
    color: 'White',
    date: '17 Jun 2026',
    status: 'Delivered',
  },
  {
    id: '2',
    orderId: 'ORD-8831',
    customer: 'Priya S',
    size: 'L',
    color: 'White',
    date: '16 Jun 2026',
    status: 'In Transit',
  },
  {
    id: '3',
    orderId: 'ORD-8810',
    customer: 'Mohammed R',
    size: 'M',
    color: 'White',
    date: '15 Jun 2026',
    status: 'Pending',
  },
]
