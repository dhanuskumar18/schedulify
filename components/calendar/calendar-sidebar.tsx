"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, Users, Plus, Send as Sync, CheckCircle } from "lucide-react"

const upcomingEvents = [
  {
    id: 1,
    title: "Strategy Call with Sarah",
    time: "2:00 PM",
    date: "Today",
    attendees: 2,
    color: "bg-blue-500",
    source: "TidyCal",
  },
  {
    id: 2,
    title: "Product Demo",
    time: "10:00 AM",
    date: "Tomorrow",
    attendees: 5,
    color: "bg-green-500",
    source: "TidyCal",
  },
  {
    id: 3,
    title: "Team Standup",
    time: "9:00 AM",
    date: "Dec 28",
    attendees: 8,
    color: "bg-purple-500",
    source: "Google Calendar",
  },
]

const calendars = [
  { id: 1, name: "TidyCal", color: "bg-blue-500", enabled: true, source: "local", synced: true },
  { id: 2, name: "Google Work", color: "bg-green-500", enabled: true, source: "google", synced: true },
  { id: 3, name: "Google Personal", color: "bg-green-400", enabled: false, source: "google", synced: true },
  { id: 4, name: "Outlook", color: "bg-orange-500", enabled: false, source: "outlook", synced: false },
]

export function CalendarSidebar() {
  const [enabledCalendars, setEnabledCalendars] = useState(
    calendars.reduce((acc, cal) => ({ ...acc, [cal.id]: cal.enabled }), {}),
  )
  const [lastSync, setLastSync] = useState("2 minutes ago")

  const toggleCalendar = (id: number) => {
    setEnabledCalendars((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const handleSync = () => {
    setLastSync("Syncing...")
    setTimeout(() => setLastSync("Just now"), 2000)
  }

  const getSourceBadgeColor = (source: string) => {
    switch (source) {
      case "google":
        return "bg-green-500/10 text-green-500 border-green-500/20"
      case "outlook":
        return "bg-orange-500/10 text-orange-500 border-orange-500/20"
      default:
        return "bg-blue-500/10 text-blue-500 border-blue-500/20"
    }
  }

  return (
    <div className="w-80 p-6 border-r border-border space-y-6">
      <Card className="bg-card border-border">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-card-foreground flex items-center">
              <Calendar className="mr-2 h-4 w-4" />
              My Calendars
            </CardTitle>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleSync}
              className="text-muted-foreground hover:text-foreground"
            >
              <Sync className="h-3 w-3" />
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">Last sync: {lastSync}</p>
        </CardHeader>
        <CardContent className="space-y-3">
          {calendars.map((calendar) => (
            <div key={calendar.id} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => toggleCalendar(calendar.id)}
                  className={`w-4 h-4 rounded ${calendar.color} ${
                    enabledCalendars[calendar.id] ? "opacity-100" : "opacity-30"
                  } transition-opacity`}
                />
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <span
                      className={`text-sm ${
                        enabledCalendars[calendar.id] ? "text-card-foreground" : "text-muted-foreground"
                      }`}
                    >
                      {calendar.name}
                    </span>
                    {calendar.synced && <CheckCircle className="h-3 w-3 text-green-500" />}
                  </div>
                  <Badge variant="outline" className={`text-xs ${getSourceBadgeColor(calendar.source)}`}>
                    {calendar.source === "local" ? "TidyCal" : calendar.source}
                  </Badge>
                </div>
              </div>
            </div>
          ))}
          <Button
            variant="ghost"
            size="sm"
            className="w-full justify-start text-muted-foreground hover:text-foreground"
          >
            <Plus className="mr-2 h-3 w-3" />
            Connect Calendar
          </Button>
        </CardContent>
      </Card>

      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-card-foreground flex items-center">
            <Clock className="mr-2 h-4 w-4" />
            Upcoming Events
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {upcomingEvents.map((event) => (
            <div key={event.id} className="flex items-start space-x-3">
              <div className={`w-3 h-3 rounded-full ${event.color} mt-1`} />
              <div className="flex-1 space-y-1">
                <p className="text-sm font-medium text-card-foreground">{event.title}</p>
                <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                  <span>{event.date}</span>
                  <span>•</span>
                  <span>{event.time}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1">
                    <Users className="h-3 w-3 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">{event.attendees} attendees</span>
                  </div>
                  <Badge variant="outline" className={`text-xs ${getSourceBadgeColor(event.source.toLowerCase())}`}>
                    {event.source}
                  </Badge>
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
