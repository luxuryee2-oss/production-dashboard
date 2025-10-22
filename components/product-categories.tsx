"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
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
import { Box, Cable, Waves, Home } from "lucide-react"

const categories = [
  {
    id: 1,
    name: "정션박스",
    icon: Box,
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
    todayProduction: 850,
    target: 1000,
    percentage: 85,
    status: "normal",
  },
  {
    id: 2,
    name: "W/H",
    icon: Home,
    color: "text-green-500",
    bgColor: "bg-green-500/10",
    todayProduction: 620,
    target: 600,
    percentage: 103,
    status: "excellent",
  },
  {
    id: 3,
    name: "이더넷",
    icon: Cable,
    color: "text-purple-500",
    bgColor: "bg-purple-500/10",
    todayProduction: 892,
    target: 800,
    percentage: 111,
    status: "excellent",
  },
  {
    id: 4,
    name: "초음파",
    icon: Waves,
    color: "text-orange-500",
    bgColor: "bg-orange-500/10",
    todayProduction: 485,
    target: 550,
    percentage: 88,
    status: "normal",
  },
]

// 카테고리별 상세 생산 데이터
const categoryDetails = {
  "정션박스": [
    { time: "08:00", model: "JB-100A", quantity: 150, line: "라인 1", status: "완료" },
    { time: "10:00", model: "JB-200B", quantity: 180, line: "라인 1", status: "완료" },
    { time: "12:00", model: "JB-100A", quantity: 165, line: "라인 2", status: "완료" },
    { time: "14:00", model: "JB-300C", quantity: 140, line: "라인 1", status: "완료" },
    { time: "16:00", model: "JB-200B", quantity: 215, line: "라인 2", status: "완료" },
  ],
  "W/H": [
    { time: "08:30", model: "WH-50", quantity: 120, line: "라인 3", status: "완료" },
    { time: "11:00", model: "WH-75", quantity: 145, line: "라인 3", status: "완료" },
    { time: "13:30", model: "WH-50", quantity: 135, line: "라인 4", status: "완료" },
    { time: "15:00", model: "WH-100", quantity: 110, line: "라인 3", status: "완료" },
    { time: "17:00", model: "WH-75", quantity: 110, line: "라인 4", status: "완료" },
  ],
  "이더넷": [
    { time: "08:00", model: "ETH-G1", quantity: 200, line: "라인 5", status: "완료" },
    { time: "10:30", model: "ETH-G2", quantity: 185, line: "라인 5", status: "완료" },
    { time: "12:30", model: "ETH-G1", quantity: 175, line: "라인 6", status: "완료" },
    { time: "14:30", model: "ETH-G3", quantity: 162, line: "라인 5", status: "완료" },
    { time: "17:00", model: "ETH-G2", quantity: 170, line: "라인 6", status: "완료" },
  ],
  "초음파": [
    { time: "09:00", model: "US-A10", quantity: 95, line: "라인 7", status: "완료" },
    { time: "11:30", model: "US-B20", quantity: 105, line: "라인 7", status: "완료" },
    { time: "13:00", model: "US-A10", quantity: 90, line: "라인 8", status: "완료" },
    { time: "15:30", model: "US-C30", quantity: 100, line: "라인 7", status: "완료" },
    { time: "17:30", model: "US-B20", quantity: 95, line: "라인 8", status: "완료" },
  ],
}

export function ProductCategories() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  const getStatusColor = (status: string) => {
    switch (status) {
      case "excellent":
        return "text-green-600"
      case "normal":
        return "text-blue-600"
      case "warning":
        return "text-orange-600"
      default:
        return "text-gray-600"
    }
  }

  const getProgressColor = (percentage: number) => {
    if (percentage >= 100) return "bg-green-500"
    if (percentage >= 80) return "bg-blue-500"
    if (percentage >= 60) return "bg-orange-500"
    return "bg-red-500"
  }

  return (
    <>
      <div className="space-y-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">제품 카테고리별 생산 현황</h2>
          <p className="text-sm text-muted-foreground">카테고리별 오늘의 생산량 및 목표 달성률</p>
        </div>
        
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => {
            const Icon = category.icon
            return (
              <Card
                key={category.id}
                className="p-6 cursor-pointer hover:shadow-lg transition-all duration-200"
                onClick={() => setSelectedCategory(category.name)}
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div className={`rounded-lg p-3 ${category.bgColor}`}>
                      <Icon className={`h-6 w-6 ${category.color}`} />
                    </div>
                    <Badge variant={category.status === "excellent" ? "default" : "secondary"}>
                      {category.percentage}%
                    </Badge>
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="text-lg font-semibold text-foreground">{category.name}</h3>
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-bold text-foreground">
                        {category.todayProduction.toLocaleString()}
                      </span>
                      <span className="text-sm text-muted-foreground">개</span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      목표: {category.target.toLocaleString()}개
                    </p>
                  </div>

                  {/* Progress bar */}
                  <div className="space-y-1">
                    <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                      <div
                        className={`h-full ${getProgressColor(category.percentage)} transition-all duration-300`}
                        style={{ width: `${Math.min(category.percentage, 100)}%` }}
                      />
                    </div>
                    <p className={`text-xs font-medium ${getStatusColor(category.status)}`}>
                      {category.percentage >= 100 ? "목표 달성! 🎉" : `목표의 ${category.percentage}%`}
                    </p>
                  </div>

                  <p className="text-xs text-muted-foreground">클릭하여 상세 보기</p>
                </div>
              </Card>
            )
          })}
        </div>
      </div>

      {/* 카테고리별 상세 다이얼로그 */}
      {selectedCategory && (
        <Dialog open={!!selectedCategory} onOpenChange={(open) => !open && setSelectedCategory(null)}>
          <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{selectedCategory} 생산 상세 내역</DialogTitle>
              <DialogDescription>오늘 생산된 {selectedCategory} 제품의 상세 이력입니다</DialogDescription>
            </DialogHeader>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>시간</TableHead>
                  <TableHead>모델</TableHead>
                  <TableHead>생산라인</TableHead>
                  <TableHead>상태</TableHead>
                  <TableHead className="text-right">수량</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {categoryDetails[selectedCategory as keyof typeof categoryDetails]?.map((item, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium">{item.time}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{item.model}</Badge>
                    </TableCell>
                    <TableCell>{item.line}</TableCell>
                    <TableCell>
                      <Badge variant="secondary">{item.status}</Badge>
                    </TableCell>
                    <TableCell className="text-right font-semibold">{item.quantity}개</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <div className="mt-4 p-4 bg-muted rounded-lg">
              <div className="flex justify-between items-center">
                <span className="font-semibold">{selectedCategory} 총 생산량</span>
                <span className="text-2xl font-bold">
                  {categoryDetails[selectedCategory as keyof typeof categoryDetails]
                    ?.reduce((sum, item) => sum + item.quantity, 0)
                    .toLocaleString()}개
                </span>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </>
  )
}

