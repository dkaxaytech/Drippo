import { useState } from 'react'

import { AiSettingsPanel } from '@/components/settings/ai-settings-panel'
import { AuditLogsPanel } from '@/components/settings/audit-logs-panel'
import { DeliveryRulesPanel } from '@/components/settings/delivery-rules-panel'
import { NotificationsPanel } from '@/components/settings/notifications-panel'
import { ReturnRulesPanel } from '@/components/settings/return-rules-panel'
import { SecurityPanel } from '@/components/settings/security-panel'
import { SettingsSidebar } from '@/components/settings/settings-sidebar'
import { TeamRolesPanel } from '@/components/settings/team-roles-panel'
import {
  settingsSectionCopy,
  type SettingsNavId,
} from '@/lib/mock/settings'

export function SettingsPage() {
  const [activeSection, setActiveSection] =
    useState<SettingsNavId>('ai-settings')

  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-start">
      <SettingsSidebar activeId={activeSection} onSelect={setActiveSection} />

      <div className="min-w-0 flex-1">
        {activeSection === 'team' ? (
          <TeamRolesPanel />
        ) : activeSection === 'delivery-rules' ? (
          <DeliveryRulesPanel />
        ) : activeSection === 'return-rules' ? (
          <ReturnRulesPanel />
        ) : activeSection === 'notifications' ? (
          <NotificationsPanel />
        ) : activeSection === 'security' ? (
          <SecurityPanel />
        ) : activeSection === 'audit' ? (
          <AuditLogsPanel />
        ) : activeSection === 'ai-settings' ? (
          <AiSettingsPanel />
        ) : (
          <div className="space-y-4">
            <h2 className="text-xl font-bold tracking-tight text-slate-900">
              {settingsSectionCopy[activeSection].title}
            </h2>
            <div className="flex min-h-[360px] items-center justify-center rounded-2xl border border-slate-100 bg-white p-6 shadow-card">
              <p className="text-sm text-slate-400">
                {settingsSectionCopy[activeSection].placeholder}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
