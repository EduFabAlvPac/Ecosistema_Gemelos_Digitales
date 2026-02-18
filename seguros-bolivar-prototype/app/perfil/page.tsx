'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowLeft, User, Mail, Phone, MapPin, FileText, Calendar, DollarSign, Bell, LogOut } from 'lucide-react';
import { usuario } from '@/lib/data';
import { toast } from 'sonner';

export default function PerfilPage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [notifWhatsApp, setNotifWhatsApp] = useState(true);
  const [notifPush, setNotifPush] = useState(true);
  const [frecuenciaReportes, setFrecuenciaReportes] = useState('semanal');

  useEffect(() => {
    setMounted(true);
    const isAuth = localStorage.getItem('isAuthenticated');
    if (!isAuth) router.push('/login');
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('userName');
    toast.success('Session closed');
    router.push('/');
  };

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-background/95 backdrop-blur-sm border-b border-border sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4 flex items-center gap-4">
          <Link href="/dashboard">
            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-xl font-bold text-foreground">My Profile</h1>
            <p className="text-sm text-muted-foreground">Personal info & settings</p>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 space-y-6">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Personal Info */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-foreground">
                <User className="h-5 w-5" />
                Personal Information
              </CardTitle>
              <CardDescription>Your registered data at Seguros Bolivar</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                {[
                  { id: 'nombre', icon: null, label: 'Full Name', value: usuario.nombre },
                  { id: 'email', icon: Mail, label: 'Email', value: usuario.email },
                  { id: 'telefono', icon: Phone, label: 'Phone', value: usuario.telefono },
                  { id: 'ciudad', icon: MapPin, label: 'City', value: usuario.ciudad }
                ].map(({ id, icon: Icon, label, value }) => (
                  <div key={id} className="space-y-2">
                    <Label htmlFor={id} className="text-foreground">{label}</Label>
                    <div className="flex items-center gap-2">
                      {Icon && <Icon className="h-4 w-4 text-muted-foreground" />}
                      <Input id={id} value={value} disabled className="bg-secondary border-border text-foreground" />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Active Policies */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-foreground">
                <FileText className="h-5 w-5" />
                Active Policies
              </CardTitle>
              <CardDescription>{usuario.polizas.length} registered policies</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {usuario.polizas.map((poliza, index) => (
                <Card key={index} className="border-l-4 border-l-primary bg-secondary border-border">
                  <CardContent className="p-4">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <Badge className="capitalize bg-primary/10 text-primary border-0">{poliza.tipo}</Badge>
                          <Badge className="bg-success-green/10 text-success-green border-0">Active</Badge>
                        </div>
                        <p className="font-semibold text-foreground">
                          {poliza.vehiculo || poliza.inmueble || poliza.empresa}
                        </p>
                        <p className="text-sm text-muted-foreground">Policy # {poliza.numero}</p>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-muted-foreground flex items-center gap-1">
                            <DollarSign className="h-3 w-3" /> Premium
                          </p>
                          <p className="font-semibold text-foreground">${poliza.prima.toLocaleString('es-CO')}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground flex items-center gap-1">
                            <Calendar className="h-3 w-3" /> Valid Until
                          </p>
                          <p className="font-semibold text-foreground">
                            {new Date(poliza.vigencia).toLocaleDateString('es-CO', { day: 'numeric', month: 'short', year: 'numeric' })}
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </CardContent>
          </Card>

          {/* Notifications */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-foreground">
                <Bell className="h-5 w-5" />
                Notifications
              </CardTitle>
              <CardDescription>Configure how and when you receive notifications</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label htmlFor="whatsapp" className="text-base text-foreground">WhatsApp Notifications</Label>
                  <p className="text-sm text-muted-foreground">Receive important alerts and updates</p>
                </div>
                <Switch id="whatsapp" checked={notifWhatsApp} onCheckedChange={setNotifWhatsApp} />
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label htmlFor="push" className="text-base text-foreground">Push Notifications</Label>
                  <p className="text-sm text-muted-foreground">Real-time notifications on your device</p>
                </div>
                <Switch id="push" checked={notifPush} onCheckedChange={setNotifPush} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="frecuencia" className="text-foreground">Report Frequency</Label>
                <Select value={frecuenciaReportes} onValueChange={setFrecuenciaReportes}>
                  <SelectTrigger id="frecuencia" className="bg-secondary border-border text-foreground">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    <SelectItem value="diario">Daily</SelectItem>
                    <SelectItem value="semanal">Weekly</SelectItem>
                    <SelectItem value="mensual">Monthly</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-xs text-muted-foreground">Summary of your digital twins status</p>
              </div>
              <Button className="w-full md:w-auto bg-primary hover:bg-primary/90 text-primary-foreground" onClick={() => toast.success('Preferences saved')}>
                Save Preferences
              </Button>
            </CardContent>
          </Card>

          {/* Logout */}
          <Card className="border-alert-red/20 bg-card">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Sign Out</h3>
                  <p className="text-sm text-muted-foreground">Securely sign out of your account</p>
                </div>
                <Button
                  variant="outline"
                  className="text-alert-red border-alert-red/30 hover:bg-alert-red hover:text-white md:w-auto"
                  onClick={handleLogout}
                >
                  <LogOut className="h-4 w-4 mr-2" />
                  Sign Out
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
