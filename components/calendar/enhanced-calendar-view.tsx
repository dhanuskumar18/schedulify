"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ChevronLeft, ChevronRight, Plus, Filter, Download } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
]

// Enhanced events with calendar source
const events = [
  {
    id: 1,
    title: "Strategy Call",
    time: "2:00 PM",
    date: "2024-12-27",
    color: "bg-blue-500",
    source: "TidyCal",
    type: "meeting",
  },
  {
    id: 2,
    title: "Product Demo",
    time: "10:00 AM",
    date: "2024-12-28",
    color: "bg-green-500",
    source: "TidyCal",
    type: "meeting",
  },
  {
    id: 3,
    title: "Team Standup",
    time: "9:00 AM",
    date: "2024-12-28",
    color: "bg-purple-500",
    source: "Google Calendar",
    type: "meeting",
  },
  {
    id: 4,
    title: "Lunch Break",
    time: "12:00 PM",
    date: "2024-12-28",
    color: "bg-gray-500",
    source: "Google Calendar",
    type: "personal",
  },
  {
    id: 5,
    title: "Client Call",
    time: "11:00 AM",
    date: "2024-12-29",
    color: "bg-orange-500",
    source: "TidyCal",
    type: "meeting",
  },
  {
    id: 6,
    title: "Doctor Appointment",
    time: "3:00 PM",
    date: "2024-12-29",
    color: "bg-red-500",
    source: "Outlook",
    type: "personal",
  },
]

export function EnhancedCalendarView() {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [view, setView] = useState<"month" | "week" | "day">("month")
  const [filter, setFilter] = useState<"all" | "tidycal" | "google" | "outlook">("all")

  const today = new Date()
  const currentMonth = currentDate.getMonth()
  const currentYear = currentDate.getFullYear()

  const firstDayOfMonth = new Date(currentYear, currentMonth, 1)
  const lastDayOfMonth = new Date(currentYear, currentMonth + 1, 0)
  const firstDayOfWeek = firstDayOfMonth.getDay()
  const daysInMonth = lastDayOfMonth.getDate()

  const calendarDays = []

  // Add empty cells for days before the first day of the month
  for (let i = 0; i < firstDayOfWeek; i++) {
    calendarDays.push(null)
  }

  // Add days of the month
  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push(day)
  }

  const navigateMonth = (direction: "prev" | "next") => {
    setCurrentDate((prev) => {
      const newDate = new Date(prev)
      if (direction === "prev") {
        newDate.setMonth(prev.getMonth() - 1)
      } else {
        newDate.setMonth(prev.getMonth() + 1)
      }
      return newDate
    })
  }

  const getEventsForDate = (day: number) => {
    const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`
    let filteredEvents = events.filter((event) => event.date === dateStr)

    if (filter !== "all") {
      const sourceMap = {
        tidycal: "TidyCal",
        google: "Google Calendar",
        outlook: "Outlook",
      }
      filteredEvents = filteredEvents.filter((event) => event.source === sourceMap[filter])
    }

    return filteredEvents
  }

  const isToday = (day: number) => {
    return today.getDate() === day && today.getMonth() === currentMonth && today.getFullYear() === currentYear
  }

  const getSourceBadgeColor = (source: string) => {
    switch (source) {
      case "TidyCal":
        return "bg-blue-500/10 text-blue-500 border-blue-500/20"
      case "Google Calendar":
        return "bg-green-500/10 text-green-500 border-green-500/20"
      case "Outlook":
        return "bg-orange-500/10 text-orange-500 border-orange-500/20"
      default:
        return "bg-gray-500/10 text-gray-500 border-gray-500/20"
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Calendar</h1>
          <p className="text-muted-foreground">Unified view of all your calendars and appointments.</p>
        </div>
        <div className="flex items-center space-x-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="border-border text-foreground bg-transparent">
                <Filter className="mr-2 h-4 w-4" />
                {filter === "all"
                  ? "All Calendars"
                  : filter === "tidycal"
                    ? "TidyCal"
                    : filter === "google"
                      ? "Google"
                      : "Outlook"}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="bg-popover border-border">
              <DropdownMenuItem onClick={() => setFilter("all")} className="text-popover-foreground hover:bg-accent">
                All Calendars
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => setFilter("tidycal")}
                className="text-popover-foreground hover:bg-accent"
              >
                TidyCal Only
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setFilter("google")} className="text-popover-foreground hover:bg-accent">
                Google Calendar
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => setFilter("outlook")}
                className="text-popover-foreground hover:bg-accent"
              >
                Outlook
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Button variant="outline" className="border-border text-foreground bg-transparent">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
            <Plus className="mr-2 h-4 w-4" />
            New Event
          </Button>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigateMonth("prev")}
            className="border-border text-foreground"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <h2 className="text-xl font-semibold text-foreground">
            {months[currentMonth]} {currentYear}
          </h2>
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigateMonth("next")}
            className="border-border text-foreground"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>

        <div className="flex items-center space-x-2">
          {(["month", "week", "day"] as const).map((viewType) => (
            <Button
              key={viewType}
              variant={view === viewType ? "default" : "outline"}
              size="sm"
              onClick={() => setView(viewType)}
              className={view === viewType ? "bg-primary text-primary-foreground" : "border-border text-foreground"}
            >
              {viewType.charAt(0).toUpperCase() + viewType.slice(1)}
            </Button>
          ))}
        </div>
      </div>

      <Card className="bg-card border-border">
        <CardContent className="p-0">
          <div className="grid grid-cols-7 border-b border-border">
            {daysOfWeek.map((day) => (
              <div
                key={day}
                className="p-4 text-center font-medium text-muted-foreground border-r border-border last:border-r-0"
              >
                {day}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7">
            {calendarDays.map((day, index) => (
              <div
                key={index}
                className="min-h-[140px] p-2 border-r border-b border-border last:border-r-0 hover:bg-accent/50 transition-colors"
              >
                {day && (
                  <>
                    <div
                      className={`text-sm font-medium mb-2 ${
                        isToday(day)
                          ? "bg-primary text-primary-foreground w-6 h-6 rounded-full flex items-center justify-center"
                          : "text-card-foreground"
                      }`}
                    >
                      {day}
                    </div>
                    <div className="space-y-1">
                      {getEventsForDate(day).map((event) => (
                        <div key={event.id} className="space-y-1">
                          <div className={`text-xs p-1 rounded text-white ${event.color} truncate`}>
                            <div className="font-medium">{event.time}</div>
                            <div>{event.title}</div>
                          </div>
                          <Badge variant="outline" className={`text-xs ${getSourceBadgeColor(event.source)}`}>
                            {event.source}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Calendar Legend */}
      <Card className="bg-card border-border">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-card-foreground">Calendar Sources</h3>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded bg-blue-500" />
                <span className="text-xs text-muted-foreground">TidyCal</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded bg-green-500" />
                <span className="text-xs text-muted-foreground">Google Calendar</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded bg-orange-500" />
                <span className="text-xs text-muted-foreground">Outlook</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded bg-gray-500" />
                <span className="text-xs text-muted-foreground">Personal</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
