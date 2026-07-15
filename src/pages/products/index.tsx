import { ProductMetricCard } from '@/components/products/product-metric-card'
import { ProductPageHeader } from '@/components/products/product-page-header'
import { ProductRecentOrders } from '@/components/products/product-recent-orders'
import { ProductSalesChart } from '@/components/products/product-sales-chart'
import { ProductStockByHub } from '@/components/products/product-stock-by-hub'
import { ProductSummaryCard } from '@/components/products/product-summary-card'
import { ProductTabs } from '@/components/products/product-tabs'
import { productMetrics } from '@/lib/mock/products'

export function ProductsPage() {
  return (
    <div className="space-y-5">
      <ProductPageHeader />

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
        {productMetrics.map((metric) => (
          <ProductMetricCard key={metric.id} metric={metric} />
        ))}
      </div>

      <ProductTabs />

      <div className="grid gap-4 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <ProductSummaryCard />
        </div>
        <div className="space-y-4 lg:col-span-3">
          <ProductSalesChart />
          <ProductStockByHub />
        </div>
      </div>

      <ProductRecentOrders />
    </div>
  )
}
