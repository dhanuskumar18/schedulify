"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Clock, Calendar, Globe } from "lucide-react"

const daysOfWeek = [
  { id: "monday", label: "Monday", enabled: true },
  { id: "tuesday", label: "Tuesday", enabled: true },
  { id: "wednesday", label: "Wednesday", enabled: true },
  { id: "thursday", label: "Thursday", enabled: true },
  { id: "friday", label: "Friday", enabled: true },
  { id: "saturday", label: "Saturday", enabled: false },
  { id: "sunday", label: "Sunday", enabled: false },
]

export function AvailabilitySettings() {
  const [workingDays, setWorkingDays] = useState(daysOfWeek)
  const [timezone, setTimezone] = useState("America/New_York")

  const toggleDay = (dayId: string) => {
    setWorkingDays((prev) => prev.map((day) => (day.id === dayId ? { ...day, enabled: !day.enabled } : day)))
  }

  return (
    <div className="space-y-6">
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-card-foreground flex items-center">
            <Globe className="mr-2 h-5 w-5" />
            Timezone
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <Label htmlFor="timezone" className="text-card-foreground">
                Your Timezone
              </Label>
              <Select value={timezone} onValueChange={setTimezone}>
                <SelectTrigger className="bg-input border-border text-foreground">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-popover border-border">
                  <SelectItem value="America/New_York">Eastern Time (ET)</SelectItem>
                  <SelectItem value="America/Chicago">Central Time (CT)</SelectItem>
                  <SelectItem value="America/Denver">Mountain Time (MT)</SelectItem>
                  <SelectItem value="America/Los_Angeles">Pacific Time (PT)</SelectItem>
                  <SelectItem value="Europe/London">London (GMT)</SelectItem>
                  <SelectItem value="Europe/Paris">Paris (CET)</SelectItem>
                  <SelectItem value="Asia/Tokyo">Tokyo (JST)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-card-foreground flex items-center">
            <Calendar className="mr-2 h-5 w-5" />
            Working Days
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {workingDays.map((day) => (
              <div key={day.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                <div className="flex items-center space-x-3">
                  <Switch checked={day.enabled} onCheckedChange={() => toggleDay(day.id)} />
                  <Label className="text-card-foreground font-medium">{day.label}</Label>
                </div>
                {day.enabled && (
                  <div className="flex items-center space-x-2">
                    <Input type="time" defaultValue="09:00" className="w-24 bg-input border-border text-foreground" />
                    <span className="text-muted-foreground">to</span>
                    <Input type="time" defaultValue="17:00" className="w-24 bg-input border-border text-foreground" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-card-foreground flex items-center">
            <Clock className="mr-2 h-5 w-5" />
            Meeting Preferences
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="buffer-before" className="text-card-foreground">
                  Buffer Before
                </Label>
                <Select defaultValue="15">
                  <SelectTrigger className="bg-input border-border text-foreground">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-popover border-border">
                    <SelectItem value="0">No buffer</SelectItem>
                    <SelectItem value="5">5 minutes</SelectItem>
                    <SelectItem value="10">10 minutes</SelectItem>
                    <SelectItem value="15">15 minutes</SelectItem>
                    <SelectItem value="30">30 minutes</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="buffer-after" className="text-card-foreground">
                  Buffer After
                </Label>
                <Select defaultValue="15">
                  <SelectTrigger className="bg-input border-border text-foreground">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-popover border-border">
                    <SelectItem value="0">No buffer</SelectItem>
                    <SelectItem value="5">5 minutes</SelectItem>
                    <SelectItem value="10">10 minutes</SelectItem>
                    <SelectItem value="15">15 minutes</SelectItem>
                    <SelectItem value="30">30 minutes</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label htmlFor="advance-notice" className="text-card-foreground">
                Minimum Advance Notice
              </Label>
              <Select defaultValue="60">
                <SelectTrigger className="bg-input border-border text-foreground">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-popover border-border">
                  <SelectItem value="15">15 minutes</SelectItem>
                  <SelectItem value="30">30 minutes</SelectItem>
                  <SelectItem value="60">1 hour</SelectItem>
                  <SelectItem value="120">2 hours</SelectItem>
                  <SelectItem value="1440">1 day</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="max-advance" className="text-card-foreground">
                Maximum Advance Notice
              </Label>
              <Select defaultValue="43200">
                <SelectTrigger className="bg-input border-border text-foreground">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-popover border-border">
                  <SelectItem value="10080">1 week</SelectItem>
                  <SelectItem value="20160">2 weeks</SelectItem>
                  <SelectItem value="43200">1 month</SelectItem>
                  <SelectItem value="129600">3 months</SelectItem>
                  <SelectItem value="262800">6 months</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">Save Changes</Button>
      </div>
    </div>
  )
}
