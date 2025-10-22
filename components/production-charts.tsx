"use client"

import { Card } from "@/components/ui/card"
import { Area, AreaChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

const productionData = [
  { time: "00:00", production: 120, target: 150 },
  { time: "02:00", production: 135, target: 150 },
  { time: "04:00", production: 145, target: 150 },
  { time: "06:00", production: 155, target: 150 },
  { time: "08:00", production: 165, target: 150 },
  { time: "10:00", production: 158, target: 150 },
  { time: "12:00", production: 170, target: 150 },
  { time: "14:00", production: 162, target: 150 },
  { time: "16:00", production: 175, target: 150 },
  { time: "18:00", production: 168, target: 150 },
  { time: "20:00", production: 155, target: 150 },
  { time: "22:00", production: 148, target: 150 },
]

const chartConfig = {
  production: {
    label: "실제 생산량",
    color: "hsl(var(--chart-1))",
  },
  target: {
    label: "목표 생산량",
    color: "hsl(var(--chart-3))",
  },
}

export function ProductionCharts() {
  return (
    <Card className="p-6">
      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-semibold text-foreground">시간별 생산량</h3>
          <p className="text-sm text-muted-foreground">24시간 생산 추이</p>
        </div>
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={productionData}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis dataKey="time" className="text-xs" tick={{ fill: "hsl(var(--muted-foreground))" }} />
              <YAxis className="text-xs" tick={{ fill: "hsl(var(--muted-foreground))" }} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Area
                type="monotone"
                dataKey="target"
                stroke="hsl(var(--chart-3))"
                fill="hsl(var(--chart-3))"
                fillOpacity={0.2}
                strokeWidth={2}
              />
              <Area
                type="monotone"
                dataKey="production"
                stroke="hsl(var(--chart-1))"
                fill="hsl(var(--chart-1))"
                fillOpacity={0.3}
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </ChartContainer>
      </div>
    </Card>
  )
}
