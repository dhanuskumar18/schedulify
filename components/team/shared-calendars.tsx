"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Switch } from "@/components/ui/switch"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Calendar, Users, Plus, MoreHorizontal, Settings, Share } from "lucide-react"

const sharedCalendars = [
  {
    id: "1",
    name: "Marketing Team",
    description: "Marketing campaigns and events",
    color: "bg-blue-500",
    members: [
      { name: "Sarah Johnson", avatar: "/sarah-avatar.png" },
      { name: "Mike Chen", avatar: "/mike-avatar.jpg" },
      { name: "Emily Davis", avatar: "/emily-avatar.jpg" },
    ],
    events: 24,
    visibility: "team",
    isVisible: true,
    permissions: "edit",
  },
  {
    id: "2",
    name: "Sales Pipeline",
    description: "Client meetings and demos",
    color: "bg-green-500",
    members: [
      { name: "John Doe", avatar: "/diverse-user-avatars.png" },
      { name: "Alex Rodriguez", avatar: "/alex-avatar.png" },
    ],
    events: 18,
    visibility: "private",
    isVisible: true,
    permissions: "view",
  },
  {
    id: "3",
    name: "Product Development",
    description: "Sprint planning and reviews",
    color: "bg-purple-500",
    members: [
      { name: "Mike Chen", avatar: "/mike-avatar.jpg" },
      { name: "Emily Davis", avatar: "/emily-avatar.jpg" },
      { name: "Alex Rodriguez", avatar: "/alex-avatar.png" },
    ],
    events: 31,
    visibility: "team",
    isVisible: false,
    permissions: "edit",
  },
  {
    id: "4",
    name: "Executive Meetings",
    description: "Leadership and board meetings",
    color: "bg-orange-500",
    members: [{ name: "John Doe", avatar: "/diverse-user-avatars.png" }],
    events: 8,
    visibility: "private",
    isVisible: true,
    permissions: "view",
  },
]

export function SharedCalendars() {
  const [calendars, setCalendars] = useState(sharedCalendars)

  const toggleVisibility = (calendarId: string) => {
    setCalendars((prev) => prev.map((cal) => (cal.id === calendarId ? { ...cal, isVisible: !cal.isVisible } : cal)))
  }

  const getVisibilityBadgeColor = (visibility: string) => {
    switch (visibility) {
      case "public":
        return "bg-green-500/10 text-green-500 border-green-500/20"
      case "team":
        return "bg-blue-500/10 text-blue-500 border-blue-500/20"
      case "private":
        return "bg-gray-500/10 text-gray-500 border-gray-500/20"
      default:
        return "bg-gray-500/10 text-gray-500 border-gray-500/20"
    }
  }

  const getPermissionsBadgeColor = (permissions: string) => {
    switch (permissions) {
      case "edit":
        return "bg-green-500/10 text-green-500 border-green-500/20"
      case "view":
        return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20"
      default:
        return "bg-gray-500/10 text-gray-500 border-gray-500/20"
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Team Calendars</h2>
          <p className="text-muted-foreground">Collaborate on shared schedules and events</p>
        </div>
        <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
          <Plus className="mr-2 h-4 w-4" />
          Create Calendar
        </Button>
      </div>

      <div className="grid gap-6">
        {calendars.map((calendar) => (
          <Card key={calendar.id} className="bg-card border-border">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className={`w-4 h-4 rounded-full ${calendar.color}`} />
                  <div>
                    <CardTitle className="text-card-foreground flex items-center space-x-2">
                      <span>{calendar.name}</span>
                      <Badge variant="outline" className={getVisibilityBadgeColor(calendar.visibility)}>
                        {calendar.visibility}
                      </Badge>
                      <Badge variant="outline" className={getPermissionsBadgeColor(calendar.permissions)}>
                        {calendar.permissions}
                      </Badge>
                    </CardTitle>
                    <p className="text-sm text-muted-foreground mt-1">{calendar.description}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-muted-foreground">Visible</span>
                    <Switch checked={calendar.isVisible} onCheckedChange={() => toggleVisibility(calendar.id)} />
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="bg-popover border-border">
                      <DropdownMenuItem className="text-popover-foreground hover:bg-accent">
                        <Settings className="mr-2 h-4 w-4" />
                        Calendar Settings
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-popover-foreground hover:bg-accent">
                        <Share className="mr-2 h-4 w-4" />
                        Share Calendar
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-popover-foreground hover:bg-accent">
                        <Users className="mr-2 h-4 w-4" />
                        Manage Members
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-red-500 hover:bg-red-500/10">Delete Calendar</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-6">
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm text-card-foreground">{calendar.events} events</span>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm text-card-foreground">{calendar.members.length} members</span>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <div className="flex -space-x-2">
                    {calendar.members.slice(0, 3).map((member, index) => (
                      <Avatar key={index} className="h-8 w-8 border-2 border-background">
                        <AvatarImage src={member.avatar || "/placeholder.svg"} alt={member.name} />
                        <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                          {member.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                    ))}
                    {calendar.members.length > 3 && (
                      <div className="h-8 w-8 rounded-full bg-muted border-2 border-background flex items-center justify-center">
                        <span className="text-xs text-muted-foreground">+{calendar.members.length - 3}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-card-foreground">Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4">
            <Button variant="outline" className="justify-start border-border text-foreground bg-transparent">
              <Plus className="mr-2 h-4 w-4" />
              Create Team Event
            </Button>
            <Button variant="outline" className="justify-start border-border text-foreground bg-transparent">
              <Share className="mr-2 h-4 w-4" />
              Share Calendar Link
            </Button>
            <Button variant="outline" className="justify-start border-border text-foreground bg-transparent">
              <Users className="mr-2 h-4 w-4" />
              Invite Team Members
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
