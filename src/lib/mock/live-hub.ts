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

export type HubStatusTone =
  | 'on-time'
  | 'doorstep'
  | 'pending'
  | 'issue'
  | 'return'

export type HubHealth = 'healthy' | 'warning' | 'critical'

export type MapHub = {
  id: string
  code: string
  name: string
  shortName: string
  type: 'main' | 'mini'
  district: string
  riders: number
  orders: number
  /** Map activity / pin color */
  tone: HubStatusTone
  /** Operational status shown in Hub Status list */
  health: HubHealth
  alertCount?: number
  /** Percentage positions on the map canvas */
  x: number
  y: number
}

export type HubDetail = {
  hub: MapHub
  metrics: HubMetric[]
  orderTrend: OrderTrendPoint[]
  categories: CategorySlice[]
  weeklyRevenue: WeeklyRevenuePoint[]
  activity: ActivityItem[]
  auditLog: AuditLogItem[]
}

export type MapActivityDot = {
  id: string
  tone: HubStatusTone
  x: number
  y: number
}

export type LiveFeedItem = {
  id: string
  title: string
  location: string
  time: string
  tone: HubStatusTone
}

export type MapLegendItem = {
  tone: HubStatusTone
  label: string
  color: string
}

export const hubStatusColors: Record<HubStatusTone, string> = {
  'on-time': '#22c55e',
  doorstep: '#a855f7',
  pending: '#f59e0b',
  issue: '#ef4444',
  return: '#3b82f6',
}

export const hubHealthColors: Record<HubHealth, string> = {
  healthy: '#22c55e',
  warning: '#f59e0b',
  critical: '#ef4444',
}

export const hubInfo = {
  name: 'Ramanathapuram Main Hub',
  id: 'HUB-001',
  district: 'Ramanathapuram District',
  type: 'Main Hub',
}

export const hubFilterTabs = ['All Hubs', 'Main Hub', 'Mini Hubs'] as const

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

export const mapLegend: MapLegendItem[] = [
  { tone: 'on-time', label: 'Delivery On Time', color: hubStatusColors['on-time'] },
  { tone: 'doorstep', label: 'Doorstep Try', color: hubStatusColors.doorstep },
  { tone: 'pending', label: 'Pending', color: hubStatusColors.pending },
  { tone: 'issue', label: 'Issue', color: hubStatusColors.issue },
  { tone: 'return', label: 'Return', color: hubStatusColors.return },
]

export const mapHubs: MapHub[] = [
  {
    id: 'hub-ramanathapuram',
    code: 'HUB-001',
    name: 'Ramanathapuram Main Hub',
    shortName: 'Ramanathapuram',
    type: 'main',
    district: 'Ramanathapuram District',
    riders: 12,
    orders: 184,
    tone: 'on-time',
    health: 'healthy',
    x: 28,
    y: 42,
  },
  {
    id: 'hub-periyapattinam',
    code: 'HUB-002',
    name: 'Periyapattinam Mini Hub',
    shortName: 'Periyapattinam',
    type: 'mini',
    district: 'Ramanathapuram District',
    riders: 5,
    orders: 67,
    tone: 'doorstep',
    health: 'healthy',
    alertCount: 1,
    x: 48,
    y: 28,
  },
  {
    id: 'hub-keelakarai',
    code: 'HUB-003',
    name: 'Keelakarai Mini Hub',
    shortName: 'Keelakarai',
    type: 'mini',
    district: 'Ramanathapuram District',
    riders: 6,
    orders: 89,
    tone: 'on-time',
    health: 'healthy',
    x: 38,
    y: 68,
  },
  {
    id: 'hub-devipattinam',
    code: 'HUB-004',
    name: 'Devipattinam Mini Hub',
    shortName: 'Devipattinam',
    type: 'mini',
    district: 'Ramanathapuram District',
    riders: 3,
    orders: 43,
    tone: 'pending',
    health: 'warning',
    alertCount: 2,
    x: 22,
    y: 72,
  },
  {
    id: 'hub-mandapam',
    code: 'HUB-005',
    name: 'Mandapam Mini Hub',
    shortName: 'Mandapam',
    type: 'mini',
    district: 'Ramanathapuram District',
    riders: 2,
    orders: 29,
    tone: 'issue',
    health: 'critical',
    alertCount: 3,
    x: 62,
    y: 58,
  },
  {
    id: 'hub-rameswaram',
    code: 'HUB-006',
    name: 'Rameswaram Hub',
    shortName: 'Rameswaram',
    type: 'mini',
    district: 'Ramanathapuram District',
    riders: 8,
    orders: 112,
    tone: 'return',
    health: 'healthy',
    x: 78,
    y: 38,
  },
]

