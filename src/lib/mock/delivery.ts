import {
  Bike,
  Clock,
  MapPin,
  Package,
  type LucideIcon,
} from 'lucide-react'

export type DeliveryMetric = {
  id: string
  label: string
  value: string
  valueColor: string
  icon: LucideIcon
  iconBg: string
  iconColor: string
}

export type DeliveryDetailRow = {
  label: string
  value: string
}

export type TimelineStep = {
  id: string
  title: string
  time: string
  status: 'done' | 'current' | 'upcoming'
}

export const deliveryTabs = [
  'Overview',
  'Timeline',
  'Issue Log',
  'Customer Info',
] as const

export const deliveryDetail = {
  id: 'DR4892',
  title: 'Delivery DR4892',
  status: 'On Track',
  tracking: 'LIVE TRACKING',
}

export const deliveryMetrics: DeliveryMetric[] = [
  {
    id: 'eta',
    label: 'ETA',
    value: '5 min',
    valueColor: 'text-slate-900',
    icon: Clock,
    iconBg: 'bg-lime-100',
    iconColor: 'text-lime-600',
  },
  {
    id: 'rider',
    label: 'Rider',
    value: 'Karthik M.',
    valueColor: 'text-violet-600',
    icon: Bike,
    iconBg: 'bg-violet-100',
    iconColor: 'text-violet-600',
  },
  {
    id: 'hub',
    label: 'Hub',
    value: 'Rameswaram',
    valueColor: 'text-sky-600',
    icon: MapPin,
    iconBg: 'bg-sky-100',
    iconColor: 'text-sky-600',
  },
  {
    id: 'product',
    label: 'Product',
    value: 'Floral Kurti',
    valueColor: 'text-amber-600',
    icon: Package,
    iconBg: 'bg-amber-100',
    iconColor: 'text-amber-500',
  },
]

export const deliveryInfo: DeliveryDetailRow[] = [
  { label: 'Order ID', value: 'DR4892' },
  { label: 'Customer', value: 'Priya S.' },
  { label: 'Product', value: 'Floral Kurti Set' },
  { label: 'Hub Origin', value: 'Rameswaram' },
  { label: 'Rider Name', value: 'Karthik M.' },
  { label: 'Order Time', value: '2:00 PM, 17 Jun 2026' },
]

export const deliveryTimeline: TimelineStep[] = [
  { id: '1', title: 'Order Placed', time: '2:00 PM', status: 'done' },
  { id: '2', title: 'Hub Accepted', time: '2:02 PM', status: 'done' },
  { id: '3', title: 'Rider Assigned', time: '2:05 PM', status: 'done' },
  { id: '4', title: 'Picked Up from Hub', time: '2:12 PM', status: 'done' },
  { id: '5', title: 'Out for Delivery', time: '2:15 PM', status: 'done' },
  {
    id: '6',
    title: 'Doorstep Try Initiated',
    time: '2:38 PM',
    status: 'current',
  },
  {
    id: '7',
    title: 'Delivered / Return',
    time: 'Est. 3:00 PM',
    status: 'upcoming',
  },
]
