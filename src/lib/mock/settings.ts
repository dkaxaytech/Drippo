import {
  Bike,
  Bell,
  ClipboardList,
  Cpu,
  Eye,
  Headphones,
  Lock,
  MapPinned,
  Palette,
  RotateCcw,
  Shield,
  Store,
  Users,
  Wallet,
  type LucideIcon,
} from 'lucide-react'

export type SettingsNavId =
  | 'team'
  | 'permissions'
  | 'delivery-rules'
  | 'return-rules'
  | 'notifications'
  | 'branding'
  | 'security'
  | 'audit'
  | 'ai-settings'

export type SettingsNavItem = {
  id: SettingsNavId
  label: string
  icon: LucideIcon
}

export type RoleCard = {
  id: string
  name: string
  members: number
  description: string
  badge: string
  icon: LucideIcon
  iconBg: string
  iconColor: string
  badgeBg: string
  badgeColor: string
}

export type DeliveryRuleField = {
  id: string
  label: string
  value: string
  unit: string
  unitPosition?: 'prefix' | 'suffix'
}

export type NotificationSetting = {
  id: string
  title: string
  channels: string
  enabled: boolean
}

export type SecuritySetting = {
  id: string
  title: string
  description: string
  status: 'Enabled' | 'Disabled'
}

export type AuditLogEntry = {
  id: string
  title: string
  detail: string
  actor: string
  timestamp: string
}

export type AiSetting = {
  id: string
  title: string
  description: string
  accuracy: number
  enabled: boolean
}

export const settingsNavItems: SettingsNavItem[] = [
  { id: 'team', label: 'Team & Roles', icon: Users },
  { id: 'permissions', label: 'Permissions', icon: Shield },
  { id: 'delivery-rules', label: 'Delivery Rules', icon: Bike },
  { id: 'return-rules', label: 'Return Rules', icon: RotateCcw },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'branding', label: 'Branding', icon: Palette },
  { id: 'security', label: 'Security', icon: Lock },
  { id: 'audit', label: 'Audit Logs', icon: ClipboardList },
  { id: 'ai-settings', label: 'AI Settings', icon: Cpu },
]

export const deliveryRuleFields: DeliveryRuleField[] = [
  { id: 'max-sla', label: 'Max Delivery Time (SLA)', value: '45', unit: 'minutes' },
  { id: 'delay-alert', label: 'Delay Threshold Alert', value: '30', unit: 'minutes' },
  { id: 'auto-reassign', label: 'Auto-reassign After', value: '15', unit: 'minutes' },
  { id: 'max-orders', label: 'Max Orders per Rider', value: '3', unit: 'orders' },
  { id: 'doorstep', label: 'Doorstep Try Duration', value: '20', unit: 'minutes' },
  { id: 'radius', label: 'Delivery Radius', value: '5', unit: 'km' },
]

export const returnRuleFields: DeliveryRuleField[] = [
  {
    id: 'return-window',
    label: 'Return Window',
    value: '24',
    unit: 'hours',
  },
  {
    id: 'auto-approve',
    label: 'Auto-approve Returns under',
    value: '500',
    unit: '₹',
    unitPosition: 'prefix',
  },
  {
    id: 'refund-time',
    label: 'Refund Processing Time',
    value: '2',
    unit: 'business days',
  },
  {
    id: 'high-return-alert',
    label: 'High Return Alert Threshold',
    value: '10',
    unit: '%',
  },
]

export const notificationSettings: NotificationSetting[] = [
  {
    id: 'new-order',
    title: 'New Order Alert',
    channels: 'Push + SMS',
    enabled: true,
  },
  {
    id: 'delivery-delay',
    title: 'Delivery Delay Alert',
    channels: 'Push + Email',
    enabled: true,
  },
  {
    id: 'hub-issue',
    title: 'Hub Issue Alert',
    channels: 'Push + SMS + Email',
    enabled: true,
  },
  {
    id: 'partner-approval',
    title: 'Partner Approval',
    channels: 'Email',
    enabled: true,
  },
  {
    id: 'low-stock',
    title: 'Low Stock Alert',
    channels: 'Push',
    enabled: false,
  },
  {
    id: 'daily-report',
    title: 'Daily Report',
    channels: 'Email',
    enabled: true,
  },
  {
    id: 'finance-summary',
    title: 'Finance Summary',
    channels: 'Email',
    enabled: false,
  },
]

export const securitySettings: SecuritySetting[] = [
  {
    id: '2fa',
    title: 'Two-Factor Authentication',
    description: 'Require 2FA for all admin logins',
    status: 'Enabled',
  },
  {
    id: 'session-timeout',
    title: 'Session Timeout',
    description: 'Auto-logout after 30 minutes of inactivity',
    status: 'Enabled',
  },
  {
    id: 'ip-allowlist',
    title: 'IP Allowlist',
    description: 'Restrict access to approved IP addresses',
    status: 'Disabled',
  },
  {
    id: 'login-alerts',
    title: 'Login Alerts',
    description: 'Email alert for new login events',
    status: 'Enabled',
  },
]

