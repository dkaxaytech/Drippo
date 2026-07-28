import { Navigate, useParams } from 'react-router-dom'

import { HubActivityTimeline } from '@/components/live-hub-map/hub-activity-timeline'
import { HubAuditLog } from '@/components/live-hub-map/hub-audit-log'
import { HubCategoriesChart } from '@/components/live-hub-map/hub-categories-chart'
import { HubMetricCard } from '@/components/live-hub-map/hub-metric-card'
import { HubOrderTrendChart } from '@/components/live-hub-map/hub-order-trend-chart'
import { HubPageHeader } from '@/components/live-hub-map/hub-page-header'
import { HubTabs } from '@/components/live-hub-map/hub-tabs'
import { HubWeeklyRevenueChart } from '@/components/live-hub-map/hub-weekly-revenue-chart'
import { ROUTES } from '@/lib/constants'
import { getHubDetail } from '@/lib/mock/live-hub'

export function LiveHubDetailPage() {
  const { hubId = '' } = useParams<{ hubId: string }>()
  const detail = getHubDetail(hubId)

  if (!detail) {
    return <Navigate to={ROUTES.liveHubMap} replace />
  }

  return (
    <div className="space-y-5">
      <HubPageHeader hub={detail.hub} />
      <HubTabs />

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
        {detail.metrics.map((metric) => (
          <HubMetricCard key={metric.id} metric={metric} />
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <HubOrderTrendChart data={detail.orderTrend} />
        </div>
        <div className="lg:col-span-2">
          <HubCategoriesChart data={detail.categories} />
        </div>
      </div>

      <HubWeeklyRevenueChart data={detail.weeklyRevenue} />

      <div className="grid gap-4 lg:grid-cols-2">
        <HubActivityTimeline items={detail.activity} />
        <HubAuditLog items={detail.auditLog} />
      </div>
    </div>
  )
}
