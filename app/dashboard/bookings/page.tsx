import { BookingsHeader } from "@/components/bookings/bookings-header"
import { BookingsTable } from "@/components/bookings/bookings-table"
import { BookingsStats } from "@/components/bookings/bookings-stats"
import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"

export default function BookingsPage() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardSidebar />
      <div className="pl-64">
        <DashboardHeader />
        <main className="p-6">
          <BookingsHeader />
          <BookingsStats />
          <BookingsTable />
        </main>
      </div>
    </div>
  )
}
