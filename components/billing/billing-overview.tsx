import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CreditCard, Calendar, Users, TrendingUp } from "lucide-react"

const stats = [
  {
    title: "Current Plan",
    value: "Pro",
    description: "Billed monthly",
    icon: CreditCard,
    badge: "Active",
    badgeColor: "bg-green-500/10 text-green-500 border-green-500/20",
  },
  {
    title: "Monthly Usage",
    value: "847",
    description: "of 2,000 bookings",
    icon: Calendar,
    badge: "42% used",
    badgeColor: "bg-blue-500/10 text-blue-500 border-blue-500/20",
  },
  {
    title: "Team Members",
    value: "12",
    description: "of 25 seats",
    icon: Users,
    badge: "48% used",
    badgeColor: "bg-purple-500/10 text-purple-500 border-purple-500/20",
  },
  {
    title: "Next Billing",
    value: "$49",
    description: "Due Jan 15, 2025",
    icon: TrendingUp,
    badge: "Auto-pay",
    badgeColor: "bg-orange-500/10 text-orange-500 border-orange-500/20",
  },
]

export function BillingOverview() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.title} className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-card-foreground">{stat.title}</CardTitle>
            <stat.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-card-foreground mb-1">{stat.value}</div>
            <p className="text-xs text-muted-foreground mb-2">{stat.description}</p>
            <Badge variant="outline" className={stat.badgeColor}>
              {stat.badge}
            </Badge>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
