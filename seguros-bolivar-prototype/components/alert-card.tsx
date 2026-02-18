import { AlertTriangle, CheckCircle, CloudRain } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface AlertCardProps {
  tipo?: string
  titulo: string
  descripcion: string
  prioridad?: "baja" | "media" | "alta"
  timestamp?: string
  action?: string
}

export function AlertCard({ titulo, descripcion, prioridad = "media", timestamp, action }: AlertCardProps) {
  const config = {
    baja: {
      border: "border-success-green/30",
      bg: "bg-success-green/5",
      icon: CheckCircle,
      iconColor: "text-success-green",
      dotColor: "bg-success-green"
    },
    media: {
      border: "border-gold/30",
      bg: "bg-gold/5",
      icon: CloudRain,
      iconColor: "text-gold",
      dotColor: "bg-gold"
    },
    alta: {
      border: "border-alert-red/30",
      bg: "bg-alert-red/5",
      icon: AlertTriangle,
      iconColor: "text-alert-red",
      dotColor: "bg-alert-red"
    }
  }

  const { border, bg, icon: Icon, iconColor, dotColor } = config[prioridad]

  return (
    <Card className={`${border} ${bg} border`}>
      <CardContent className="p-4">
        <div className="flex gap-3">
          <Icon className={`h-5 w-5 ${iconColor} mt-0.5 flex-shrink-0`} />
          <div className="flex-1 space-y-1">
            <div className="flex items-center justify-between gap-2">
              <h4 className="font-semibold text-foreground">{titulo}</h4>
              {timestamp && (
                <Badge variant="outline" className="text-xs border-border text-muted-foreground">
                  {timestamp}
                </Badge>
              )}
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">{descripcion}</p>
            {action && (
              <p className="text-sm font-medium text-primary mt-2 cursor-pointer hover:underline">
                {action}
              </p>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
