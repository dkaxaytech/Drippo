import { PartnerActivityTimeline } from '@/components/partnerships/partner-activity-timeline'
import { PartnerInfoCard } from '@/components/partnerships/partner-info-card'
import { PartnerMetricCard } from '@/components/partnerships/partner-metric-card'
import { PartnerPageHeader } from '@/components/partnerships/partner-page-header'
import { PartnerSupportHistory } from '@/components/partnerships/partner-support-history'
import { PartnerTabs } from '@/components/partnerships/partner-tabs'
import { PartnerTrendChart } from '@/components/partnerships/partner-trend-chart'
import { partnerMetrics } from '@/lib/mock/partnerships'

export function PartnershipsPage() {
  return (
    <div className="space-y-5">
      <PartnerPageHeader />

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
        {partnerMetrics.map((metric) => (
          <PartnerMetricCard key={metric.id} metric={metric} />
        ))}
      </div>

      <PartnerTabs />

      <div className="grid gap-4 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <PartnerTrendChart />
        </div>
        <div className="lg:col-span-2">
          <PartnerInfoCard />
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <PartnerActivityTimeline />
        <PartnerSupportHistory />
      </div>
    </div>
  )
}