export const mapActivityDots: MapActivityDot[] = [
  { id: 'd1', tone: 'on-time', x: 34, y: 36 },
  { id: 'd2', tone: 'doorstep', x: 42, y: 48 },
  { id: 'd3', tone: 'pending', x: 55, y: 34 },
  { id: 'd4', tone: 'issue', x: 58, y: 48 },
  { id: 'd5', tone: 'return', x: 70, y: 46 },
  { id: 'd6', tone: 'on-time', x: 72, y: 62 },
  { id: 'd7', tone: 'doorstep', x: 46, y: 62 },
  { id: 'd8', tone: 'pending', x: 32, y: 58 },
  { id: 'd9', tone: 'issue', x: 66, y: 30 },
  { id: 'd10', tone: 'return', x: 24, y: 52 },
  { id: 'd11', tone: 'on-time', x: 84, y: 48 },
  { id: 'd12', tone: 'doorstep', x: 52, y: 72 },
  { id: 'd13', tone: 'pending', x: 18, y: 38 },
  { id: 'd14', tone: 'issue', x: 76, y: 54 },
  { id: 'd15', tone: 'return', x: 40, y: 24 },
  { id: 'd16', tone: 'on-time', x: 60, y: 42 },
]

export const liveFeed: LiveFeedItem[] = [
  {
    id: '1',
    title: 'Order #DR4892 delivered',
    location: 'Rameswaram',
    time: 'Just now',
    tone: 'on-time',
  },
  {
    id: '2',
    title: 'Rider offline – Mandapam',
    location: 'Mandapam',
    time: '2m ago',
    tone: 'issue',
  },
  {
    id: '3',
    title: 'Doorstep try started',
    location: 'Ramanathapuram',
    time: '4m ago',
    tone: 'return',
  },
  {
    id: '4',
    title: 'Return pickup done #4799',
    location: 'Keelakarai',
    time: '8m ago',
    tone: 'on-time',
  },
  {
    id: '5',
    title: 'Hub stock alert – Shirts XL',
    location: 'Devipattinam',
    time: '12m ago',
    tone: 'pending',
  },
  {
    id: '6',
    title: 'New order batch received',
    location: 'Periyapattinam',
    time: '15m ago',
    tone: 'return',
  },
]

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

export function getHubById(hubId: string) {
  return mapHubs.find((hub) => hub.id === hubId)
}

function scaleTrend(base: OrderTrendPoint[], factor: number): OrderTrendPoint[] {
  return base.map((point) => ({
    ...point,
    orders: Math.max(1, Math.round(point.orders * factor)),
  }))
}

function scaleWeekly(
  base: WeeklyRevenuePoint[],
  factor: number,
): WeeklyRevenuePoint[] {
  return base.map((point) => ({
    ...point,
    revenue: Math.max(1000, Math.round(point.revenue * factor)),
  }))
}

export function getHubDetail(hubId: string): HubDetail | null {
  const hub = getHubById(hubId)
  if (!hub) return null

  const factor = hub.orders / 184
  const revenueLakhs = (1.2 * factor).toFixed(1)
  const profit = Math.round(30000 * factor).toLocaleString('en-IN')
  const sla =
    hub.health === 'critical' ? '78%' : hub.health === 'warning' ? '86%' : '94%'
  const returnRate =
    hub.health === 'critical'
      ? '11.4%'
      : hub.health === 'warning'
        ? '8.1%'
        : '6.2%'

  const metrics: HubMetric[] = [
    {
      id: 'revenue',
      label: 'Revenue Today',
      value: `₹${revenueLakhs}L`,
      valueColor: 'text-[#65a30d]',
      icon: Wallet,
      iconBg: 'bg-lime-100',
      iconColor: 'text-lime-600',
    },
    {
      id: 'orders',
      label: 'Orders Today',
      value: String(hub.orders),
      valueColor: 'text-violet-600',
      icon: ShoppingBag,
      iconBg: 'bg-violet-100',
      iconColor: 'text-violet-600',
      live: true,
    },
    {
      id: 'profit',
      label: 'Profit Today',
      value: `₹${profit}`,
      valueColor: 'text-sky-600',
      icon: TrendingUp,
      iconBg: 'bg-sky-100',
      iconColor: 'text-sky-600',
    },
    {
      id: 'sla',
      label: 'Delivery SLA',
      value: sla,
      valueColor: 'text-[#65a30d]',
      icon: CheckCircle2,
      iconBg: 'bg-lime-100',
      iconColor: 'text-lime-600',
    },
    {
      id: 'returns',
      label: 'Return Rate',
      value: returnRate,
      valueColor: 'text-red-500',
      icon: RefreshCw,
      iconBg: 'bg-red-100',
      iconColor: 'text-red-500',
    },
    {
      id: 'riders',
      label: 'Active Riders',
      value: String(hub.riders),
      valueColor: 'text-amber-500',
      icon: Bike,
      iconBg: 'bg-amber-100',
      iconColor: 'text-amber-500',
      live: true,
    },
  ]

  return {
    hub,
    metrics,
    orderTrend: scaleTrend(hubOrderTrend, factor),
    categories: hubCategories,
    weeklyRevenue: scaleWeekly(hubWeeklyRevenue, factor),
    activity: hubActivity.map((item) => ({
      ...item,
      description: item.description.replace('hub', hub.shortName),
    })),
    auditLog: hubAuditLog,
  }
}
