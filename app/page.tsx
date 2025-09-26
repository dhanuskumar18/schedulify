import { LoginForm } from "@/components/auth/login-form"
import { Calendar, Clock, Users, Zap } from "lucide-react"

export default function HomePage() {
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
              <a href="#features" className="text-muted-foreground hover:text-foreground transition-colors">
                Features
              </a>
              <a href="#pricing" className="text-muted-foreground hover:text-foreground transition-colors">
                Pricing
              </a>
              <a href="#about" className="text-muted-foreground hover:text-foreground transition-colors">
                About
              </a>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center max-w-4xl">
          <div className="mb-6">
            <span className="text-primary text-sm font-medium tracking-wide uppercase">Smart Scheduling Platform</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">
            Schedule meetings that actually happen
          </h1>
          <p className="text-xl text-muted-foreground mb-8 text-pretty max-w-2xl mx-auto">
            Empower your entire organization to schedule efficiently, while ensuring security and professionalism remain
            at the forefront.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <LoginForm />
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">Everything you need to schedule smarter</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Professional scheduling tools designed for modern teams and individuals.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="mb-4">
                <Calendar className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-card-foreground mb-2">Calendar Integration</h3>
              <p className="text-muted-foreground text-sm">
                Seamlessly sync with Google Calendar, Outlook, and other popular calendar apps.
              </p>
            </div>

            <div className="bg-card border border-border rounded-lg p-6">
              <div className="mb-4">
                <Clock className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-card-foreground mb-2">Smart Scheduling</h3>
              <p className="text-muted-foreground text-sm">
                AI-powered scheduling that finds the perfect time for everyone automatically.
              </p>
            </div>

            <div className="bg-card border border-border rounded-lg p-6">
              <div className="mb-4">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-card-foreground mb-2">Team Collaboration</h3>
              <p className="text-muted-foreground text-sm">
                Coordinate team schedules, manage availability, and book group meetings effortlessly.
              </p>
            </div>

            <div className="bg-card border border-border rounded-lg p-6">
              <div className="mb-4">
                <Zap className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-card-foreground mb-2">Instant Booking</h3>
              <p className="text-muted-foreground text-sm">
                Share your booking link and let clients schedule meetings instantly, 24/7.
              </p>
            </div>
          </div>
        </div>
      </section>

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
