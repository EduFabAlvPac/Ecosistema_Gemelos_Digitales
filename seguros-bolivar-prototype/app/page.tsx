import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Building2, Home, Car, Shield, TrendingDown, Activity, Zap } from "lucide-react"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-background/95 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold text-foreground">Seguros Bolivar</span>
          </div>
          <Link href="/login">
            <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
              Sign In
            </Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 md:py-32">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 bg-primary/10 rounded-full px-4 py-1.5 mb-4">
            <Zap className="h-4 w-4 text-primary" />
            <span className="text-sm text-primary font-medium">Digital Twin Technology</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-foreground leading-tight text-balance">
            Your Insurance, Connected & Intelligent
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto text-pretty">
            Monitor your enterprise, home and vehicle in real-time. Prevent risks before they happen.
          </p>
          <div className="pt-4">
            <Link href="/login">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg h-auto">
                Access My Account
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {[
            {
              icon: Building2,
              title: "Enterprise",
              desc: "Smart monitoring of critical equipment. Prevent failures before they impact your operation.",
              features: ["Real-time sensors", "Up to 75% risk reduction"],
              iconColor: "text-gold",
              iconBg: "bg-gold/10"
            },
            {
              icon: Home,
              title: "Home",
              desc: "Weather alerts, security analysis and smart protection of your assets.",
              features: ["Weather alerts", "Zone & risk analysis"],
              iconColor: "text-success-green",
              iconBg: "bg-success-green/10"
            },
            {
              icon: Car,
              title: "Mobility",
              desc: "Drive better, save more. Discounts up to 25% based on your driving style.",
              features: ["Driving analysis", "Automatic discounts"],
              iconColor: "text-primary",
              iconBg: "bg-primary/10"
            }
          ].map(({ icon: Icon, title, desc, features, iconColor, iconBg }) => (
            <Card key={title} className="bg-card border-border hover:border-primary/30 transition-all duration-300">
              <CardContent className="p-8 space-y-4">
                <div className={`${iconBg} p-4 rounded-lg w-fit`}>
                  <Icon className={`h-10 w-10 ${iconColor}`} />
                </div>
                <h3 className="text-2xl font-bold text-foreground">{title}</h3>
                <p className="text-muted-foreground leading-relaxed">{desc}</p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {features.map(f => (
                    <li key={f} className="flex items-center gap-2">
                      <Activity className="h-4 w-4 text-success-green" />
                      {f}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-card border-y border-border py-16 mt-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto text-center">
            {[
              { value: "75%", label: "Risk Reduction" },
              { value: "25%", label: "Premium Savings" },
              { value: "24/7", label: "Continuous Monitoring" }
            ].map(({ value, label }) => (
              <div key={label}>
                <p className="text-4xl font-bold text-primary">{value}</p>
                <p className="text-sm text-muted-foreground mt-2">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 mt-16">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Shield className="h-5 w-5 text-primary" />
            <span className="font-semibold text-foreground">Seguros Bolivar</span>
          </div>
          <p>Unified Digital Twin Ecosystem</p>
          <p className="mt-1">2025 Seguros Bolivar. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
