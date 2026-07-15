import {
  ArrowUpRight,
  Bike,
  Building2,
  Clock,
  Home,
  Package,
  RefreshCw,
  ShoppingBag,
  Star,
  Wallet,
  type LucideIcon,
} from 'lucide-react'

export type MetricCard = {
  id: string
  label: string
  value: string
  badge: string
  badgeTone: 'positive' | 'warning' | 'negative' | 'live'
  icon: LucideIcon
  iconBg: string
  iconColor: string
}

export type QuickStat = {
  id: string
  label: string
  value: string
  icon: LucideIcon
  iconBg: string
  iconColor: string
}

export type RevenuePoint = {
  time: string
  revenue: number
}

export type TopShop = {
  id: string
  name: string
  initials: string
  avatarColor: string
  meta: string
  performance: string
}

export type TopProduct = {
  id: string
  rank: number
  name: string
  meta: string
  returnRate: string
  returnTone: 'positive' | 'negative'
}

export const metricCards: MetricCard[] = [
  {
    id: 'orders',
    label: 'Today Orders',
    value: '1,284',
    badge: '+12.4%',
    badgeTone: 'positive',
    icon: ShoppingBag,
    iconBg: 'bg-lime-100',
    iconColor: 'text-lime-600',
  },
  {
    id: 'revenue',
    label: 'Today Revenue',
    value: '₹3,84,200',
    badge: '+8.7%',
    badgeTone: 'positive',
    icon: Wallet,
    iconBg: 'bg-violet-100',
    iconColor: 'text-violet-600',
  },
  {
    id: 'delivery-boys',
    label: 'Active Delivery Boys',
    value: '47',
    badge: 'Live',
    badgeTone: 'live',
    icon: Bike,
    iconBg: 'bg-orange-100',
    iconColor: 'text-orange-500',
  },
  {
    id: 'doorstep',
    label: 'Live Doorstep Try',
    value: '23',
    badge: 'Sessions Active',
    badgeTone: 'live',
    icon: Home,
    iconBg: 'bg-pink-100',
    iconColor: 'text-pink-500',
  },
  {
    id: 'returns',
    label: 'Pending Returns',
    value: '89',
    badge: '-3.2%',
    badgeTone: 'negative',
    icon: RefreshCw,
    iconBg: 'bg-red-100',
    iconColor: 'text-red-500',
  },
  {
    id: 'partners',
    label: 'Total Partners',
    value: '312',
    badge: '+5 this week',
    badgeTone: 'positive',
    icon: Building2,
    iconBg: 'bg-blue-100',
    iconColor: 'text-blue-500',
  },
]

export const liveAlert = {
  title: 'LIVE ALERT',
  message: 'Delivery delayed 25min – Rameswaram Hub',
}

export const quickStats: QuickStat[] = [
  {
    id: 'today-orders',
    label: "Today's Orders",
    value: '1,284',
    icon: ShoppingBag,
    iconBg: 'bg-lime-100',
    iconColor: 'text-lime-600',
  },
  {
    id: 'avg-delivery',
    label: 'Avg Delivery Time',
    value: '38 min',
    icon: Clock,
    iconBg: 'bg-sky-100',
    iconColor: 'text-sky-600',
  },
  {
    id: 'satisfaction',
    label: 'Customer Satisfaction',
    value: '4.7 / 5',
    icon: Star,
    iconBg: 'bg-amber-100',
    iconColor: 'text-amber-500',
  },
  {
    id: 'profit',
    label: 'Profit Today',
    value: '₹96,050',
    icon: ArrowUpRight,
    iconBg: 'bg-emerald-100',
    iconColor: 'text-emerald-600',
  },
  {
    id: 'return-pct',
    label: 'Return %',
    value: '6.9%',
    icon: RefreshCw,
    iconBg: 'bg-rose-100',
    iconColor: 'text-rose-500',
  },
  {
    id: 'top-category',
    label: 'Top Category',
    value: 'Shirts',
    icon: Package,
    iconBg: 'bg-violet-100',
    iconColor: 'text-violet-600',
  },
]

export const revenueTrend: RevenuePoint[] = [
  { time: '8AM', revenue: 22000 },
  { time: '10AM', revenue: 48000 },
  { time: '12PM', revenue: 92000 },
  { time: '2PM', revenue: 145000 },
  { time: '4PM', revenue: 210000 },
  { time: '6PM', revenue: 298000 },
  { time: '8PM', revenue: 384200 },
]

export const topShops: TopShop[] = [
  {
    id: '1',
    name: 'Rameswaram Hub',
    initials: 'RH',
    avatarColor: 'bg-lime-500',
    meta: '184 orders • ₹55,200',
    performance: '94% Perf',
  },
  {
    id: '2',
    name: 'Style Street Store',
    initials: 'SS',
    avatarColor: 'bg-violet-500',
    meta: '156 orders • ₹48,900',
    performance: '91% Perf',
  },
  {
    id: '3',
    name: 'Urban Wear Co.',
    initials: 'UW',
    avatarColor: 'bg-orange-500',
    meta: '142 orders • ₹44,100',
    performance: '89% Perf',
  },
  {
    id: '4',
    name: 'Trend House',
    initials: 'TH',
    avatarColor: 'bg-sky-500',
    meta: '128 orders • ₹39,800',
    performance: '87% Perf',
  },
  {
    id: '5',
    name: 'Fashion Point',
    initials: 'FP',
    avatarColor: 'bg-pink-500',
    meta: '115 orders • ₹35,200',
    performance: '85% Perf',
  },
]

export const topProducts: TopProduct[] = [
  {
    id: '1',
    rank: 1,
    name: 'Classic White Shirt',
    meta: '98 orders • ₹29,400',
    returnRate: '4.2% return',
    returnTone: 'positive',
  },
  {
    id: '2',
    rank: 2,
    name: 'Slim Fit Jeans',
    meta: '86 orders • ₹34,400',
    returnRate: '5.1% return',
    returnTone: 'positive',
  },
  {
    id: '3',
    rank: 3,
    name: 'Casual Blazer',
    meta: '72 orders • ₹43,200',
    returnRate: '7.8% return',
    returnTone: 'negative',
  },
  {
    id: '4',
    rank: 4,
    name: 'Cotton Polo Tee',
    meta: '68 orders • ₹20,400',
    returnRate: '3.6% return',
    returnTone: 'positive',
  },
  {
    id: '5',
    rank: 5,
    name: 'Chino Trousers',
    meta: '61 orders • ₹24,400',
    returnRate: '6.4% return',
    returnTone: 'negative',
  },
]
