import { AnalyticsMetricCard } from '@/components/analytics/analytics-metric-card'
import { AnalyticsReportsPanel } from '@/components/analytics/analytics-reports-panel'
import { DemandHeatmap } from '@/components/analytics/demand-heatmap'
import { analyticsMetrics } from '@/lib/mock/analytics'

export function AnalyticsPage() {
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {analyticsMetrics.map((metric) => (
          <AnalyticsMetricCard key={metric.id} {...metric} />
        ))}
      </div>

      <AnalyticsReportsPanel />
      <DemandHeatmap />
    </div>
  )
}
