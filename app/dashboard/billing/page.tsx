import { BillingOverview } from "@/components/billing/billing-overview"
import { SubscriptionCard } from "@/components/billing/subscription-card"
import { PaymentMethods } from "@/components/billing/payment-methods"
import { BillingHistory } from "@/components/billing/billing-history"
import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"

export default function BillingPage() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardSidebar />
      <div className="pl-64">
        <DashboardHeader />
        <main className="p-6">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">Billing & Subscription</h1>
            <p className="text-muted-foreground">Manage your subscription, payment methods, and billing history.</p>
          </div>

          <div className="space-y-6">
            <BillingOverview />
            <div className="grid lg:grid-cols-2 gap-6">
              <SubscriptionCard />
              <PaymentMethods />
            </div>
            <BillingHistory />
          </div>
        </main>
      </div>
    </div>
  )
}
