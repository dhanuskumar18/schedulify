import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, Video } from "lucide-react"

const upcomingMeetings = [
  {
    id: 1,
    title: "Strategy Call with Sarah",
    time: "2:00 PM - 2:30 PM",
    date: "Today",
    type: "video",
    color: "bg-blue-500",
  },
  {
    id: 2,
    title: "Product Demo",
    time: "10:00 AM - 11:00 AM",
    date: "Tomorrow",
    type: "video",
    color: "bg-green-500",
  },
  {
    id: 3,
    title: "Team Standup",
    time: "9:00 AM - 9:30 AM",
    date: "Dec 28",
    type: "video",
    color: "bg-purple-500",
  },
  {
    id: 4,
    title: "Client Consultation",
    time: "3:00 PM - 4:00 PM",
    date: "Dec 28",
    type: "phone",
    color: "bg-orange-500",
  },
]

export function UpcomingMeetings() {
  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-card-foreground">Upcoming Meetings</CardTitle>
        <CardDescription className="text-muted-foreground">Your schedule for the next few days</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {upcomingMeetings.map((meeting) => (
            <div key={meeting.id} className="flex items-center space-x-4">
              <div className={`w-3 h-3 rounded-full ${meeting.color}`} />
              <div className="flex-1 space-y-1">
                <p className="text-sm font-medium text-card-foreground">{meeting.title}</p>
                <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                  <Calendar className="h-3 w-3" />
                  <span>{meeting.date}</span>
                  <Clock className="h-3 w-3" />
                  <span>{meeting.time}</span>
                </div>
              </div>
              <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                {meeting.type === "video" ? <Video className="h-4 w-4" /> : <span className="text-xs">Call</span>}
              </Button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
