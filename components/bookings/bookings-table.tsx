"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { MoreHorizontal, Calendar, Clock, Video, Phone } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

const bookings = [
  {
    id: "1",
    client: "Sarah Johnson",
    email: "sarah@example.com",
    meeting: "30min Strategy Call",
    date: "Dec 27, 2024",
    time: "2:00 PM - 2:30 PM",
    status: "confirmed",
    type: "video",
    avatar: "/sarah-avatar.png",
  },
  {
    id: "2",
    client: "Mike Chen",
    email: "mike@example.com",
    meeting: "Product Demo",
    date: "Dec 28, 2024",
    time: "10:00 AM - 11:00 AM",
    status: "pending",
    type: "video",
    avatar: "/mike-avatar.jpg",
  },
  {
    id: "3",
    client: "Emily Davis",
    email: "emily@example.com",
    meeting: "Consultation",
    date: "Dec 28, 2024",
    time: "3:00 PM - 4:00 PM",
    status: "confirmed",
    type: "phone",
    avatar: "/emily-avatar.jpg",
  },
  {
    id: "4",
    client: "Alex Rodriguez",
    email: "alex@example.com",
    meeting: "Follow-up Meeting",
    date: "Dec 29, 2024",
    time: "11:00 AM - 12:00 PM",
    status: "confirmed",
    type: "video",
    avatar: "/alex-avatar.png",
  },
  {
    id: "5",
    client: "Lisa Wang",
    email: "lisa@example.com",
    meeting: "Initial Consultation",
    date: "Dec 30, 2024",
    time: "1:00 PM - 1:30 PM",
    status: "cancelled",
    type: "video",
    avatar: "/placeholder.svg",
  },
]

export function BookingsTable() {
  const [selectedBookings, setSelectedBookings] = useState<string[]>([])

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-green-500/10 text-green-500 border-green-500/20"
      case "pending":
        return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20"
      case "cancelled":
        return "bg-red-500/10 text-red-500 border-red-500/20"
      default:
        return "bg-gray-500/10 text-gray-500 border-gray-500/20"
    }
  }

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-card-foreground">Recent Bookings</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow className="border-border">
              <TableHead className="text-muted-foreground">Client</TableHead>
              <TableHead className="text-muted-foreground">Meeting</TableHead>
              <TableHead className="text-muted-foreground">Date & Time</TableHead>
              <TableHead className="text-muted-foreground">Type</TableHead>
              <TableHead className="text-muted-foreground">Status</TableHead>
              <TableHead className="text-muted-foreground w-12"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {bookings.map((booking) => (
              <TableRow key={booking.id} className="border-border">
                <TableCell>
                  <div className="flex items-center space-x-3">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={booking.avatar || "/placeholder.svg"} alt={booking.client} />
                      <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                        {booking.client
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-medium text-card-foreground">{booking.client}</p>
                      <p className="text-xs text-muted-foreground">{booking.email}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <p className="text-sm text-card-foreground">{booking.meeting}</p>
                </TableCell>
                <TableCell>
                  <div className="flex items-center space-x-2 text-sm text-card-foreground">
                    <Calendar className="h-3 w-3 text-muted-foreground" />
                    <span>{booking.date}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-xs text-muted-foreground mt-1">
                    <Clock className="h-3 w-3" />
                    <span>{booking.time}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center space-x-1">
                    {booking.type === "video" ? (
                      <Video className="h-4 w-4 text-blue-500" />
                    ) : (
                      <Phone className="h-4 w-4 text-green-500" />
                    )}
                    <span className="text-sm text-card-foreground capitalize">{booking.type}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className={getStatusColor(booking.status)}>
                    {booking.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="bg-popover border-border">
                      <DropdownMenuItem className="text-popover-foreground hover:bg-accent">
                        View Details
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-popover-foreground hover:bg-accent">
                        Reschedule
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-popover-foreground hover:bg-accent">Cancel</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
