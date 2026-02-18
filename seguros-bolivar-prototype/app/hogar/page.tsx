'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { ArrowLeft, Home, MapPin, Maximize2, DollarSign, CloudRain, Shield, Building, Zap } from 'lucide-react';
import { usuario, gemeloHogar } from '@/lib/data';
import { RiskBar } from '@/components/risk-bar';

export default function HogarPage() {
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

  const poliza = usuario.polizas[1];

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
              <div className="bg-success-green/10 p-2 rounded-lg">
                <Home className="h-6 w-6 text-success-green" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Your Home</h1>
                <p className="text-sm text-muted-foreground flex items-center gap-1">
                  <MapPin className="h-3 w-3" />
                  {gemeloHogar.direccion}
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 space-y-8">
        {/* Status + Guardian Mode */}
        <section>
          <Card className="bg-card border-border">
            <CardContent className="p-8">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                <div className="space-y-3">
                  <Badge className="bg-success-green/10 text-success-green border-0 capitalize">
                    {gemeloHogar.estadoGeneral}
                  </Badge>
                  <h2 className="text-3xl font-bold text-foreground">Protected & Monitored</h2>
                  <p className="text-muted-foreground">All systems active - no action required</p>
                  
                  {/* Guardian Mode */}
                  <div className="bg-secondary rounded-lg p-4 mt-4">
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
                </div>
                <div className="text-center">
                  <p className="text-muted-foreground text-sm mb-2">Risk Index</p>
                  <div className="bg-secondary rounded-full p-8 inline-block">
                    <p className="text-5xl font-bold text-success-green">{gemeloHogar.indiceRiesgo}</p>
                    <p className="text-sm text-muted-foreground">/100</p>
                  </div>
                  <p className="text-success-green text-sm mt-2 font-medium">Low Risk</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Active Alerts */}
        {gemeloHogar.alertasActivas.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">Active Alerts</h2>
            <div className="space-y-4">
              {gemeloHogar.alertasActivas.map((alerta, index) => (
                <Card key={index} className="bg-gold/5 border border-gold/20">
                  <CardContent className="p-4">
                    <div className="flex gap-3">
                      <CloudRain className="h-5 w-5 text-gold mt-0.5 flex-shrink-0" />
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h4 className="font-semibold text-foreground">{alerta.titulo}</h4>
                          {alerta.timestamp && (
                            <Badge variant="outline" className="text-xs border-border text-muted-foreground">
                              {alerta.timestamp}
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">{alerta.descripcion}</p>
                        <p className="text-xs text-primary mt-2">All secure - No action needed</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        )}

        {/* Discount Info */}
        <section>
          <Card className="bg-success-green/5 border border-success-green/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-foreground">Sensor Discount Applied</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    {gemeloHogar.discountApplied}% discount for using remote sensors while home is unoccupied
                  </p>
                </div>
                <p className="text-2xl font-bold text-success-green">
                  -${gemeloHogar.discountAmount?.toLocaleString('es-CO')} COP
                </p>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Risk Factors */}
        <section>
          <h2 className="text-2xl font-bold text-foreground mb-4">Risk Factors</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { icon: CloudRain, iconColor: "text-gold", iconBg: "bg-gold/10", title: "Climate Risk", data: gemeloHogar.factoresRiesgo.climatico },
              { icon: Shield, iconColor: "text-success-green", iconBg: "bg-success-green/10", title: "Security Risk", data: gemeloHogar.factoresRiesgo.seguridad },
              { icon: Building, iconColor: "text-primary", iconBg: "bg-primary/10", title: "Structural Risk", data: gemeloHogar.factoresRiesgo.estructural },
              { icon: Zap, iconColor: "text-chart-4", iconBg: "bg-chart-4/10", title: "Services Risk", data: gemeloHogar.factoresRiesgo.servicios }
            ].map(({ icon: Icon, iconColor, iconBg, title, data }, i) => (
              <Card key={i} className="bg-card border-border hover:border-primary/30 transition-colors">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className={`${iconBg} p-2 rounded-lg`}>
                      <Icon className={`h-6 w-6 ${iconColor}`} />
                    </div>
                    <CardTitle className="text-foreground">{title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <RiskBar value={data.nivel} label={title} />
                  <p className="text-sm text-muted-foreground leading-relaxed">{data.descripcion}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Property Details */}
        <section>
          <h2 className="text-2xl font-bold text-foreground mb-4">Property Details</h2>
          <Card className="bg-card border-border">
            <CardContent className="p-6">
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { icon: MapPin, label: "Address", value: gemeloHogar.direccion },
                  { icon: Maximize2, label: "Area", value: `${gemeloHogar.area} m²` },
                  { icon: DollarSign, label: "Insured Value", value: `$${gemeloHogar.valorAsegurado.toLocaleString('es-CO')}` },
                  { icon: Home, label: "Type", value: "Apartment" }
                ].map(({ icon: Icon, label, value }, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="bg-primary/10 p-2 rounded-lg">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">{label}</p>
                      <p className="font-semibold text-foreground mt-1">{value}</p>
                    </div>
                  </div>
                ))}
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
                  <p className="text-sm text-muted-foreground">Annual Premium</p>
                  <p className="font-semibold text-foreground mt-1">${poliza.prima.toLocaleString('es-CO')} COP</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Valid Until</p>
                  <p className="font-semibold text-foreground mt-1">{new Date(poliza.vigencia).toLocaleDateString('es-CO')}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Status</p>
                  <Badge className="bg-success-green/10 text-success-green border-0 mt-1">Active</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  );
}
