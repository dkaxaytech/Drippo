import {
  BarChart3,
  Bike,
  Handshake,
  Headphones,
  LayoutDashboard,
  Map,
  Settings,
  Shirt,
  Smartphone,
  Wallet,
  type LucideIcon,
} from 'lucide-react'

import { ROUTES } from '@/lib/constants'

export type NavItem = {
  label: string
  href: string
  icon: LucideIcon
}

export const mainNavItems: NavItem[] = [
  { label: 'Dashboard Overview', href: ROUTES.dashboard, icon: LayoutDashboard },
  { label: 'Live Hub Map', href: ROUTES.liveHubMap, icon: Map },
  { label: 'Partnership Management', href: ROUTES.partnerships, icon: Handshake },
  { label: 'Product Management', href: ROUTES.products, icon: Shirt },
  { label: 'Delivery Management', href: ROUTES.delivery, icon: Bike },
  { label: 'App Preview & Content', href: ROUTES.appPreview, icon: Smartphone },
  { label: 'Support Center', href: ROUTES.support, icon: Headphones },
  { label: 'Analytics & Reports', href: ROUTES.analytics, icon: BarChart3 },
  { label: 'Finance & Payouts', href: ROUTES.finance, icon: Wallet },
  { label: 'Settings', href: ROUTES.settings, icon: Settings },
]

export const secondaryNavItems: NavItem[] = []

export const allNavItems = [...mainNavItems]
