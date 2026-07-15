export type SupportTab =
  | 'Overview'
  | 'Timeline'
  | 'Customer Info'
  | 'Audit Log'

export type ChatMessage = {
  id: string
  author: string
  role: 'agent' | 'hub' | 'customer' | 'admin'
  initial: string
  avatarColor: string
  time: string
  message: string
  align: 'left' | 'right'
}

export type EscalationStep = {
  id: string
  title: string
  time: string
  status: 'done' | 'current' | 'pending'
}

export type CustomerDetail = {
  label: string
  value: string
}

export type AuditEntry = {
  id: string
  initial: string
  title: string
  meta: string
}

export const supportTabs: SupportTab[] = [
  'Overview',
  'Timeline',
  'Customer Info',
  'Audit Log',
]

export const supportTicket = {
  id: 'TKT1041',
  title: 'Ticket TKT1041',
  status: 'open',
  priority: 'medium priority',
  hub: 'Main Hub',
  age: '5h ago',
  subject: 'Wrong product delivered – Shirt size issue',
  customer: 'Anand Raj',
  assignee: 'Agent Ravi',
}

export const supportMessages: ChatMessage[] = [
  {
    id: '1',
    author: 'Support Agent',
    role: 'agent',
    initial: 'S',
    avatarColor: 'bg-violet-500',
    time: '2h ago',
    message: 'We have escalated this to the hub manager.',
    align: 'left',
  },
  {
    id: '2',
    author: 'Hub Manager',
    role: 'hub',
    initial: 'H',
    avatarColor: 'bg-orange-500',
    time: '1h ago',
    message: 'Rider reassigned. Delivery expected in 30 minutes.',
    align: 'left',
  },
  {
    id: '3',
    author: 'Customer',
    role: 'customer',
    initial: 'C',
    avatarColor: 'bg-pink-500',
    time: '30m ago',
    message: 'Still not received. Please resolve ASAP.',
    align: 'right',
  },
  {
    id: '4',
    author: 'Super Admin',
    role: 'admin',
    initial: 'S',
    avatarColor: 'bg-[#84cc16]',
    time: '15m ago',
    message: 'Monitoring the issue. Escalated to priority queue.',
    align: 'left',
  },
]

export const escalationTimeline: EscalationStep[] = [
  {
    id: '1',
    title: 'Ticket Opened',
    time: '3h ago',
    status: 'done',
  },
  {
    id: '2',
    title: 'Auto-assigned to Support Agent',
    time: '3h ago',
    status: 'done',
  },
  {
    id: '3',
    title: 'Escalated to Hub Manager',
    time: '2h ago',
    status: 'done',
  },
  {
    id: '4',
    title: 'Hub Manager Responded',
    time: '1h ago',
    status: 'done',
  },
  {
    id: '5',
    title: 'Escalated to Super Admin',
    time: 'Now',
    status: 'current',
  },
  {
    id: '6',
    title: 'Resolution & Close',
    time: 'Pending',
    status: 'pending',
  },
]

export const customerDetails: CustomerDetail[] = [
  { label: 'Name', value: 'Anand Raj' },
  { label: 'Phone', value: '+91 98760 00001' },
  { label: 'Address', value: '12, Gandhi Nagar, Ramanathapuram' },
  { label: 'Total Orders', value: '14 orders' },
  { label: 'Open Tickets', value: '1 (current)' },
  { label: 'Customer Since', value: 'March 2026' },
]

export const auditLog: AuditEntry[] = [
  {
    id: '1',
    initial: 'S',
    title: 'Ticket TKT1042 auto-created via app',
    meta: 'System · 3h ago',
  },
  {
    id: '2',
    initial: 'S',
    title: 'Assigned ticket to Agent Ravi',
    meta: 'Support Agent · 3h ago',
  },
  {
    id: '3',
    initial: 'A',
    title: 'Contacted customer – delay confirmed',
    meta: 'Agent Ravi · 2.5h ago',
  },
  {
    id: '4',
    initial: 'A',
    title: 'Escalated to Hub Manager (Mandapam)',
    meta: 'Agent Ravi · 2h ago',
  },
  {
    id: '5',
    initial: 'H',
    title: 'Rider reassigned – new ETA 45 min',
    meta: 'Hub Manager · 1h ago',
  },
  {
    id: '6',
    initial: 'S',
    title: 'Ticket escalated – monitoring',
    meta: 'Super Admin · 30m ago',
  },
]
