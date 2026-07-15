import { DeliveryDetailsCard } from '@/components/delivery/delivery-details-card'
import { DeliveryMetricCard } from '@/components/delivery/delivery-metric-card'
import { DeliveryPageHeader } from '@/components/delivery/delivery-page-header'
import { DeliveryTabs } from '@/components/delivery/delivery-tabs'
import { DeliveryTimelineCard } from '@/components/delivery/delivery-timeline-card'
import { LiveLocationMap } from '@/components/delivery/live-location-map'
import { deliveryMetrics } from '@/lib/mock/delivery'

export function DeliveryPage() {
  return (
    <div className="space-y-5">
      <DeliveryPageHeader />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {deliveryMetrics.map((metric) => (
          <DeliveryMetricCard key={metric.id} metric={metric} />
        ))}
      </div>

      <DeliveryTabs />

      <LiveLocationMap />

      <div className="grid gap-4 lg:grid-cols-2">
        <DeliveryDetailsCard />
        <DeliveryTimelineCard />
      </div>
    </div>
  )
}
