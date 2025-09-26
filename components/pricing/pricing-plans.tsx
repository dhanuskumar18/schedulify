"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Check, Star, Zap, Crown } from "lucide-react"

const plans = [
  {
    id: "free",
    name: "Free",
    description: "Perfect for getting started",
    monthlyPrice: 0,
    yearlyPrice: 0,
    icon: Zap,
    features: [
      "Up to 100 bookings/month",
      "1 calendar connection",
      "Basic scheduling",
      "Email notifications",
      "Mobile app access",
    ],
    limitations: ["TidyCal branding", "Basic support"],
    popular: false,
    cta: "Get Started",
  },
  {
    id: "pro",
    name: "Pro",
    description: "For growing businesses",
    monthlyPrice: 49,
    yearlyPrice: 490,
    icon: Star,
    features: [
      "Up to 2,000 bookings/month",
      "Unlimited calendar connections",
      "Advanced scheduling rules",
      "Custom branding",
      "Priority support",
      "Team collaboration (up to 25 members)",
      "Analytics & reporting",
      "API access",
      "Custom booking forms",
      "Payment collection",
    ],
    limitations: [],
    popular: true,
    cta: "Start Pro Trial",
  },
  {
    id: "enterprise",
    name: "Enterprise",
    description: "For large organizations",
    monthlyPrice: 149,
    yearlyPrice: 1490,
    icon: Crown,
    features: [
      "Unlimited bookings",
      "Unlimited team members",
      "Advanced integrations",
      "Custom workflows",
      "Dedicated support",
      "SSO & advanced security",
      "Custom contracts",
      "White-label solution",
      "Advanced analytics",
      "Priority feature requests",
    ],
    limitations: [],
    popular: false,
    cta: "Contact Sales",
  },
]

export function PricingPlans() {
  const [isYearly, setIsYearly] = useState(false)
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null)

  const handleSelectPlan = async (planId: string) => {
    setLoadingPlan(planId)

    // Simulate API call
    setTimeout(() => {
      if (planId === "enterprise") {
        // Open contact form or redirect to sales
        window.location.href = "mailto:sales@tidycal.com"
      } else {
        // Redirect to Stripe checkout or dashboard
        window.location.href = "/dashboard"
      }
      setLoadingPlan(null)
    }, 1000)
  }

  return (
    <div className="space-y-8">
      {/* Billing Toggle */}
      <div className="flex items-center justify-center space-x-4">
        <Label htmlFor="billing-toggle" className="text-foreground">
          Monthly
        </Label>
        <Switch id="billing-toggle" checked={isYearly} onCheckedChange={setIsYearly} />
        <Label htmlFor="billing-toggle" className="text-foreground">
          Yearly
        </Label>
        <Badge variant="outline" className="bg-green-500/10 text-green-500 border-green-500/20">
          Save 17%
        </Badge>
      </div>

      {/* Pricing Cards */}
      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {plans.map((plan) => {
          const price = isYearly ? plan.yearlyPrice : plan.monthlyPrice
          const monthlyPrice = isYearly ? Math.round(plan.yearlyPrice / 12) : plan.monthlyPrice

          return (
            <Card
              key={plan.id}
              className={`relative bg-card border-border ${plan.popular ? "border-primary shadow-lg scale-105" : ""}`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-primary text-primary-foreground">Most Popular</Badge>
                </div>
              )}

              <CardHeader className="text-center pb-8">
                <div className="flex justify-center mb-4">
                  <plan.icon className="h-12 w-12 text-primary" />
                </div>
                <CardTitle className="text-2xl font-bold text-card-foreground">{plan.name}</CardTitle>
                <p className="text-muted-foreground">{plan.description}</p>

                <div className="mt-6">
                  <div className="flex items-baseline justify-center">
                    <span className="text-4xl font-bold text-card-foreground">${monthlyPrice}</span>
                    <span className="text-muted-foreground ml-1">/month</span>
                  </div>
                  {isYearly && plan.yearlyPrice > 0 && (
                    <p className="text-sm text-muted-foreground mt-1">Billed annually (${price}/year)</p>
                  )}
                </div>
              </CardHeader>

              <CardContent className="space-y-6">
                <Button
                  onClick={() => handleSelectPlan(plan.id)}
                  disabled={loadingPlan === plan.id}
                  className={`w-full ${
                    plan.popular
                      ? "bg-primary hover:bg-primary/90 text-primary-foreground"
                      : "bg-secondary hover:bg-secondary/90 text-secondary-foreground"
                  }`}
                >
                  {loadingPlan === plan.id ? "Processing..." : plan.cta}
                </Button>

                <div className="space-y-3">
                  <h4 className="font-medium text-card-foreground">What's included:</h4>
                  <ul className="space-y-2">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-start space-x-3">
                        <Check className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-card-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {plan.limitations.length > 0 && (
                    <div className="pt-4 border-t border-border">
                      <ul className="space-y-2">
                        {plan.limitations.map((limitation, index) => (
                          <li key={index} className="flex items-start space-x-3">
                            <div className="h-4 w-4 mt-0.5 flex-shrink-0">
                              <div className="h-1 w-4 bg-muted-foreground rounded" />
                            </div>
                            <span className="text-sm text-muted-foreground">{limitation}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
