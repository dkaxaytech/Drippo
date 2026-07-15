import { HubActivityTimeline } from '@/components/live-hub-map/hub-activity-timeline'
import { HubAuditLog } from '@/components/live-hub-map/hub-audit-log'
import { HubCategoriesChart } from '@/components/live-hub-map/hub-categories-chart'
import { HubMetricCard } from '@/components/live-hub-map/hub-metric-card'
import { HubOrderTrendChart } from '@/components/live-hub-map/hub-order-trend-chart'
import { HubPageHeader } from '@/components/live-hub-map/hub-page-header'
import { HubTabs } from '@/components/live-hub-map/hub-tabs'
import { HubWeeklyRevenueChart } from '@/components/live-hub-map/hub-weekly-revenue-chart'
import { hubMetrics } from '@/lib/mock/live-hub'

export function LiveHubMapPage() {
  return (
    <div className="space-y-5">
      <HubPageHeader />
      <HubTabs />

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
        {hubMetrics.map((metric) => (
          <HubMetricCard key={metric.id} metric={metric} />
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <HubOrderTrendChart />
        </div>
        <div className="lg:col-span-2">
          <HubCategoriesChart />
        </div>
      </div>

      <HubWeeklyRevenueChart />

      <div className="grid gap-4 lg:grid-cols-2">
        <HubActivityTimeline />
        <HubAuditLog />
      </div>
    </div>
  )
}
