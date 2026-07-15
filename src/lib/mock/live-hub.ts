import {
  Bike,
  CheckCircle2,
  RefreshCw,
  ShoppingBag,
  TrendingUp,
  Wallet,
  type LucideIcon,
} from 'lucide-react'

export type HubMetric = {
  id: string
  label: string
  value: string
  valueColor: string
  icon: LucideIcon
  iconBg: string
  iconColor: string
  live?: boolean
}

export type OrderTrendPoint = {
  time: string
  orders: number
}

export type CategorySlice = {
  name: string
  value: number
  color: string
}

export type WeeklyRevenuePoint = {
  day: string
  revenue: number
}

export type ActivityItem = {
  id: string
  time: string
  title: string
  description: string
  tone: 'success' | 'warning' | 'info'
}

export type AuditLogItem = {
  id: string
  user: string
  action: string
  time: string
}

export const hubInfo = {
  name: 'Ramanathapuram Main Hub',
  id: 'HUB-001',
  district: 'Ramanathapuram District',
  type: 'Main Hub',
}

export const hubTabs = [
  'Overview',
  'Orders',
  'Products',
  'Partners',
  'Delivery',
  'Returns',
  'Support',
  'Reports',
] as const

export const hubMetrics: HubMetric[] = [
  {
    id: 'revenue',
    label: 'Revenue Today',
    value: '₹1.2L',
    valueColor: 'text-[#65a30d]',
    icon: Wallet,
    iconBg: 'bg-lime-100',
    iconColor: 'text-lime-600',
  },
  {
    id: 'orders',
    label: 'Orders Today',
    value: '166',
    valueColor: 'text-violet-600',
    icon: ShoppingBag,
    iconBg: 'bg-violet-100',
    iconColor: 'text-violet-600',
    live: true,
  },
  {
    id: 'profit',
    label: 'Profit Today',
    value: '₹30,000',
    valueColor: 'text-sky-600',
    icon: TrendingUp,
    iconBg: 'bg-sky-100',
    iconColor: 'text-sky-600',
  },
  {
    id: 'sla',
    label: 'Delivery SLA',
    value: '94%',
    valueColor: 'text-[#65a30d]',
    icon: CheckCircle2,
    iconBg: 'bg-lime-100',
    iconColor: 'text-lime-600',
  },
  {
    id: 'returns',
    label: 'Return Rate',
    value: '6.2%',
    valueColor: 'text-red-500',
    icon: RefreshCw,
    iconBg: 'bg-red-100',
    iconColor: 'text-red-500',
  },
  {
    id: 'riders',
    label: 'Active Riders',
    value: '10',
    valueColor: 'text-amber-500',
    icon: Bike,
    iconBg: 'bg-amber-100',
    iconColor: 'text-amber-500',
    live: true,
  },
]

export const hubOrderTrend: OrderTrendPoint[] = [
  { time: '8AM', orders: 8 },
  { time: '10AM', orders: 22 },
  { time: '12PM', orders: 45 },
  { time: '2PM', orders: 68 },
  { time: '4PM', orders: 102 },
  { time: '6PM', orders: 138 },
  { time: '8PM', orders: 166 },
]

export const hubCategories: CategorySlice[] = [
  { name: 'Shirts', value: 34, color: '#84cc16' },
  { name: 'Sarees', value: 22, color: '#a855f7' },
  { name: 'Kurtis', value: 19, color: '#f59e0b' },
  { name: 'Ethnic', value: 15, color: '#3b82f6' },
  { name: 'Others', value: 10, color: '#ec4899' },
]

export const hubWeeklyRevenue: WeeklyRevenuePoint[] = [
  { day: 'Mon', revenue: 62000 },
  { day: 'Tue', revenue: 78000 },
  { day: 'Wed', revenue: 85000 },
  { day: 'Thu', revenue: 92000 },
  { day: 'Fri', revenue: 118000 },
  { day: 'Sat', revenue: 125000 },
  { day: 'Sun', revenue: 98000 },
]

export const hubActivity: ActivityItem[] = [
  {
    id: '1',
    time: '04:38 pm',
    title: 'New order batch received',
    description: '24 orders assigned to delivery queue',
    tone: 'success',
  },
  {
    id: '2',
    time: '04:15 pm',
    title: 'Rider check-in',
    description: 'Rider #R-047 arrived at hub',
    tone: 'info',
  },
  {
    id: '3',
    time: '03:52 pm',
    title: 'Return processed',
    description: 'Order #ORD-8821 return approved',
    tone: 'warning',
  },
  {
    id: '4',
    time: '03:20 pm',
    title: 'SLA milestone',
    description: '94% delivery SLA achieved for today',
    tone: 'success',
  },
]

export const hubAuditLog: AuditLogItem[] = [
  {
    id: '1',
    user: 'Super Admin',
    action: 'Updated hub delivery radius to 15km',
    time: '04:10 pm',
  },
  {
    id: '2',
    user: 'Hub Manager',
    action: 'Assigned 3 new riders to evening shift',
    time: '03:45 pm',
  },
  {
    id: '3',
    user: 'Super Admin',
    action: 'Exported daily performance report',
    time: '02:30 pm',
  },
]
