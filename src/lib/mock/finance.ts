import {
  Activity,
  Receipt,
  TrendingUp,
  Wallet,
  type LucideIcon,
} from 'lucide-react'

export type FinanceMetric = {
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

export type HubFinancePoint = {
  hub: string
  revenue: number
  profit: number
  expense: number
}

export type FinanceReport = {
  id: string
  label: string
  value: string
  meta: string
  dotColor: string
}

export type FinanceTransaction = {
  id: string
  txnId: string
  partner: string
  type: 'Settlement' | 'Commission' | 'Refund'
  amount: string
  date: string
  status: 'completed' | 'processing'
}

export const financeHubFilters = ['Overall', 'Main Hub', 'Mini Hub'] as const

export const financeMetrics: FinanceMetric[] = [
  {
    id: 'sales',
    label: 'Total Sales',
    value: '₹48.2L',
    valueColor: 'text-[#65a30d]',
    change: '+14.2% vs last month',
    changeTone: 'positive',
    icon: Wallet,
    iconBg: 'bg-lime-100',
    iconColor: 'text-[#65a30d]',
  },
  {
    id: 'profit',
    label: 'Total Profit',
    value: '₹12.05L',
    valueColor: 'text-violet-600',
    change: '+18.4% vs last month',
    changeTone: 'positive',
    icon: TrendingUp,
    iconBg: 'bg-violet-100',
    iconColor: 'text-violet-600',
  },
  {
    id: 'expenses',
    label: 'Expenses',
    value: '₹9.6L',
    valueColor: 'text-amber-500',
    change: '+3.1% vs last month',
    changeTone: 'negative',
    icon: Receipt,
    iconBg: 'bg-amber-100',
    iconColor: 'text-amber-500',
  },
  {
    id: 'net',
    label: 'Net Profit',
    value: '₹2.45L',
    valueColor: 'text-sky-500',
    change: '+22.7% vs last month',
    changeTone: 'positive',
    icon: Activity,
    iconBg: 'bg-sky-100',
    iconColor: 'text-sky-500',
  },
]

export const hubFinanceData: HubFinancePoint[] = [
  { hub: 'Ramanathapuram', revenue: 118, profit: 82, expense: 42 },
  { hub: 'Rameswaram', revenue: 102, profit: 70, expense: 38 },
  { hub: 'Keelakarai', revenue: 86, profit: 58, expense: 34 },
  { hub: 'Mandapam', revenue: 94, profit: 65, expense: 36 },
  { hub: 'Devipattinam', revenue: 76, profit: 50, expense: 28 },
  { hub: 'Periyapattinam', revenue: 80, profit: 54, expense: 30 },
]

export const profitExample = [
  { label: '20 Orders', value: '' },
  { label: '₹10,000 Revenue', value: '' },
  { label: '₹2,500 DRIPPO Commission (25%)', value: '' },
  { label: '₹7,500 Partner Share (75%)', value: '' },
]

export const financeReports: FinanceReport[] = [
  {
    id: 'commission',
    label: 'Commission',
    value: '₹4.82L',
    meta: '18,420 orders',
    dotColor: 'bg-[#84cc16]',
  },
  {
    id: 'settlement',
    label: 'Partner Settlement',
    value: '₹38.4L',
    meta: '312 partners',
    dotColor: 'bg-violet-500',
  },
  {
    id: 'refunds',
    label: 'Refunds',
    value: '₹1.27L',
    meta: '1,274 returns',
    dotColor: 'bg-red-500',
  },
]

export const recentTransactions: FinanceTransaction[] = [
  {
    id: '1',
    txnId: 'TXN8821',
    partner: 'Silk House Rameswaram',
    type: 'Settlement',
    amount: '₹45,600',
    date: '17 Jun 2026',
    status: 'completed',
  },
  {
    id: '2',
    txnId: 'TXN8820',
    partner: 'Fashion Street Main Hub',
    type: 'Commission',
    amount: '₹9,200',
    date: '17 Jun 2026',
    status: 'completed',
  },
  {
    id: '3',
    txnId: 'TXN8819',
    partner: 'Order #DR4790',
    type: 'Refund',
    amount: '₹2,400',
    date: '16 Jun 2026',
    status: 'processing',
  },
]
