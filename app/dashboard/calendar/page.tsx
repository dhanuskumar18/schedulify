import { EnhancedCalendarView } from "@/components/calendar/enhanced-calendar-view"
import { CalendarSidebar } from "@/components/calendar/calendar-sidebar"
import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"

export default function CalendarPage() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardSidebar />
      <div className="pl-64">
        <DashboardHeader />
        <div className="flex">
          <CalendarSidebar />
          <main className="flex-1 p-6">
            <EnhancedCalendarView />
          </main>
        </div>
      </div>
    </div>
  )
}
