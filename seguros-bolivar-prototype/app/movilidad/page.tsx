'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { ArrowLeft, Car, TrendingUp, Calendar, MapPin, Gauge, Clock, Wrench, Fuel } from 'lucide-react';
import { usuario, gemeloMovilidad } from '@/lib/data';
import { ScoreCircle } from '@/components/score-circle';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

export default function MovilidadPage() {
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

  const poliza = usuario.polizas[0];
  const factoresArray = Object.entries(gemeloMovilidad.factores).map(([key, value]) => ({
    nombre: key === 'suavidadManejo' ? 'Smooth Driving' :
            key === 'velocidadResponsable' ? 'Speed Compliance' :
            key === 'kilometraje' ? 'Mileage' :
            key === 'horariosSeguro' ? 'Safe Hours' :
            'Maintenance',
    ...value
  }));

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
              <div className="bg-primary/10 p-2 rounded-lg">
                <Car className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">{poliza.vehiculo}</h1>
                <p className="text-sm text-muted-foreground">Plate: {poliza.placa}</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 space-y-8">
        {/* Score Section */}
        <section>
          <Card className="bg-card border-border">
            <CardContent className="p-8">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div className="flex justify-center">
                  <ScoreCircle 
                    value={gemeloMovilidad.puntajeGeneral}
                    max={100}
                    label="Driving Score"
                    size={180}
                  />
                </div>
                <div className="space-y-4">
                  <Badge className="bg-primary/10 text-primary border-0">Your Driving Score</Badge>
                  <h2 className="text-3xl font-bold text-foreground">Good Driver</h2>
                  <p className="text-muted-foreground">
                    Keep improving to increase your discount further.
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="bg-secondary rounded-lg p-3 flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <Fuel className="h-4 w-4 text-muted-foreground" />
                        <span className="text-xs text-muted-foreground">Fuel</span>
                      </div>
                      <p className="text-xl font-bold text-foreground">{gemeloMovilidad.fuel}%</p>
                    </div>
                    <div className="bg-secondary rounded-lg p-3 flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <MapPin className="h-4 w-4 text-muted-foreground" />
                        <span className="text-xs text-muted-foreground">Location</span>
                      </div>
                      <p className="text-sm font-bold text-foreground">{gemeloMovilidad.location}</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Discount */}
        <section>
          <Card className="bg-card border border-primary/30">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Discount Earned</p>
                  <p className="text-4xl font-bold text-primary">{gemeloMovilidad.descuentoGanado}%</p>
                </div>
                <div className="text-right space-y-1">
                  <p className="text-sm text-muted-foreground">Savings</p>
                  <p className="text-3xl font-bold text-foreground">
                    ${gemeloMovilidad.ahorroEstimado.toLocaleString('es-CO')}
                  </p>
                  <p className="text-xs text-muted-foreground">COP on renewal</p>
                </div>
                <TrendingUp className="h-16 w-16 text-primary/10 hidden sm:block" />
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Factors */}
        <section>
          <h2 className="text-2xl font-bold text-foreground mb-4">Score Factors</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {factoresArray.map((factor, index) => (
              <Card key={index} className="bg-card border-border hover:border-primary/30 transition-colors">
                <CardHeader>
                  <CardTitle className="text-base text-foreground">{factor.nombre}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-end gap-2">
                    <span className="text-3xl font-bold text-primary">{factor.valor}</span>
                    <span className="text-lg text-muted-foreground mb-1">/100</span>
                  </div>
                  <Progress value={factor.valor} className="h-2" />
                  <p className="text-sm text-muted-foreground">{factor.descripcion}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Recent Trips */}
        <section>
          <h2 className="text-2xl font-bold text-foreground mb-4">Recent Trips</h2>
          <Card className="bg-card border-border">
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="border-border hover:bg-secondary">
                      <TableHead className="text-muted-foreground">Date</TableHead>
                      <TableHead className="text-muted-foreground">Route</TableHead>
                      <TableHead className="text-center text-muted-foreground">Distance</TableHead>
                      <TableHead className="text-center text-muted-foreground">Duration</TableHead>
                      <TableHead className="text-center text-muted-foreground">Score</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {gemeloMovilidad.ultimosViajes.map((viaje, index) => (
                      <TableRow key={index} className="border-border hover:bg-secondary">
                        <TableCell className="font-medium text-foreground">
                          <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4 text-muted-foreground" />
                            <span className="text-sm">{viaje.fecha}</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-foreground">
                          <div className="flex items-center gap-2">
                            <MapPin className="h-4 w-4 text-primary flex-shrink-0" />
                            <span className="text-sm">{viaje.origen} - {viaje.destino}</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-center">
                          <Badge variant="outline" className="border-border text-muted-foreground">{viaje.km} km</Badge>
                        </TableCell>
                        <TableCell className="text-center">
                          <div className="flex items-center justify-center gap-1 text-muted-foreground">
                            <Clock className="h-3 w-3" />
                            <span className="text-sm">{viaje.duracion}</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-center">
                          <Badge className={
                            viaje.puntaje >= 90 ? 'bg-success-green/10 text-success-green border-0' :
                            viaje.puntaje >= 80 ? 'bg-primary/10 text-primary border-0' :
                            'bg-gold/10 text-gold border-0'
                          }>
                            {viaje.puntaje}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Maintenance Alerts */}
        <section>
          <h2 className="text-2xl font-bold text-foreground mb-4">Maintenance</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="bg-card border-border">
              <CardContent className="p-6">
                <div className="flex items-start gap-3">
                  <div className="bg-primary/10 p-2 rounded-lg">
                    <Gauge className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Next Oil Change</p>
                    <p className="text-2xl font-bold text-foreground mt-1">{gemeloMovilidad.mantenimiento.proximoCambioAceite}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-alert-red/5 border border-alert-red/20">
              <CardContent className="p-6">
                <div className="flex items-start gap-3">
                  <div className="bg-alert-red/10 p-2 rounded-lg">
                    <Wrench className="h-6 w-6 text-alert-red" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Brake Alert</h3>
                    <p className="text-sm text-muted-foreground mt-1">{gemeloMovilidad.mantenimiento.alertas[0]}</p>
                    <p className="text-sm font-semibold text-alert-red mt-2 cursor-pointer hover:underline">{"Schedule Now →"}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Policy Info */}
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
