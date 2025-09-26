import { PricingPlans } from "@/components/pricing/pricing-plans"
import { PricingFAQ } from "@/components/pricing/pricing-faq"
import { Calendar } from "lucide-react"

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Calendar className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold text-foreground">TidyCal</span>
            </div>
            <nav className="hidden md:flex items-center space-x-6">
              <a href="/" className="text-muted-foreground hover:text-foreground transition-colors">
                Home
              </a>
              <a href="#features" className="text-muted-foreground hover:text-foreground transition-colors">
                Features
              </a>
              <a href="/pricing" className="text-foreground font-medium">
                Pricing
              </a>
              <a href="/dashboard" className="text-muted-foreground hover:text-foreground transition-colors">
                Dashboard
              </a>
            </nav>
          </div>
        </div>
      </header>

      <main className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <div className="mb-6">
              <span className="text-primary text-sm font-medium tracking-wide uppercase">Flexible Pricing</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">
              Plans that scale with your business
            </h1>
            <p className="text-xl text-muted-foreground mb-8 text-pretty max-w-2xl mx-auto">
              Start free and upgrade as you grow. All plans include our core scheduling features with advanced options
              for teams and enterprises.
            </p>
          </div>

          <PricingPlans />
          <PricingFAQ />
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-12 px-4">
        <div className="container mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Calendar className="h-6 w-6 text-primary" />
            <span className="text-lg font-semibold text-foreground">TidyCal</span>
          </div>
          <p className="text-muted-foreground text-sm">
            © 2025 TidyCal. All rights reserved. Built with modern scheduling in mind.
          </p>
        </div>
      </footer>
    </div>
  )
}
