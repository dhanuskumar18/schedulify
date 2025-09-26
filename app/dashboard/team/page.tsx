import { TeamOverview } from "@/components/team/team-overview"
import { TeamMembers } from "@/components/team/team-members"
import { TeamInvitations } from "@/components/team/team-invitations"
import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"

export default function TeamPage() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardSidebar />
      <div className="pl-64">
        <DashboardHeader />
        <main className="p-6">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">Team Management</h1>
            <p className="text-muted-foreground">Manage your team members, roles, and collaborative scheduling.</p>
          </div>

          <div className="space-y-6">
            <TeamOverview />
            <div className="grid lg:grid-cols-2 gap-6">
              <TeamMembers />
              <TeamInvitations />
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
