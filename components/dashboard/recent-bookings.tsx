import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const recentBookings = [
  {
    id: 1,
    client: "Sarah Johnson",
    email: "sarah@example.com",
    meeting: "30min Strategy Call",
    time: "Today, 2:00 PM",
    status: "confirmed",
    avatar: "/sarah-avatar.png",
  },
  {
    id: 2,
    client: "Mike Chen",
    email: "mike@example.com",
    meeting: "Product Demo",
    time: "Tomorrow, 10:00 AM",
    status: "pending",
    avatar: "/mike-avatar.jpg",
  },
  {
    id: 3,
    client: "Emily Davis",
    email: "emily@example.com",
    meeting: "Consultation",
    time: "Dec 28, 3:00 PM",
    status: "confirmed",
    avatar: "/emily-avatar.jpg",
  },
  {
    id: 4,
    client: "Alex Rodriguez",
    email: "alex@example.com",
    meeting: "Follow-up Meeting",
    time: "Dec 29, 11:00 AM",
    status: "confirmed",
    avatar: "/alex-avatar.png",
  },
]

export function RecentBookings() {
  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-card-foreground">Recent Bookings</CardTitle>
        <CardDescription className="text-muted-foreground">Your latest scheduled meetings</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recentBookings.map((booking) => (
            <div key={booking.id} className="flex items-center space-x-4">
              <Avatar className="h-10 w-10">
                <AvatarImage src={booking.avatar || "/placeholder.svg"} alt={booking.client} />
                <AvatarFallback className="bg-primary text-primary-foreground">
                  {booking.client
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 space-y-1">
                <p className="text-sm font-medium text-card-foreground">{booking.client}</p>
                <p className="text-xs text-muted-foreground">{booking.meeting}</p>
              </div>
              <div className="text-right space-y-1">
                <p className="text-xs text-muted-foreground">{booking.time}</p>
                <Badge variant={booking.status === "confirmed" ? "default" : "secondary"} className="text-xs">
                  {booking.status}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
