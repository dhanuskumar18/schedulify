import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar"
import { DashboardStats } from "@/components/dashboard/dashboard-stats"
import { RecentBookings } from "@/components/dashboard/recent-bookings"
import { UpcomingMeetings } from "@/components/dashboard/upcoming-meetings"

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardSidebar />
      <div className="pl-64">
        <DashboardHeader />
        <main className="p-6">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">Dashboard</h1>
            <p className="text-muted-foreground">Welcome back! Here's what's happening with your schedule.</p>
          </div>

          <DashboardStats />

          <div className="grid lg:grid-cols-2 gap-6 mt-6">
            <RecentBookings />
            <UpcomingMeetings />
          </div>
        </main>
      </div>
    </div>
  )
}
