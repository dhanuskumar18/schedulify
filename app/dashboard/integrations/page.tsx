import { CalendarIntegrations } from "@/components/integrations/calendar-integrations"
import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"

export default function IntegrationsPage() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardSidebar />
      <div className="pl-64">
        <DashboardHeader />
        <main className="p-6">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">Calendar Integrations</h1>
            <p className="text-muted-foreground">Connect your external calendars to sync events and availability.</p>
          </div>
          <CalendarIntegrations />
        </main>
      </div>
    </div>
  )
}
