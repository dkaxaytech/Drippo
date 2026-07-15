import {
  Activity,
  RefreshCcw,
  ShoppingBag,
  Wallet,
  type LucideIcon,
} from 'lucide-react'

export type AnalyticsMetric = {
  id: string
  label: string
  value: string
  valueColor: string
  change: string
  changeTone: 'positive' | 'negative'
  icon: LucideIcon
  iconBg: string
  iconColor: string
}

export type AnalyticsCategory = {
  name: string
  value: number
  color: string
}

export type HeatmapRow = {
  hub: string
  values: number[]
}

export const analyticsTabs = [
  'Overall Reports',
  'Hub Reports',
  'Mini Hub Reports',
  'Delivery Reports',
  'User Reports',
  'Product Reports',
] as const

export const analyticsMetrics: AnalyticsMetric[] = [
  {
    id: 'revenue',
    label: 'Total Revenue',
    value: '₹48.2L',
    valueColor: 'text-[#65a30d]',
    change: '+14.2% vs last month',
    changeTone: 'positive',
    icon: Wallet,
    iconBg: 'bg-lime-100',
    iconColor: 'text-[#65a30d]',
  },
  {
    id: 'orders',
    label: 'Total Orders',
    value: '18,420',
    valueColor: 'text-violet-600',
    change: '+9.8% vs last month',
    changeTone: 'positive',
    icon: ShoppingBag,
    iconBg: 'bg-violet-100',
    iconColor: 'text-violet-600',
  },
  {
    id: 'returns',
    label: 'Return Rate',
    value: '6.8%',
    valueColor: 'text-red-500',
    change: '-1.2% vs last month',
    changeTone: 'negative',
    icon: RefreshCcw,
    iconBg: 'bg-red-100',
    iconColor: 'text-red-500',
  },
  {
    id: 'growth',
    label: 'Order Growth',
    value: '+22.4%',
    valueColor: 'text-sky-500',
    change: '+4.1% vs last month',
    changeTone: 'positive',
    icon: Activity,
    iconBg: 'bg-sky-100',
    iconColor: 'text-sky-500',
  },
]

export const analyticsTrend = [
  { month: 'Feb', revenue: 32, orders: 18 },
  { month: 'Mar', revenue: 38, orders: 21 },
  { month: 'Apr', revenue: 45, orders: 26 },
  { month: 'May', revenue: 52, orders: 30 },
  { month: 'Jun', revenue: 61, orders: 34 },
]

export const analyticsCategories: AnalyticsCategory[] = [
  { name: 'Shirts', value: 32, color: '#84cc16' },
  { name: 'Sarees', value: 24, color: '#a855f7' },
  { name: 'Kurtis', value: 18, color: '#f59e0b' },
  { name: 'Ethnic', value: 14, color: '#38bdf8' },
  { name: 'Others', value: 12, color: '#f472b6' },
]

export const heatmapDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

export const demandHeatmap: HeatmapRow[] = [
  {
    hub: 'Ramanathapuram',
    values: [210, 245, 280, 265, 310, 295, 180],
  },
  {
    hub: 'Rameswaram',
    values: [185, 220, 255, 240, 275, 260, 155],
  },
  {
    hub: 'Keelakarai',
    values: [140, 165, 190, 175, 210, 195, 110],
  },
  {
    hub: 'Mandapam',
    values: [160, 185, 215, 200, 235, 220, 125],
  },
  {
    hub: 'Devipattinam',
    values: [95, 120, 145, 130, 165, 150, 75],
  },
]
