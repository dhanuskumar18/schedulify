import { AvailabilitySettings } from "@/components/availability/availability-settings"
import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"

export default function AvailabilityPage() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardSidebar />
      <div className="pl-64">
        <DashboardHeader />
        <main className="p-6">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">Availability</h1>
            <p className="text-muted-foreground">Set your working hours and availability preferences.</p>
          </div>
          <AvailabilitySettings />
        </main>
      </div>
    </div>
  )
}