export const auditLogEntries: AuditLogEntry[] = [
  {
    id: '1',
    title: 'Partner Approved',
    detail: 'Silk House Rameswaram',
    actor: 'Super Admin',
    timestamp: '17 Jun 2026 - 14:32',
  },
  {
    id: '2',
    title: 'Product Deleted',
    detail: 'PRD089 - Old Shirt Stock',
    actor: 'Hub Manager',
    timestamp: '17 Jun 2026 - 13:15',
  },
  {
    id: '3',
    title: 'Role Permission Changed',
    detail: 'Finance Manager → Reports Access',
    actor: 'Super Admin',
    timestamp: '16 Jun 2026 - 18:45',
  },
  {
    id: '4',
    title: 'Bulk Upload',
    detail: '142 products via CSV',
    actor: 'Partner Manager',
    timestamp: '16 Jun 2026 - 11:00',
  },
  {
    id: '5',
    title: 'Offer Created',
    detail: 'Flash Friday - 50% off',
    actor: 'Super Admin',
    timestamp: '15 Jun 2026 - 09:30',
  },
]

export const aiSettings: AiSetting[] = [
  {
    id: 'demand-forecasting',
    title: 'Demand Forecasting',
    description: 'AI predicts demand per hub and category 7 days ahead',
    accuracy: 94,
    enabled: true,
  },
  {
    id: 'auto-restock',
    title: 'Auto-Restock Alerts',
    description: 'Smart alerts when inventory may run out in 48 hours',
    accuracy: 91,
    enabled: true,
  },
  {
    id: 'smart-rider',
    title: 'Smart Rider Assignment',
    description: 'AI assigns optimal riders based on location and load',
    accuracy: 96,
    enabled: true,
  },
  {
    id: 'return-pattern',
    title: 'Return Pattern Analysis',
    description: 'Detect high-return products and flag for review',
    accuracy: 88,
    enabled: false,
  },
  {
    id: 'price-optimization',
    title: 'Price Optimization',
    description: 'Suggest optimal pricing based on demand trends',
    accuracy: 85,
    enabled: false,
  },
  {
    id: 'support-auto',
    title: 'Support Auto-response',
    description: 'AI handles common support queries automatically',
    accuracy: 79,
    enabled: true,
  },
]

export const settingsSectionCopy: Record<
  Exclude<
    SettingsNavId,
    | 'team'
    | 'delivery-rules'
    | 'return-rules'
    | 'notifications'
    | 'security'
    | 'audit'
    | 'ai-settings'
  >,
  { title: string; placeholder: string }
> = {
  permissions: {
    title: 'Permissions',
    placeholder: 'Permissions settings panel coming soon',
  },
  branding: {
    title: 'Branding',
    placeholder: 'Branding settings panel coming soon',
  },
}

export const teamRoles: RoleCard[] = [
  {
    id: 'super-admin',
    name: 'Super Admin',
    members: 3,
    description: 'Complete platform control and configuration access.',
    badge: 'Full System Access',
    icon: Shield,
    iconBg: 'bg-sky-100',
    iconColor: 'text-sky-600',
    badgeBg: 'bg-sky-50',
    badgeColor: 'text-sky-700',
  },
  {
    id: 'hub-manager',
    name: 'Hub Manager',
    members: 12,
    description: 'Oversee hub performance, partners, and local operations.',
    badge: 'Manage Hub Ops',
    icon: Users,
    iconBg: 'bg-lime-100',
    iconColor: 'text-[#65a30d]',
    badgeBg: 'bg-lime-50',
    badgeColor: 'text-[#4d7c0f]',
  },
  {
    id: 'mini-hub-manager',
    name: 'Mini Hub Manager',
    members: 28,
    description: 'Run mini-hub inventory, orders, and daily workflows.',
    badge: 'Mini Hub Ops',
    icon: MapPinned,
    iconBg: 'bg-amber-100',
    iconColor: 'text-amber-600',
    badgeBg: 'bg-amber-50',
    badgeColor: 'text-amber-700',
  },
  {
    id: 'partner-manager',
    name: 'Partner Manager',
    members: 9,
    description: 'Onboard partners and manage settlement relationships.',
    badge: 'Manage Partners',
    icon: Store,
    iconBg: 'bg-orange-100',
    iconColor: 'text-orange-600',
    badgeBg: 'bg-orange-50',
    badgeColor: 'text-orange-700',
  },
  {
    id: 'delivery-admin',
    name: 'Delivery Admin',
    members: 15,
    description: 'Assign riders, track deliveries, and resolve SLAs.',
    badge: 'Delivery Control',
    icon: Bike,
    iconBg: 'bg-rose-100',
    iconColor: 'text-rose-600',
    badgeBg: 'bg-rose-50',
    badgeColor: 'text-rose-700',
  },
  {
    id: 'finance-admin',
    name: 'Finance Admin',
    members: 6,
    description: 'Handle payouts, commissions, and financial reports.',
    badge: 'Finance Access',
    icon: Wallet,
    iconBg: 'bg-cyan-100',
    iconColor: 'text-cyan-600',
    badgeBg: 'bg-cyan-50',
    badgeColor: 'text-cyan-700',
  },
  {
    id: 'support-agent',
    name: 'Support Agent',
    members: 22,
    description: 'Respond to tickets and escalate critical customer issues.',
    badge: 'Handle Tickets',
    icon: Headphones,
    iconBg: 'bg-violet-100',
    iconColor: 'text-violet-600',
    badgeBg: 'bg-violet-50',
    badgeColor: 'text-violet-700',
  },
  {
    id: 'viewer',
    name: 'Viewer',
    members: 18,
    description: 'View dashboards and reports without edit permissions.',
    badge: 'Read Only Access',
    icon: Eye,
    iconBg: 'bg-slate-100',
    iconColor: 'text-slate-500',
    badgeBg: 'bg-slate-50',
    badgeColor: 'text-slate-600',
  },
]
