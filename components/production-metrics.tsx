"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Package, TrendingUp, AlertTriangle, CheckCircle2 } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"

// 생산 이력 데이터
const productionHistory = [
  { time: "08:00", productName: "정션박스", partNumber: "JB-100A", quantity: 150, line: "라인 1", category: "정션박스" },
  { time: "08:30", productName: "W/H", partNumber: "WH-50", quantity: 120, line: "라인 3", category: "W/H" },
  { time: "09:00", productName: "초음파", partNumber: "US-A10", quantity: 95, line: "라인 7", category: "초음파" },
  { time: "10:00", productName: "정션박스", partNumber: "JB-200B", quantity: 180, line: "라인 1", category: "정션박스" },
  { time: "10:30", productName: "이더넷", partNumber: "ETH-G2", quantity: 185, line: "라인 5", category: "이더넷" },
  { time: "11:00", productName: "W/H", partNumber: "WH-75", quantity: 145, line: "라인 3", category: "W/H" },
  { time: "12:00", productName: "정션박스", partNumber: "JB-100A", quantity: 165, line: "라인 2", category: "정션박스" },
  { time: "13:00", productName: "초음파", partNumber: "US-A10", quantity: 90, line: "라인 8", category: "초음파" },
  { time: "14:00", productName: "이더넷", partNumber: "ETH-G3", quantity: 162, line: "라인 5", category: "이더넷" },
  { time: "15:00", productName: "W/H", partNumber: "WH-100", quantity: 110, line: "라인 3", category: "W/H" },
  { time: "16:00", productName: "정션박스", partNumber: "JB-300C", quantity: 140, line: "라인 1", category: "정션박스" },
  { time: "17:00", productName: "이더넷", partNumber: "ETH-G2", quantity: 170, line: "라인 6", category: "이더넷" },
]

// 불량 제품 데이터
const defectiveProducts = [
  { partNumber: "JB-100A", category: "정션박스", defectType: "외관 불량", quantity: 5, time: "09:30", severity: "low" },
  { partNumber: "WH-50", category: "W/H", defectType: "치수 오차", quantity: 8, time: "11:15", severity: "medium" },
  { partNumber: "ETH-G1", category: "이더넷", defectType: "전기 테스트 실패", quantity: 3, time: "13:45", severity: "high" },
  { partNumber: "JB-200B", category: "정션박스", defectType: "용접 불량", quantity: 2, time: "15:20", severity: "medium" },
  { partNumber: "US-A10", category: "초음파", defectType: "도장 불량", quantity: 4, time: "17:00", severity: "low" },
]

// 설비 비가동 내역 데이터
const downTimeRecords = [
  { equipment: "프레스 A-01", reason: "정기 점검", startTime: "09:00", endTime: "09:45", duration: 45, status: "completed" },
  { equipment: "컨베이어 B-03", reason: "부품 교체", startTime: "11:30", endTime: "12:20", duration: 50, status: "completed" },
  { equipment: "용접 로봇 C-02", reason: "고장 수리", startTime: "13:00", endTime: "14:30", duration: 90, status: "completed" },
  { equipment: "도장 설비 D-01", reason: "재료 보충", startTime: "15:00", endTime: "15:25", duration: 25, status: "completed" },
  { equipment: "검사 장비 E-04", reason: "캘리브레이션", startTime: "16:15", endTime: "17:00", duration: 45, status: "completed" },
  { equipment: "프레스 A-02", reason: "긴급 수리", startTime: "17:30", endTime: "진행중", duration: 30, status: "ongoing" },
]

const metrics = [
  {
    title: "오늘 생산량",
    value: productionHistory.reduce((sum, item) => sum + item.quantity, 0).toLocaleString(),
    unit: "개",
    change: "+12.5%",
    trend: "up",
    icon: Package,
    color: "text-chart-1",
    bgColor: "bg-chart-1/10",
    hasDetail: true,
  },
  {
    title: "생산 효율",
    value: "94.2",
    unit: "%",
    change: "+2.1%",
    trend: "up",
    icon: TrendingUp,
    color: "text-chart-2",
    bgColor: "bg-chart-2/10",
    hasDetail: true,
  },
  {
    title: "불량률",
    value: "0.8",
    unit: "%",
    change: "-0.3%",
    trend: "down",
    icon: AlertTriangle,
    color: "text-chart-4",
    bgColor: "bg-chart-4/10",
    hasDetail: true,
  },
  {
    title: "품질 합격률",
    value: "99.2",
    unit: "%",
    change: "+0.3%",
    trend: "up",
    icon: CheckCircle2,
    color: "text-chart-2",
    bgColor: "bg-chart-2/10",
    hasDetail: false,
  },
]

