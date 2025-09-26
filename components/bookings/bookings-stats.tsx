import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar, Clock, CheckCircle, XCircle } from "lucide-react"

const stats = [
  {
    title: "Total Bookings",
    value: "156",
    change: "+12%",
    icon: Calendar,
    color: "text-blue-500",
  },
  {
    title: "This Week",
    value: "23",
    change: "+8%",
    icon: Clock,
    color: "text-green-500",
  },
  {
    title: "Confirmed",
    value: "142",
    change: "+15%",
    icon: CheckCircle,
    color: "text-emerald-500",
  },
  {
    title: "Cancelled",
    value: "14",
    change: "-5%",
    icon: XCircle,
    color: "text-red-500",
  },
]

export function BookingsStats() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-6">
      {stats.map((stat) => (
        <Card key={stat.title} className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-card-foreground">{stat.title}</CardTitle>
            <stat.icon className={`h-4 w-4 ${stat.color}`} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-card-foreground">{stat.value}</div>
            <p className="text-xs text-muted-foreground">
              <span className={stat.change.startsWith("+") ? "text-green-500" : "text-red-500"}>{stat.change}</span>{" "}
              from last month
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
