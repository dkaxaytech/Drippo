import { useState } from 'react'

import { SupportAuditLog } from '@/components/support/support-audit-log'
import { SupportConversation } from '@/components/support/support-conversation'
import { SupportCustomerInfo } from '@/components/support/support-customer-info'
import { SupportEscalationTimeline } from '@/components/support/support-escalation-timeline'
import { SupportPageHeader } from '@/components/support/support-page-header'
import { SupportTabs } from '@/components/support/support-tabs'
import type { SupportTab } from '@/lib/mock/support'

export function SupportPage() {
  const [activeTab, setActiveTab] = useState<SupportTab>('Overview')

  return (
    <div className="space-y-5">
      <SupportPageHeader />
      <SupportTabs activeTab={activeTab} onTabChange={setActiveTab} />

      {activeTab === 'Overview' && <SupportConversation />}
      {activeTab === 'Timeline' && <SupportEscalationTimeline />}
      {activeTab === 'Customer Info' && <SupportCustomerInfo />}
      {activeTab === 'Audit Log' && <SupportAuditLog />}
    </div>
  )
}
