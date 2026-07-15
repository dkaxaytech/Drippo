import { FinanceMetricCard } from '@/components/finance/finance-metric-card'
import { FinanceReportsCard } from '@/components/finance/finance-reports-card'
import { HubFinanceChart } from '@/components/finance/hub-finance-chart'
import { ProfitCalculationBanner } from '@/components/finance/profit-calculation-banner'
import { RecentTransactionsTable } from '@/components/finance/recent-transactions-table'
import { financeMetrics } from '@/lib/mock/finance'

export function FinancePage() {
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {financeMetrics.map((metric) => (
          <FinanceMetricCard key={metric.id} {...metric} />
        ))}
      </div>

      <HubFinanceChart />
      <ProfitCalculationBanner />

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <FinanceReportsCard />
        </div>
        <div className="lg:col-span-2">
          <RecentTransactionsTable />
        </div>
      </div>
    </div>
  )
}
