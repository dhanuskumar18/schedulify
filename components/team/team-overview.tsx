import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Calendar, Clock, TrendingUp } from "lucide-react"

const stats = [
  {
    title: "Team Members",
    value: "12",
    change: "+2 this month",
    changeType: "positive" as const,
    icon: Users,
  },
  {
    title: "Shared Calendars",
    value: "8",
    change: "+1 this week",
    changeType: "positive" as const,
    icon: Calendar,
  },
  {
    title: "Team Bookings",
    value: "347",
    change: "+23% vs last month",
    changeType: "positive" as const,
    icon: Clock,
  },
  {
    title: "Collaboration Score",
    value: "94%",
    change: "+5% improvement",
    changeType: "positive" as const,
    icon: TrendingUp,
  },
]

export function TeamOverview() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.title} className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-card-foreground">{stat.title}</CardTitle>
            <stat.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-card-foreground">{stat.value}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-500">{stat.change}</span>
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
