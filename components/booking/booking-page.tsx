"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Calendar, Clock, Video, User, Mail, MessageSquare } from "lucide-react"
import { Badge } from "@/components/ui/badge"

interface BookingPageProps {
  username: string
}

const timeSlots = [
  "9:00 AM",
  "9:30 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "1:00 PM",
  "1:30 PM",
  "2:00 PM",
  "2:30 PM",
  "3:00 PM",
  "3:30 PM",
  "4:00 PM",
]

const meetingTypes = [
  {
    id: "strategy",
    title: "30min Strategy Call",
    duration: "30 minutes",
    description: "Perfect for discussing your goals and planning next steps.",
    price: "$150",
  },
  {
    id: "consultation",
    title: "60min Consultation",
    duration: "60 minutes",
    description: "In-depth consultation to dive deep into your challenges.",
    price: "$250",
  },
  {
    id: "demo",
    title: "Product Demo",
    duration: "45 minutes",
    description: "See our product in action with a personalized demo.",
    price: "Free",
  },
]

export function BookingPage({ username }: BookingPageProps) {
  const [step, setStep] = useState<"select" | "time" | "details" | "confirm">("select")
  const [selectedMeeting, setSelectedMeeting] = useState<string>("")
  const [selectedDate, setSelectedDate] = useState<string>("")
  const [selectedTime, setSelectedTime] = useState<string>("")

  const handleMeetingSelect = (meetingId: string) => {
    setSelectedMeeting(meetingId)
    setStep("time")
  }

  const handleTimeSelect = (date: string, time: string) => {
    setSelectedDate(date)
    setSelectedTime(time)
    setStep("details")
  }

  const selectedMeetingData = meetingTypes.find((m) => m.id === selectedMeeting)

  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <Avatar className="h-20 w-20 mx-auto mb-4">
            <AvatarImage src="/diverse-user-avatars.png" alt={username} />
            <AvatarFallback className="bg-primary text-primary-foreground text-lg">
              {username.charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <h1 className="text-3xl font-bold text-foreground mb-2">Book a meeting with {username}</h1>
          <p className="text-muted-foreground">Choose a meeting type and time that works for you.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Meeting Selection */}
          <div className="lg:col-span-1">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-card-foreground">Meeting Types</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {meetingTypes.map((meeting) => (
                  <div
                    key={meeting.id}
                    className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                      selectedMeeting === meeting.id
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    }`}
                    onClick={() => handleMeetingSelect(meeting.id)}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-medium text-card-foreground">{meeting.title}</h3>
                      <Badge variant="outline" className="text-xs">
                        {meeting.price}
                      </Badge>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground mb-2">
                      <Clock className="h-4 w-4" />
                      <span>{meeting.duration}</span>
                      <Video className="h-4 w-4" />
                      <span>Video call</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{meeting.description}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Time Selection & Details */}
          <div className="lg:col-span-2">
            {step === "time" && (
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-card-foreground">Select Date & Time</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    {selectedMeetingData?.title} • {selectedMeetingData?.duration}
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    {/* Calendar */}
                    <div>
                      <Label className="text-card-foreground mb-3 block">Choose Date</Label>
                      <div className="grid grid-cols-7 gap-1 mb-4">
                        {["S", "M", "T", "W", "T", "F", "S"].map((day) => (
                          <div key={day} className="text-center text-xs font-medium text-muted-foreground p-2">
                            {day}
                          </div>
                        ))}
                        {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => (
                          <button
                            key={day}
                            className={`p-2 text-sm rounded hover:bg-accent transition-colors ${
                              selectedDate === `2024-12-${day.toString().padStart(2, "0")}`
                                ? "bg-primary text-primary-foreground"
                                : "text-card-foreground hover:bg-accent"
                            }`}
                            onClick={() => setSelectedDate(`2024-12-${day.toString().padStart(2, "0")}`)}
                          >
                            {day}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Time Slots */}
                    <div>
                      <Label className="text-card-foreground mb-3 block">Available Times</Label>
                      <div className="grid grid-cols-2 gap-2 max-h-80 overflow-y-auto">
                        {timeSlots.map((time) => (
                          <button
                            key={time}
                            className={`p-3 text-sm border rounded-lg transition-colors ${
                              selectedTime === time
                                ? "border-primary bg-primary text-primary-foreground"
                                : "border-border text-card-foreground hover:border-primary/50"
                            }`}
                            onClick={() => handleTimeSelect(selectedDate, time)}
                          >
                            {time}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {step === "details" && (
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-card-foreground">Your Details</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    {selectedMeetingData?.title} on {selectedDate} at {selectedTime}
                  </p>
                </CardHeader>
                <CardContent>
                  <form className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="firstName" className="text-card-foreground">
                          First Name
                        </Label>
                        <div className="relative">
                          <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                          <Input
                            id="firstName"
                            placeholder="Enter your first name"
                            className="pl-10 bg-input border-border text-foreground"
                          />
                        </div>
                      </div>
                      <div>
                        <Label htmlFor="lastName" className="text-card-foreground">
                          Last Name
                        </Label>
                        <div className="relative">
                          <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                          <Input
                            id="lastName"
                            placeholder="Enter your last name"
                            className="pl-10 bg-input border-border text-foreground"
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="email" className="text-card-foreground">
                        Email Address
                      </Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="email"
                          type="email"
                          placeholder="Enter your email"
                          className="pl-10 bg-input border-border text-foreground"
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="message" className="text-card-foreground">
                        Additional Notes (Optional)
                      </Label>
                      <div className="relative">
                        <MessageSquare className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Textarea
                          id="message"
                          placeholder="Tell us what you'd like to discuss..."
                          className="pl-10 bg-input border-border text-foreground min-h-[100px]"
                        />
                      </div>
                    </div>

                    <div className="flex space-x-4 pt-4">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => setStep("time")}
                        className="border-border text-foreground"
                      >
                        Back
                      </Button>
                      <Button
                        type="submit"
                        className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
                        onClick={() => setStep("confirm")}
                      >
                        Confirm Booking
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            )}

            {step === "confirm" && (
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-card-foreground text-center">Booking Confirmed! 🎉</CardTitle>
                </CardHeader>
                <CardContent className="text-center space-y-4">
                  <div className="p-6 bg-accent/50 rounded-lg">
                    <h3 className="font-semibold text-card-foreground mb-2">{selectedMeetingData?.title}</h3>
                    <div className="flex items-center justify-center space-x-4 text-sm text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-4 w-4" />
                        <span>{selectedDate}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="h-4 w-4" />
                        <span>{selectedTime}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Video className="h-4 w-4" />
                        <span>Video Call</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-muted-foreground">
                    A calendar invitation has been sent to your email with the meeting details and video call link.
                  </p>
                  <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">Add to Calendar</Button>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
