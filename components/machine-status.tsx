import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Circle } from "lucide-react"

const machines = [
  { id: "LINE-01", name: "조립 라인 1", status: "running", efficiency: 96 },
  { id: "LINE-02", name: "조립 라인 2", status: "running", efficiency: 94 },
  { id: "LINE-03", name: "조립 라인 3", status: "warning", efficiency: 87 },
  { id: "TEST-01", name: "검사 장비 1", status: "running", efficiency: 98 },
  { id: "TEST-02", name: "검사 장비 2", status: "running", efficiency: 97 },
  { id: "PACK-01", name: "포장 라인", status: "maintenance", efficiency: 0 },
]

const statusConfig = {
  running: {
    label: "가동중",
    color: "bg-chart-2 text-chart-2",
    dotColor: "text-chart-2",
  },
  warning: {
    label: "주의",
    color: "bg-chart-3 text-chart-3",
    dotColor: "text-chart-3",
  },
  maintenance: {
    label: "점검중",
    color: "bg-muted text-muted-foreground",
    dotColor: "text-muted-foreground",
  },
}

export function MachineStatus() {
  return (
    <Card className="p-6">
      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-semibold text-foreground">설비 가동 현황</h3>
          <p className="text-sm text-muted-foreground">실시간 설비 상태</p>
        </div>
        <div className="space-y-3">
          {machines.map((machine) => {
            const status = statusConfig[machine.status as keyof typeof statusConfig]
            return (
              <div key={machine.id} className="flex items-center justify-between rounded-lg border bg-card p-4">
                <div className="flex items-center gap-3">
                  <Circle className={`h-3 w-3 fill-current ${status.dotColor}`} />
                  <div>
                    <p className="font-medium text-foreground">{machine.name}</p>
                    <p className="text-sm text-muted-foreground">{machine.id}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {machine.status === "running" || machine.status === "warning" ? (
                    <span className="text-sm font-medium text-foreground">{machine.efficiency}%</span>
                  ) : null}
                  <Badge variant="secondary" className={status.color}>
                    {status.label}
                  </Badge>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </Card>
  )
}
