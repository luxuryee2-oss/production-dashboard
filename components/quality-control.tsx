"use client"

import { Card } from "@/components/ui/card"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer, Legend } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

const qualityData = [
  { category: "외관 검사", pass: 485, fail: 5 },
  { category: "전기 테스트", pass: 478, fail: 12 },
  { category: "내구성 시험", pass: 482, fail: 8 },
  { category: "치수 검사", pass: 487, fail: 3 },
  { category: "최종 검수", pass: 475, fail: 15 },
]

const chartConfig = {
  pass: {
    label: "합격",
    color: "hsl(var(--chart-2))",
  },
  fail: {
    label: "불합격",
    color: "hsl(var(--chart-4))",
  },
}

export function QualityControl() {
  return (
    <Card className="p-6">
      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-semibold text-foreground">품질 검사 현황</h3>
          <p className="text-sm text-muted-foreground">검사 항목별 합격/불합격 현황</p>
        </div>
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={qualityData}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis dataKey="category" className="text-xs" tick={{ fill: "hsl(var(--muted-foreground))" }} />
              <YAxis className="text-xs" tick={{ fill: "hsl(var(--muted-foreground))" }} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Legend />
              <Bar dataKey="pass" fill="hsl(var(--chart-2))" radius={[4, 4, 0, 0]} />
              <Bar dataKey="fail" fill="hsl(var(--chart-4))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </div>
    </Card>
  )
}