export function ProductionMetrics() {
  const [selectedMetric, setSelectedMetric] = useState<string | null>(null)

  const handleMetricClick = (title: string, hasDetail: boolean) => {
    if (hasDetail) {
      setSelectedMetric(title)
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "destructive"
      case "medium":
        return "default"
      case "low":
        return "secondary"
      default:
        return "default"
    }
  }

  return (
    <>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric) => {
          const Icon = metric.icon
          return (
            <Card
              key={metric.title}
              className={`p-6 ${metric.hasDetail ? "cursor-pointer hover:shadow-lg transition-shadow" : ""}`}
              onClick={() => handleMetricClick(metric.title, metric.hasDetail)}
            >
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">{metric.title}</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-foreground">{metric.value}</span>
                    <span className="text-sm text-muted-foreground">{metric.unit}</span>
                  </div>
                  <p className={`text-sm font-medium ${metric.trend === "up" ? "text-chart-2" : "text-chart-4"}`}>
                    {metric.change}
                  </p>
                </div>
                <div className={`rounded-lg p-3 ${metric.bgColor}`}>
                  <Icon className={`h-6 w-6 ${metric.color}`} />
                </div>
              </div>
              {metric.hasDetail && (
                <p className="text-xs text-muted-foreground mt-3">클릭하여 상세 보기</p>
              )}
            </Card>
          )
        })}
      </div>

      {/* 오늘 생산량 상세 */}
      <Dialog open={selectedMetric === "오늘 생산량"} onOpenChange={(open) => !open && setSelectedMetric(null)}>
        <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>오늘 생산 이력</DialogTitle>
            <DialogDescription>오늘 생산된 제품의 상세 이력입니다</DialogDescription>
          </DialogHeader>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>시간</TableHead>
                <TableHead>카테고리</TableHead>
                <TableHead>품번</TableHead>
                <TableHead>생산라인</TableHead>
                <TableHead className="text-right">수량</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {productionHistory.map((item, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">{item.time}</TableCell>
                  <TableCell>
                    <Badge>{item.category}</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{item.partNumber}</Badge>
                  </TableCell>
                  <TableCell>{item.line}</TableCell>
                  <TableCell className="text-right font-semibold">{item.quantity}개</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <div className="mt-4 p-4 bg-muted rounded-lg">
            <div className="flex justify-between items-center">
              <span className="font-semibold">총 생산량</span>
              <span className="text-2xl font-bold">
                {productionHistory.reduce((sum, item) => sum + item.quantity, 0).toLocaleString()}개
              </span>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* 불량률 상세 */}
      <Dialog open={selectedMetric === "불량률"} onOpenChange={(open) => !open && setSelectedMetric(null)}>
        <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>불량 제품 내역</DialogTitle>
            <DialogDescription>오늘 발생한 불량 제품의 상세 내역입니다</DialogDescription>
          </DialogHeader>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>카테고리</TableHead>
                <TableHead>품번</TableHead>
                <TableHead>불량 유형</TableHead>
                <TableHead>심각도</TableHead>
                <TableHead>발생 시간</TableHead>
                <TableHead className="text-right">수량</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {defectiveProducts.map((item, index) => (
                <TableRow key={index}>
                  <TableCell>
                    <Badge>{item.category}</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{item.partNumber}</Badge>
                  </TableCell>
                  <TableCell className="font-medium">{item.defectType}</TableCell>
                  <TableCell>
                    <Badge variant={getSeverityColor(item.severity)}>
                      {item.severity === "high" ? "높음" : item.severity === "medium" ? "중간" : "낮음"}
                    </Badge>
                  </TableCell>
                  <TableCell>{item.time}</TableCell>
                  <TableCell className="text-right font-semibold">{item.quantity}개</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <div className="mt-4 p-4 bg-muted rounded-lg">
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-semibold">총 불량 수량</span>
                <span className="text-2xl font-bold text-destructive">
                  {defectiveProducts.reduce((sum, item) => sum + item.quantity, 0)}개
                </span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-muted-foreground">불량률</span>
                <span className="font-semibold">0.8%</span>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* 생산 효율 상세 */}
      <Dialog open={selectedMetric === "생산 효율"} onOpenChange={(open) => !open && setSelectedMetric(null)}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>설비 비가동 내역</DialogTitle>
            <DialogDescription>오늘 발생한 설비 비가동 내역 및 시간입니다</DialogDescription>
          </DialogHeader>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>설비명</TableHead>
                <TableHead>비가동 사유</TableHead>
                <TableHead>시작 시간</TableHead>
                <TableHead>종료 시간</TableHead>
                <TableHead>비가동 시간</TableHead>
                <TableHead>상태</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {downTimeRecords.map((item, index) => (
                <TableRow key={index}>
                  <TableCell>
                    <Badge variant="outline">{item.equipment}</Badge>
                  </TableCell>
                  <TableCell className="font-medium">{item.reason}</TableCell>
                  <TableCell>{item.startTime}</TableCell>
                  <TableCell>{item.endTime}</TableCell>
                  <TableCell>
                    <span className="font-semibold">{item.duration}분</span>
                  </TableCell>
                  <TableCell>
                    <Badge variant={item.status === "ongoing" ? "destructive" : "secondary"}>
                      {item.status === "ongoing" ? "진행중" : "완료"}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            <div className="p-4 bg-muted rounded-lg">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">총 비가동 시간</p>
                <p className="text-2xl font-bold">285분</p>
                <p className="text-xs text-muted-foreground">(4시간 45분)</p>
              </div>
            </div>
            <div className="p-4 bg-muted rounded-lg">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">가동 시간</p>
                <p className="text-2xl font-bold">595분</p>
                <p className="text-xs text-muted-foreground">(9시간 55분)</p>
              </div>
            </div>
            <div className="p-4 bg-chart-2/10 rounded-lg">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">생산 효율</p>
                <p className="text-2xl font-bold text-chart-2">94.2%</p>
                <p className="text-xs text-chart-2">+2.1% (전일 대비)</p>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
