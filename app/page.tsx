import { ProductionHeader } from "@/components/production-header"
import { ProductionMetrics } from "@/components/production-metrics"
import { ProductionCharts } from "@/components/production-charts"
import { MachineStatus } from "@/components/machine-status"
import { QualityControl } from "@/components/quality-control"
import { ProductCategories } from "@/components/product-categories"

export default function ProductionDashboard() {
  return (
    <div className="min-h-screen bg-background">
      <ProductionHeader />
      <main className="container mx-auto p-4 md:p-6 lg:p-8 space-y-6">
        <ProductionMetrics />
        <ProductCategories />
        <div className="grid gap-6 lg:grid-cols-2">
          <ProductionCharts />
          <MachineStatus />
        </div>
        <QualityControl />
      </main>
    </div>
  )
}
