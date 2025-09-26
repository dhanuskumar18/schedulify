"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Crown, Calendar, Users, Zap, ArrowUpRight } from "lucide-react"

export function SubscriptionCard() {
  const [isLoading, setIsLoading] = useState(false)

  const handleUpgrade = () => {
    setIsLoading(true)
    // Simulate upgrade process
    setTimeout(() => setIsLoading(false), 2000)
  }

  const handleManage = () => {
    // Open Stripe customer portal
    window.open("https://billing.stripe.com/p/login/test_123", "_blank")
  }

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-card-foreground flex items-center">
            <Crown className="mr-2 h-5 w-5 text-primary" />
            Current Subscription
          </CardTitle>
          <Badge className="bg-primary text-primary-foreground">Pro Plan</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-card-foreground">Monthly Price</span>
            <span className="text-lg font-semibold text-card-foreground">$49/month</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-card-foreground">Next Billing Date</span>
            <span className="text-sm text-muted-foreground">January 15, 2025</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-card-foreground">Payment Method</span>
            <span className="text-sm text-muted-foreground">•••• 4242</span>
          </div>
        </div>

        <div className="space-y-3">
          <h4 className="text-sm font-medium text-card-foreground">Usage This Month</h4>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center space-x-2">
                <Calendar className="h-4 w-4 text-blue-500" />
                <span className="text-card-foreground">Bookings</span>
              </div>
              <span className="text-muted-foreground">847 / 2,000</span>
            </div>
            <Progress value={42} className="h-2" />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center space-x-2">
                <Users className="h-4 w-4 text-purple-500" />
                <span className="text-card-foreground">Team Members</span>
              </div>
              <span className="text-muted-foreground">12 / 25</span>
            </div>
            <Progress value={48} className="h-2" />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center space-x-2">
                <Zap className="h-4 w-4 text-orange-500" />
                <span className="text-card-foreground">API Calls</span>
              </div>
              <span className="text-muted-foreground">15,420 / 50,000</span>
            </div>
            <Progress value={31} className="h-2" />
          </div>
        </div>

        <div className="flex space-x-3">
          <Button
            onClick={handleUpgrade}
            disabled={isLoading}
            className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
          >
            {isLoading ? "Processing..." : "Upgrade Plan"}
            <ArrowUpRight className="ml-2 h-4 w-4" />
          </Button>
          <Button variant="outline" onClick={handleManage} className="border-border text-foreground bg-transparent">
            Manage
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
