"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"
import {
  Shield, Database, Brain, Eye, Code, Smartphone,
  TrendingUp, TrendingDown, Activity, DollarSign,
  Users, AlertTriangle, CheckCircle, Clock, FileText
} from "lucide-react"
import { saasData } from "@/lib/data"
import {
  Area, AreaChart, Bar, BarChart, Line, LineChart,
  XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip, Legend
} from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

export default function SaaSPage() {
  const router = useRouter()
  const [mounted, setMounted] = useState(false)
  const [severity, setSeverity] = useState([30])

  useEffect(() => {
    setMounted(true)
    const isAuth = localStorage.getItem("isAuthenticated")
    if (!isAuth) {
      router.push("/login")
    }
  }, [router])

  if (!mounted) return null

  const vehicleChartConfig = {
    value: { label: "Telemetry", color: "#F5C842" }
  }
  const homeChartConfig = {
    value: { label: "Sensors", color: "#00BFA5" }
  }
  const churnChartConfig = {
    before: { label: "Before Digital Twins", color: "#EF5350" },
    after: { label: "After Digital Twins", color: "#00BFA5" }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Top Navigation */}
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="container mx-auto px-4 lg:px-8 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary" />
                <span className="font-bold text-foreground text-sm">Seguros Bolivar</span>
                <span className="text-muted-foreground text-sm">Digital Twin CoE</span>
              </div>
              <nav className="hidden md:flex items-center gap-1">
                {[
                  { icon: Database, label: "Data Mesh" },
                  { icon: Brain, label: "IA Ops" },
                  { icon: Eye, label: "Governance" }
                ].map(({ icon: Icon, label }) => (
                  <Button key={label} variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground text-xs gap-1.5">
                    <Icon className="h-3.5 w-3.5" />
                    {label}
                  </Button>
                ))}
              </nav>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground text-xs gap-1.5 hidden sm:flex">
                <Code className="h-3.5 w-3.5" />
                Developer Portal
              </Button>
              <Link href="/dashboard">
                <Badge className="bg-primary text-primary-foreground cursor-pointer text-xs px-3 py-1 gap-1">
                  <Smartphone className="h-3 w-3" />
                  Mobile View
                </Badge>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 lg:px-8 py-6 space-y-6">
        {/* KPI Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "Active Twins", value: saasData.kpis.activeTwins.value, sub: saasData.kpis.activeTwins.change, color: "text-foreground" },
            { label: "Data Points/Sec", value: saasData.kpis.dataPointsSec.value, sub: `+${saasData.kpis.dataPointsSec.change}`, color: "text-foreground", subIcon: TrendingUp },
            { label: "AI Decisions", value: saasData.kpis.aiDecisions.value, sub: saasData.kpis.aiDecisions.detail, color: "text-foreground" },
            { label: "Claims Saved", value: saasData.kpis.claimsSaved.value, sub: saasData.kpis.claimsSaved.detail, color: "text-success-green" }
          ].map(({ label, value, sub, color, subIcon: SubIcon }) => (
            <Card key={label} className="bg-card border-border">
              <CardContent className="p-4">
                <p className="text-xs text-muted-foreground uppercase tracking-wider">{label}</p>
                <p className={`text-3xl font-bold mt-1 ${color}`}>{value}</p>
                <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                  {SubIcon && <SubIcon className="h-3 w-3 text-success-green" />}
                  {sub}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Data Mesh View */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-foreground text-lg">Data Mesh View</CardTitle>
                <p className="text-sm text-muted-foreground">Real-time data ingestion across all twin domains</p>
              </div>
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-gold" />
                  5K Vehicles
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-primary" />
                  2K Homes
                </span>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              {/* Vehicle Telemetry */}
              <div className="bg-secondary rounded-lg p-4">
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-3">Vehicle Telemetry</p>
                <ChartContainer config={vehicleChartConfig} className="h-[180px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={saasData.vehicleTelemetry} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                      <defs>
                        <linearGradient id="vehicleGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#F5C842" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="#F5C842" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1C2A40" />
                      <XAxis dataKey="time" tick={{ fill: '#8899AA', fontSize: 10 }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fill: '#8899AA', fontSize: 10 }} axisLine={false} tickLine={false} />
                      <Area type="monotone" dataKey="value" stroke="#F5C842" fill="url(#vehicleGrad)" strokeWidth={2} />
                    </AreaChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </div>
              {/* Home Sensors */}
              <div className="bg-secondary rounded-lg p-4">
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-3">Home Sensors</p>
                <ChartContainer config={homeChartConfig} className="h-[180px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={saasData.homeSensors} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1C2A40" />
                      <XAxis dataKey="time" tick={{ fill: '#8899AA', fontSize: 10 }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fill: '#8899AA', fontSize: 10 }} axisLine={false} tickLine={false} />
                      <Bar dataKey="value" fill="#00BFA5" radius={[3, 3, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* IA Observability + Simulation Engine */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* IA Observability */}
          <Card className="bg-card border-border">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Brain className="h-5 w-5 text-gold" />
                  <CardTitle className="text-foreground text-lg">IA Observability</CardTitle>
                </div>
                <Badge variant="outline" className="text-xs border-primary/30 text-primary">
                  342 decisions today
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">Gemini 1.5 Pro - Automated Decision Trace</p>
            </CardHeader>
            <CardContent className="space-y-3">
              {saasData.iaDecisions.map((decision, i) => {
                const colors = ["text-success-green", "text-gold", "text-primary", "text-chart-4"]
                const bgColors = ["bg-success-green/10", "bg-gold/10", "bg-primary/10", "bg-chart-4/10"]
                const dotColors = ["bg-success-green", "bg-gold", "bg-primary", "bg-chart-4"]
                return (
                  <div key={i} className="flex items-start gap-3 p-3 bg-secondary rounded-lg">
                    <div className={`h-2 w-2 rounded-full mt-2 flex-shrink-0 ${dotColors[i]}`} />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-semibold text-foreground truncate">
                          {decision.action} - {decision.agent}
                        </p>
                        <span className="text-[10px] text-muted-foreground flex-shrink-0">{decision.time}</span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-0.5">{decision.detail}</p>
                      <p className="text-[10px] text-muted-foreground mt-0.5">{decision.model}</p>
                    </div>
                  </div>
                )
              })}
            </CardContent>
          </Card>

          {/* Simulation Engine */}
          <Card className="bg-card border-border">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Activity className="h-5 w-5 text-primary" />
                  <CardTitle className="text-foreground text-lg">Simulation Engine</CardTitle>
                </div>
                <Badge className="bg-gold/10 text-gold border-0">Medium Risk</Badge>
              </div>
              <p className="text-sm text-muted-foreground">
                What-if: {saasData.simulation.scenario}
              </p>
            </CardHeader>
            <CardContent className="space-y-5">
              {/* Severity Slider */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <p className="text-sm text-foreground font-medium">Flood Severity</p>
                  <span className="text-sm font-bold text-primary">{severity[0]}%</span>
                </div>
                <Slider
                  value={severity}
                  onValueChange={setSeverity}
                  max={100}
                  step={1}
                  className="w-full"
                />
                <div className="flex justify-between text-[10px] text-muted-foreground mt-1">
                  <span>Minor</span>
                  <span>Moderate</span>
                  <span>Catastrophic</span>
                </div>
              </div>

              {/* Impact Cards */}
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-secondary rounded-lg p-3 text-center">
                  <DollarSign className="h-4 w-4 text-muted-foreground mx-auto mb-1" />
                  <p className="text-xl font-bold text-foreground">{saasData.simulation.capitalImpact}</p>
                  <p className="text-[10px] text-muted-foreground">Capital Impact</p>
                </div>
                <div className="bg-secondary rounded-lg p-3 text-center">
                  <Users className="h-4 w-4 text-muted-foreground mx-auto mb-1" />
                  <p className="text-xl font-bold text-foreground">{saasData.simulation.affectedTwins}</p>
                  <p className="text-[10px] text-muted-foreground">Affected Twins</p>
                </div>
                <div className="bg-secondary rounded-lg p-3 text-center">
                  <AlertTriangle className="h-4 w-4 text-muted-foreground mx-auto mb-1" />
                  <p className="text-xl font-bold text-foreground">{saasData.simulation.estClaims}</p>
                  <p className="text-[10px] text-muted-foreground">Est. Claims</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Data Governance + Customer Churn */}
        <div className="grid lg:grid-cols-2 gap-6 pb-8">
          {/* Data Governance */}
          <Card className="bg-card border-border">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Eye className="h-5 w-5 text-gold" />
                  <CardTitle className="text-foreground text-lg">Data Governance</CardTitle>
                </div>
                <Badge className="bg-success-green/10 text-success-green border-0">100% Compliant</Badge>
              </div>
              <p className="text-sm text-muted-foreground">
                Ley 1581 (Habeas Data) Compliance Log
              </p>
            </CardHeader>
            <CardContent className="space-y-2">
              {saasData.governance.map((entry, i) => (
                <div key={i} className="flex items-center gap-3 p-3 bg-secondary rounded-lg">
                  <div className="h-2 w-2 rounded-full bg-primary flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-foreground truncate">{entry.action}</p>
                      <Badge
                        variant="outline"
                        className={`text-[10px] flex-shrink-0 ${
                          entry.status === "Authorized" ? "border-success-green/30 text-success-green" :
                          entry.status === "Completed" ? "border-primary/30 text-primary" :
                          "border-gold/30 text-gold"
                        }`}
                      >
                        {entry.status}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between mt-0.5">
                      <p className="text-xs text-muted-foreground truncate">{entry.detail}</p>
                      <span className="text-[10px] text-muted-foreground flex-shrink-0 ml-2">{entry.time}</span>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Customer Churn Reduction */}
          <Card className="bg-card border-border">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-foreground text-lg">Customer Churn Reduction</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Impact of proactive Digital Twin alerts
                  </p>
                </div>
                <Badge className="bg-success-green/10 text-success-green border-0 gap-1">
                  <TrendingDown className="h-3 w-3" />
                  -18%
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <ChartContainer config={churnChartConfig} className="h-[250px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={saasData.churnData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1C2A40" />
                    <XAxis dataKey="month" tick={{ fill: '#8899AA', fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: '#8899AA', fontSize: 11 }} axisLine={false} tickLine={false} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#111D2E',
                        border: '1px solid #1C2A40',
                        borderRadius: '8px',
                        color: '#E8ECF0'
                      }}
                    />
                    <Legend
                      wrapperStyle={{ fontSize: '11px', color: '#8899AA' }}
                    />
                    <Line
                      type="monotone"
                      dataKey="before"
                      stroke="#EF5350"
                      strokeWidth={2}
                      strokeDasharray="5 5"
                      dot={false}
                      name="Before Digital Twins"
                    />
                    <Line
                      type="monotone"
                      dataKey="after"
                      stroke="#00BFA5"
                      strokeWidth={2}
                      dot={false}
                      name="After Digital Twins"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
