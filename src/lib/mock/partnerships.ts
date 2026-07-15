import {
  Boxes,
  RefreshCw,
  ShoppingBag,
  Star,
  TrendingUp,
  type LucideIcon,
} from 'lucide-react'

export type PartnerMetric = {
  id: string
  label: string
  value: string
  valueColor: string
  icon: LucideIcon
  iconBg: string
  iconColor: string
}

export type PartnerTrendPoint = {
  month: string
  revenue: number
}

export type PartnerInfoRow = {
  label: string
  value: string
}

export type PartnerActivity = {
  id: string
  title: string
  time: string
  tone: 'success' | 'info' | 'warning'
}

export type PartnerSupportTicket = {
  id: string
  code: string
  description: string
  date: string
}

export const partnerTabs = [
  'Overview',
  'Products',
  'Performance',
  'Documents',
  'Terms & Conditions',
  'Support History',
] as const

export const partnerDetail = {
  name: 'Silk House Rameswaram',
  initials: 'SH',
  location: 'Rameswaram · Sarees',
  status: 'Active',
  rating: '4.6',
}

export const partnerMetrics: PartnerMetric[] = [
  {
    id: 'orders',
    label: 'Total Orders',
    value: '241',
    valueColor: 'text-[#65a30d]',
    icon: ShoppingBag,
    iconBg: 'bg-lime-100',
    iconColor: 'text-lime-600',
  },
  {
    id: 'revenue',
    label: 'Total Revenue',
    value: '₹1.2L',
    valueColor: 'text-violet-600',
    icon: TrendingUp,
    iconBg: 'bg-violet-100',
    iconColor: 'text-violet-600',
  },
  {
    id: 'products',
    label: 'Active Products',
    value: '48',
    valueColor: 'text-amber-500',
    icon: Boxes,
    iconBg: 'bg-amber-100',
    iconColor: 'text-amber-500',
  },
  {
    id: 'returns',
    label: 'Return Rate',
    value: '5.1%',
    valueColor: 'text-red-500',
    icon: RefreshCw,
    iconBg: 'bg-red-100',
    iconColor: 'text-red-500',
  },
  {
    id: 'score',
    label: 'Partnership Score',
    value: '94/100',
    valueColor: 'text-sky-600',
    icon: Star,
    iconBg: 'bg-sky-100',
    iconColor: 'text-sky-600',
  },
]

export const partnerTrend: PartnerTrendPoint[] = [
  { month: 'Feb', revenue: 42000 },
  { month: 'Mar', revenue: 58000 },
  { month: 'Apr', revenue: 72000 },
  { month: 'May', revenue: 95000 },
  { month: 'Jun', revenue: 120000 },
]

export const partnerInfo: PartnerInfoRow[] = [
  { label: 'Hub', value: 'Rameswaram Hub' },
  { label: 'Category', value: 'Sarees' },
  { label: 'Location', value: 'Rameswaram' },
  { label: 'Joined', value: 'January 2026' },
  { label: 'Agreement', value: '6-month contract' },
  { label: 'Settlement', value: 'Weekly' },
]

export const partnerActivity: PartnerActivity[] = [
  {
    id: '1',
    title: 'New product batch approved – 12 SKUs',
    time: '2d ago',
    tone: 'success',
  },
  {
    id: '2',
    title: 'Monthly settlement processed – ₹62,000',
    time: '5d ago',
    tone: 'info',
  },
  {
    id: '3',
    title: 'Partner renewed agreement for 6 months',
    time: '1w ago',
    tone: 'success',
  },
  {
    id: '4',
    title: 'Return rate spike flagged – 3 products reviewed',
    time: '2w ago',
    tone: 'warning',
  },
]

export const partnerSupport: PartnerSupportTicket[] = [
  {
    id: '1',
    code: 'TKT1021',
    description: 'Payment delay – resolved',
    date: '10 Jun 2026',
  },
  {
    id: '2',
    code: 'TKT1008',
    description: 'Product listing rejected – resubmitted',
    date: '1 Jun 2026',
  },
  {
    id: '3',
    code: 'TKT0991',
    description: 'Hub assignment change request',
    date: '20 May 2026',
  },
]
