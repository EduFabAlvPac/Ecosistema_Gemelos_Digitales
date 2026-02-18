'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Building2, Gauge, Thermometer, Activity, Clock, Wrench, TrendingDown, AlertTriangle, Droplets, Radio } from 'lucide-react';
import { usuario, gemeloEmpresarial } from '@/lib/data';
import { Bar, BarChart, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';

export default function EmpresasPage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const isAuth = localStorage.getItem('isAuthenticated');
    if (!isAuth) {
      router.push('/login');
    }
  }, [router]);

  if (!mounted) return null;

  const poliza = usuario.polizas[2];

  const chartData = [
    { name: 'Without Prevention', valor: gemeloEmpresarial.simulacionesRiesgo.sinPrevencion / 1000000 },
    { name: 'With Prevention', valor: gemeloEmpresarial.simulacionesRiesgo.conPrevencion / 1000000 },
  ];

  const chartConfig = {
    valor: { label: "Cost (M COP)", color: "#00BFA5" },
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-background/95 backdrop-blur-sm border-b border-border sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Link href="/dashboard">
              <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <div className="flex items-center gap-3">
              <div className="bg-gold/10 p-2 rounded-lg">
                <Building2 className="h-6 w-6 text-gold" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">{gemeloEmpresarial.empresa}</h1>
                <p className="text-sm text-muted-foreground">{gemeloEmpresarial.activo}</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 space-y-8">
        {/* Status Overview */}
        <section>
          <Card className="bg-card border-border">
            <CardContent className="p-8">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                <div className="space-y-3">
                  <Badge className="bg-gold/10 text-gold border-0 capitalize">
                    {gemeloEmpresarial.estadoGeneral}
                  </Badge>
                  <h2 className="text-3xl font-bold text-foreground">Operations Active</h2>
                  <p className="text-muted-foreground">All critical equipment functioning normally</p>
                </div>
                <div className="text-center">
                  <p className="text-muted-foreground text-sm mb-2">Risk Index</p>
                  <div className="bg-secondary rounded-full p-8 inline-block">
                    <p className="text-5xl font-bold text-gold">{gemeloEmpresarial.indiceRiesgo}</p>
                    <p className="text-sm text-muted-foreground">/100</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Warehouse Status */}
        <section>
          <h2 className="text-2xl font-bold text-foreground mb-4">Warehouse Status</h2>
          <Card className="bg-card border-border">
            <CardContent className="p-6">
              <div className="grid grid-cols-3 gap-6">
                <div className="text-center bg-secondary rounded-lg p-4">
                  <Thermometer className="h-6 w-6 text-alert-red mx-auto mb-2" />
                  <p className="text-3xl font-bold text-foreground">{gemeloEmpresarial.warehouseStatus.temperature}°C</p>
                  <p className="text-xs text-muted-foreground mt-1">Temperature</p>
                </div>
                <div className="text-center bg-secondary rounded-lg p-4">
                  <Droplets className="h-6 w-6 text-chart-4 mx-auto mb-2" />
                  <p className="text-3xl font-bold text-foreground">{gemeloEmpresarial.warehouseStatus.humidity}%</p>
                  <p className="text-xs text-muted-foreground mt-1">Humidity</p>
                </div>
                <div className="text-center bg-secondary rounded-lg p-4">
                  <Radio className="h-6 w-6 text-success-green mx-auto mb-2" />
                  <p className="text-3xl font-bold text-foreground">
                    {gemeloEmpresarial.warehouseStatus.sensors.active}/{gemeloEmpresarial.warehouseStatus.sensors.total}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">Sensors</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Anomaly Alert */}
        <section>
          <Card className="bg-alert-red/5 border border-alert-red/20">
            <CardContent className="p-4">
              <div className="flex gap-3">
                <AlertTriangle className="h-5 w-5 text-alert-red mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-foreground">{gemeloEmpresarial.anomalyAlert.titulo}</h4>
                  <p className="text-sm text-muted-foreground mt-1">{gemeloEmpresarial.anomalyAlert.descripcion}</p>
                  <p className="text-sm font-semibold text-alert-red mt-2 cursor-pointer hover:underline">
                    {"View Details →"}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Critical Equipment */}
        <section>
          <h2 className="text-2xl font-bold text-foreground mb-4">Critical Equipment</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {gemeloEmpresarial.equiposCriticos.map((equipo, index) => (
              <Card key={index} className="bg-card border-border hover:border-primary/30 transition-colors">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="bg-primary/10 p-2 rounded-lg">
                        <Gauge className="h-6 w-6 text-primary" />
                      </div>
                      <CardTitle className="text-foreground">{equipo.nombre}</CardTitle>
                    </div>
                    <Badge className="bg-success-green/10 text-success-green border-0 capitalize">{equipo.estado}</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-secondary p-4 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <Thermometer className="h-4 w-4 text-alert-red" />
                        <p className="text-xs text-muted-foreground">Temperature</p>
                      </div>
                      <p className="text-2xl font-bold text-foreground">{equipo.temperatura}°C</p>
                    </div>
                    {equipo.vibracion !== undefined && (
                      <div className="bg-secondary p-4 rounded-lg">
                        <div className="flex items-center gap-2 mb-2">
                          <Activity className="h-4 w-4 text-primary" />
                          <p className="text-xs text-muted-foreground">Vibration</p>
                        </div>
                        <p className="text-2xl font-bold text-foreground">{equipo.vibracion} mm/s</p>
                      </div>
                    )}
                    {equipo.eficiencia !== undefined && (
                      <div className="bg-secondary p-4 rounded-lg">
                        <div className="flex items-center gap-2 mb-2">
                          <TrendingDown className="h-4 w-4 text-success-green" />
                          <p className="text-xs text-muted-foreground">Efficiency</p>
                        </div>
                        <p className="text-2xl font-bold text-success-green">{equipo.eficiencia}%</p>
                      </div>
                    )}
                    <div className="bg-secondary p-4 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <p className="text-xs text-muted-foreground">Operating Hours</p>
                      </div>
                      <p className="text-2xl font-bold text-foreground">{equipo.horasOperacion.toLocaleString()}</p>
                    </div>
                  </div>
                  <div className="bg-gold/5 border border-gold/20 p-4 rounded-lg">
                    <div className="flex items-center gap-2">
                      <Wrench className="h-4 w-4 text-gold" />
                      <div>
                        <p className="text-sm font-medium text-foreground">Next Maintenance</p>
                        <p className="text-xs text-muted-foreground">{equipo.proximoMantenimiento}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Financial Simulation */}
        <section>
          <h2 className="text-2xl font-bold text-foreground mb-4">Financial Impact Simulation</h2>
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Claims Cost: Comparative</CardTitle>
              <p className="text-sm text-muted-foreground">Predictive monitoring significantly reduces costs</p>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1C2A40" />
                    <XAxis dataKey="name" tick={{ fill: '#8899AA', fontSize: 12 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: '#8899AA', fontSize: 12 }} axisLine={false} tickLine={false} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="valor" fill="#00BFA5" radius={[8, 8, 0, 0]} name="Cost (M COP)" />
                  </BarChart>
                </ResponsiveContainer>
              </ChartContainer>

              <div className="mt-6 grid md:grid-cols-2 gap-4">
                <div className="bg-alert-red/5 border border-alert-red/20 p-4 rounded-lg">
                  <p className="text-sm font-medium text-foreground mb-1">Without Prevention</p>
                  <p className="text-2xl font-bold text-alert-red">
                    ${gemeloEmpresarial.simulacionesRiesgo.sinPrevencion.toLocaleString('es-CO')} COP
                  </p>
                </div>
                <div className="bg-success-green/5 border border-success-green/20 p-4 rounded-lg">
                  <p className="text-sm font-medium text-foreground mb-1">With Prevention</p>
                  <p className="text-2xl font-bold text-success-green">
                    ${gemeloEmpresarial.simulacionesRiesgo.conPrevencion.toLocaleString('es-CO')} COP
                  </p>
                </div>
              </div>

              <div className="mt-4 bg-primary/5 border border-primary/20 p-4 rounded-lg text-center">
                <p className="text-sm text-muted-foreground">Estimated Annual Savings</p>
                <p className="text-3xl font-bold text-primary mt-1">
                  ${(gemeloEmpresarial.simulacionesRiesgo.sinPrevencion - gemeloEmpresarial.simulacionesRiesgo.conPrevencion).toLocaleString('es-CO')} COP
                </p>
                <p className="text-sm text-success-green font-medium mt-1">75% reduction in claim costs</p>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Policy */}
        <section className="pb-8">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Policy Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Policy Number</p>
                  <p className="font-semibold text-foreground mt-1">{poliza.numero}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Insured Value</p>
                  <p className="font-semibold text-foreground mt-1">${poliza.valorAsegurado.toLocaleString('es-CO')} COP</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Annual Premium</p>
                  <p className="font-semibold text-foreground mt-1">${poliza.prima.toLocaleString('es-CO')} COP</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Valid Until</p>
                  <p className="font-semibold text-foreground mt-1">{new Date(poliza.vigencia).toLocaleDateString('es-CO')}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  );
}
