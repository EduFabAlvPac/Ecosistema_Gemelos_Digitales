'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { ArrowLeft, Car, Home, Building2, Upload, CheckCircle2, FileText } from 'lucide-react';
import { toast } from 'sonner';

export default function SiniestrosPage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [step, setStep] = useState(1);
  const [tipoPoliza, setTipoPoliza] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [loading, setLoading] = useState(false);
  const [numeroCaso, setNumeroCaso] = useState('');

  useEffect(() => {
    setMounted(true);
    const isAuth = localStorage.getItem('isAuthenticated');
    if (!isAuth) router.push('/login');
  }, [router]);

  if (!mounted) return null;

  const handleSubmit = async () => {
    if (!descripcion.trim()) {
      toast.error('Please describe what happened');
      return;
    }
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    const caso = `SIN-2025-${Math.floor(Math.random() * 900000) + 100000}`;
    setNumeroCaso(caso);
    setLoading(false);
    setStep(3);
    toast.success('Report submitted successfully');
  };

  const cards = [
    { key: 'movilidad', icon: Car, color: 'text-primary', bg: 'bg-primary/10', label: 'Mobility', desc: 'Accidents, theft, vehicle damage' },
    { key: 'hogar', icon: Home, color: 'text-success-green', bg: 'bg-success-green/10', label: 'Home', desc: 'Floods, theft, structural damage' },
    { key: 'empresas', icon: Building2, color: 'text-gold', bg: 'bg-gold/10', label: 'Enterprise', desc: 'Equipment failure, fire, theft' }
  ];

  if (step === 1) {
    return (
      <div className="min-h-screen bg-background">
        <header className="bg-background/95 backdrop-blur-sm border-b border-border sticky top-0 z-40">
          <div className="container mx-auto px-4 py-4 flex items-center gap-4">
            <Link href="/dashboard">
              <Button variant="ghost" size="icon" className="text-muted-foreground"><ArrowLeft className="h-5 w-5" /></Button>
            </Link>
            <div>
              <h1 className="text-xl font-bold text-foreground">Report a Claim</h1>
              <p className="text-sm text-muted-foreground">Quick & easy</p>
            </div>
          </div>
        </header>
        <main className="container mx-auto px-4 py-8">
          <div className="max-w-3xl mx-auto">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">What type of claim?</CardTitle>
                <CardDescription>Select the policy related to the incident</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-3 gap-4">
                  {cards.map(({ key, icon: Icon, color, bg, label, desc }) => (
                    <Card
                      key={key}
                      className={`cursor-pointer transition-all ${
                        tipoPoliza === key ? 'border-2 border-primary bg-primary/5' : 'bg-secondary border-border hover:border-primary/30'
                      }`}
                      onClick={() => setTipoPoliza(key)}
                    >
                      <CardContent className="p-6 text-center space-y-3">
                        <div className={`${bg} p-4 rounded-lg inline-block`}>
                          <Icon className={`h-10 w-10 ${color}`} />
                        </div>
                        <h3 className="font-semibold text-foreground">{label}</h3>
                        <p className="text-xs text-muted-foreground">{desc}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground" size="lg" disabled={!tipoPoliza} onClick={() => setStep(2)}>
                  Continue
                </Button>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    );
  }

  if (step === 2) {
    return (
      <div className="min-h-screen bg-background">
        <header className="bg-background/95 backdrop-blur-sm border-b border-border sticky top-0 z-40">
          <div className="container mx-auto px-4 py-4 flex items-center gap-4">
            <Button variant="ghost" size="icon" className="text-muted-foreground" onClick={() => setStep(1)}><ArrowLeft className="h-5 w-5" /></Button>
            <div>
              <h1 className="text-xl font-bold text-foreground">Claim Details</h1>
              <p className="text-sm text-muted-foreground capitalize">Policy: {tipoPoliza}</p>
            </div>
          </div>
        </header>
        <main className="container mx-auto px-4 py-8">
          <div className="max-w-3xl mx-auto">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">Tell us what happened</CardTitle>
                <CardDescription>Provide as much detail as possible</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="descripcion" className="text-foreground">Incident description *</Label>
                  <Textarea
                    id="descripcion"
                    placeholder="Describe what happened, when, where..."
                    value={descripcion}
                    onChange={(e) => setDescripcion(e.target.value)}
                    rows={6}
                    className="resize-none bg-secondary border-border text-foreground"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="fecha" className="text-foreground">Incident date</Label>
                  <input
                    id="fecha"
                    type="date"
                    className="flex h-11 w-full rounded-md border border-border bg-secondary px-3 py-2 text-sm text-foreground"
                    defaultValue={new Date().toISOString().split('T')[0]}
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-foreground">Photos (optional)</Label>
                  <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary/50 transition-colors cursor-pointer">
                    <Upload className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">Click to upload or drag files here</p>
                    <p className="text-xs text-muted-foreground mt-1">PNG, JPG up to 10MB</p>
                  </div>
                </div>
                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground" size="lg" onClick={handleSubmit} disabled={loading}>
                  {loading ? 'Submitting...' : 'Submit Report'}
                </Button>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-background/95 backdrop-blur-sm border-b border-border sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4 flex items-center gap-4">
          <Link href="/dashboard">
            <Button variant="ghost" size="icon" className="text-muted-foreground"><ArrowLeft className="h-5 w-5" /></Button>
          </Link>
          <h1 className="text-xl font-bold text-foreground">Report Received</h1>
        </div>
      </header>
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <Card className="bg-card border border-success-green/30">
            <CardContent className="p-8 text-center space-y-6">
              <div className="bg-success-green/10 p-4 rounded-full inline-block">
                <CheckCircle2 className="h-16 w-16 text-success-green" />
              </div>
              <div className="space-y-2">
                <h2 className="text-2xl font-bold text-foreground">Report received!</h2>
                <p className="text-muted-foreground">Your claim has been registered successfully</p>
              </div>
              <div className="bg-secondary p-6 rounded-lg space-y-2">
                <p className="text-sm text-muted-foreground">Case number</p>
                <p className="text-3xl font-bold text-primary">{numeroCaso}</p>
                <p className="text-xs text-muted-foreground">Save this number for tracking</p>
              </div>
              <div className="space-y-3 text-left bg-secondary p-4 rounded-lg">
                <div className="flex items-start gap-3">
                  <FileText className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-foreground">Next steps</p>
                    <ul className="text-sm text-muted-foreground mt-2 space-y-1 list-disc list-inside">
                      <li>{"You'll receive a quote within 2 hours"}</li>
                      <li>An adjuster will contact you within 24 hours</li>
                      <li>You can add additional photos from your profile</li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="pt-4 space-y-3">
                <Link href="/dashboard" className="block">
                  <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground" size="lg">Back to Dashboard</Button>
                </Link>
                <Button variant="outline" className="w-full border-border text-foreground" onClick={() => { setStep(1); setTipoPoliza(''); setDescripcion(''); setNumeroCaso(''); }}>
                  Report another claim
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
