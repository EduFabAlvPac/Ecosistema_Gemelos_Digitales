"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import {
  Shield, Building2, Home, Car, AlertTriangle, CloudRain,
  Bell, Settings, Fuel, MapPin, Wrench, Thermometer, Droplets, Radio
} from "lucide-react"
import { usuario, gemeloMovilidad, gemeloHogar, gemeloEmpresarial } from "@/lib/data"
import { ScoreCircle } from "@/components/score-circle"

export default function DashboardPage() {
  const router = useRouter()
  const [userName, setUserName] = useState("")
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const isAuth = localStorage.getItem("isAuthenticated")
    const name = localStorage.getItem("userName")
    if (!isAuth) {
      router.push("/login")
    } else {
      setUserName(name || usuario.nombre)
    }
  }, [router])

  if (!mounted) return null

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-primary font-semibold uppercase tracking-wider">Seguros Bolivar</p>
              <h1 className="text-xl font-bold text-foreground">
                Hola, {userName.split(" ")[0]}
              </h1>
            </div>
            <div className="flex items-center gap-2">
              <Link href="/saas">
                <Badge variant="outline" className="cursor-pointer border-primary/50 text-primary hover:bg-primary/10 text-xs px-3 py-1">
                  SaaS View
                </Badge>
              </Link>
              <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
                <Bell className="h-5 w-5" />
              </Button>
              <Link href="/perfil">
                <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
                  <Settings className="h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6 space-y-6">
        {/* Life Score */}
        <section className="flex flex-col items-center py-4">
          <ScoreCircle value={82} max={100} label="Life Score" size={160} strokeWidth={10} />
          <p className="text-sm text-muted-foreground mt-3 text-center">
            Overall safety across all your digital twins
          </p>
        </section>

        {/* Weather Alert */}
        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <div className="flex gap-3">
              <CloudRain className="h-5 w-5 text-foreground mt-0.5 flex-shrink-0" />
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h4 className="font-semibold text-foreground">Weather Alert</h4>
                  <Badge variant="outline" className="text-xs border-border text-muted-foreground">2 min ago</Badge>
                </div>
                <p className="text-sm text-muted-foreground mt-1">
                  Heavy rain detected in your home area. Digital Twin confirms: windows are closed.
                </p>
                <p className="text-xs text-primary mt-2">All secure - No action needed</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Mobility Twin */}
        <Card className="bg-card border-border">
          <CardContent className="p-4 space-y-4">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="bg-primary/10 p-2 rounded-lg">
                  <Car className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground">Mobility</h3>
                  <p className="text-xs text-muted-foreground">{usuario.polizas[0].vehiculo}</p>
                </div>
              </div>
              <Link href="/movilidad">
                <Badge className="bg-primary/10 text-primary border-0 cursor-pointer hover:bg-primary/20">
                  {gemeloMovilidad.puntajeGeneral}/100
                </Badge>
              </Link>
            </div>

            {/* Fuel and Location */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-secondary rounded-lg p-3">
                <div className="flex items-center gap-2 mb-1">
                  <Fuel className="h-3.5 w-3.5 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">Fuel</span>
                </div>
                <p className="text-2xl font-bold text-foreground">{gemeloMovilidad.fuel}%</p>
              </div>
              <div className="bg-secondary rounded-lg p-3">
                <div className="flex items-center gap-2 mb-1">
                  <MapPin className="h-3.5 w-3.5 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">Location</span>
                </div>
                <p className="text-sm font-semibold text-foreground">{gemeloMovilidad.location}</p>
                <p className="text-xs text-muted-foreground">Updated {gemeloMovilidad.locationUpdated}</p>
              </div>
            </div>

            {/* Brake Alert */}
            <div className="bg-alert-red/5 border border-alert-red/20 rounded-lg p-3">
              <div className="flex gap-2">
                <Wrench className="h-4 w-4 text-alert-red mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="text-sm font-semibold text-foreground">Brake Wear Detected</h4>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Digital Twin simulation detected potential brake wear. Schedule a check-up?
                  </p>
                  <Link href="/movilidad">
                    <p className="text-xs font-semibold text-alert-red mt-2 cursor-pointer hover:underline">
                      {"Schedule Now →"}
                    </p>
                  </Link>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Home Twin */}
        <Card className="bg-card border-border">
          <CardContent className="p-4 space-y-4">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="bg-success-green/10 p-2 rounded-lg">
                  <Home className="h-5 w-5 text-success-green" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground">Home</h3>
                  <p className="text-xs text-muted-foreground">{gemeloHogar.direccion}</p>
                </div>
              </div>
              <Link href="/hogar">
                <Badge className="bg-success-green/10 text-success-green border-0 cursor-pointer hover:bg-success-green/20">
                  Active
                </Badge>
              </Link>
            </div>

            {/* Guardian Mode */}
            <div className="bg-secondary rounded-lg p-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4 text-primary" />
                  <span className="text-sm font-medium text-foreground">Guardian Mode</span>
                </div>
                <Switch defaultChecked={gemeloHogar.guardianMode} />
              </div>
              <div className="flex items-center gap-2 mt-2">
                <div className="h-1.5 w-1.5 rounded-full bg-gold" />
                <p className="text-xs text-muted-foreground">
                  Home empty ~{gemeloHogar.homeEmptyHours} hours/day
                </p>
              </div>
            </div>

            {/* Discount */}
            <div className="bg-success-green/5 border border-success-green/20 rounded-lg p-3">
              <div className="flex gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-success-green mt-2 flex-shrink-0" />
                <div>
                  <h4 className="text-sm font-semibold text-foreground">Discount Applied</h4>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {gemeloHogar.discountApplied}% discount applied for using remote sensors while home is unoccupied.
                  </p>
                  <p className="text-xs font-semibold text-success-green mt-1">
                    -${gemeloHogar.discountAmount?.toLocaleString('es-CO')} COP/month
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Enterprise Twin */}
        <Card className="bg-card border-border">
          <CardContent className="p-4 space-y-4">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="bg-gold/10 p-2 rounded-lg">
                  <Building2 className="h-5 w-5 text-gold" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground">Enterprise</h3>
                  <p className="text-xs text-muted-foreground">{gemeloEmpresarial.empresa}</p>
                </div>
              </div>
              <Link href="/empresas">
                <Badge className="bg-gold/10 text-gold border-0 cursor-pointer hover:bg-gold/20">
                  Monitoring
                </Badge>
              </Link>
            </div>

            {/* Warehouse Status */}
            <div className="bg-secondary rounded-lg p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-foreground">Warehouse A Status</span>
                <Link href="/empresas">
                  <span className="text-xs text-primary cursor-pointer hover:underline">Operations</span>
                </Link>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div className="text-center">
                  <Thermometer className="h-4 w-4 text-alert-red mx-auto mb-1" />
                  <p className="text-lg font-bold text-foreground">{gemeloEmpresarial.warehouseStatus.temperature}°C</p>
                  <p className="text-[10px] text-muted-foreground">Temp</p>
                </div>
                <div className="text-center">
                  <Droplets className="h-4 w-4 text-chart-4 mx-auto mb-1" />
                  <p className="text-lg font-bold text-foreground">{gemeloEmpresarial.warehouseStatus.humidity}%</p>
                  <p className="text-[10px] text-muted-foreground">Humidity</p>
                </div>
                <div className="text-center">
                  <Radio className="h-4 w-4 text-success-green mx-auto mb-1" />
                  <p className="text-lg font-bold text-foreground">
                    {gemeloEmpresarial.warehouseStatus.sensors.active}/{gemeloEmpresarial.warehouseStatus.sensors.total}
                  </p>
                  <p className="text-[10px] text-muted-foreground">Sensors</p>
                </div>
              </div>
            </div>

            {/* Anomaly Alert */}
            <div className="bg-alert-red/5 border border-alert-red/20 rounded-lg p-3">
              <div className="flex gap-2">
                <AlertTriangle className="h-4 w-4 text-alert-red mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="text-sm font-semibold text-foreground">{gemeloEmpresarial.anomalyAlert.titulo}</h4>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {gemeloEmpresarial.anomalyAlert.descripcion}
                  </p>
                  <Link href="/empresas">
                    <p className="text-xs font-semibold text-alert-red mt-2 cursor-pointer hover:underline">
                      {"View Details →"}
                    </p>
                  </Link>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-3 pb-6">
          <Link href="/siniestros">
            <Card className="bg-card border-border hover:border-primary/30 transition-colors cursor-pointer">
              <CardContent className="p-4 flex flex-col items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-alert-red" />
                <span className="text-xs font-semibold text-foreground">Report Claim</span>
              </CardContent>
            </Card>
          </Link>
          <Link href="/perfil">
            <Card className="bg-card border-border hover:border-primary/30 transition-colors cursor-pointer">
              <CardContent className="p-4 flex flex-col items-center gap-2">
                <Shield className="h-5 w-5 text-primary" />
                <span className="text-xs font-semibold text-foreground">My Policies</span>
              </CardContent>
            </Card>
          </Link>
        </div>
      </main>
    </div>
  )
}
