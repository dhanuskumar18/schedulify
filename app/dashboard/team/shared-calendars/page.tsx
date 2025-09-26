import { SharedCalendars } from "@/components/team/shared-calendars"
import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"

export default function SharedCalendarsPage() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardSidebar />
      <div className="pl-64">
        <DashboardHeader />
        <main className="p-6">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">Shared Calendars</h1>
            <p className="text-muted-foreground">Manage team calendars and collaborative scheduling.</p>
          </div>
          <SharedCalendars />
        </main>
      </div>
    </div>
  )
}
