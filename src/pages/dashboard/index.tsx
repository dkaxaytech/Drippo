import { LiveAlertBanner } from '@/components/dashboard/live-alert-banner'
import { MetricCard } from '@/components/dashboard/metric-card'
import { QuickStats } from '@/components/dashboard/quick-stats'
import { RevenueTrendChart } from '@/components/dashboard/revenue-trend-chart'
import { TopProducts } from '@/components/dashboard/top-products'
import { TopShops } from '@/components/dashboard/top-shops'
import { metricCards } from '@/lib/mock/dashboard'

export function DashboardPage() {
  return (
    <div className="space-y-4 lg:space-y-5">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
        {metricCards.map((metric) => (
          <MetricCard key={metric.id} metric={metric} />
        ))}
      </div>

      <LiveAlertBanner />

      <div className="grid gap-4 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <QuickStats />
        </div>
        <div className="lg:col-span-3">
          <RevenueTrendChart />
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <TopShops />
        <TopProducts />
      </div>
    </div>
  )
}
