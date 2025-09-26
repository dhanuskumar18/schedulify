"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, Users, Star } from "lucide-react"

interface TeamBookingPageProps {
  teamId: string
}

const teamData = {
  name: "Marketing Team",
  description: "Book a meeting with our marketing experts",
  members: [
    {
      id: "1",
      name: "Sarah Johnson",
      role: "Marketing Director",
      avatar: "/sarah-avatar.png",
      rating: 4.9,
      specialties: ["Strategy", "Campaigns", "Analytics"],
    },
    {
      id: "2",
      name: "Mike Chen",
      role: "Content Manager",
      avatar: "/mike-avatar.jpg",
      rating: 4.8,
      specialties: ["Content", "SEO", "Social Media"],
    },
    {
      id: "3",
      name: "Emily Davis",
      role: "Growth Specialist",
      avatar: "/emily-avatar.jpg",
      rating: 4.9,
      specialties: ["Growth", "Conversion", "A/B Testing"],
    },
  ],
}

const meetingTypes = [
  {
    id: "consultation",
    title: "Marketing Consultation",
    duration: "30 minutes",
    description: "Discuss your marketing goals and get expert advice",
    price: "Free",
    teamMembers: ["Sarah Johnson", "Mike Chen"],
  },
  {
    id: "strategy",
    title: "Strategy Session",
    duration: "60 minutes",
    description: "Deep dive into your marketing strategy and planning",
    price: "$200",
    teamMembers: ["Sarah Johnson"],
  },
  {
    id: "review",
    title: "Campaign Review",
    duration: "45 minutes",
    description: "Review and optimize your current marketing campaigns",
    price: "$150",
    teamMembers: ["Mike Chen", "Emily Davis"],
  },
]

export function TeamBookingPage({ teamId }: TeamBookingPageProps) {
  const [selectedMeeting, setSelectedMeeting] = useState<string>("")
  const [selectedMember, setSelectedMember] = useState<string>("")

  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Team Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="flex -space-x-4">
              {teamData.members.slice(0, 3).map((member, index) => (
                <Avatar key={member.id} className="h-16 w-16 border-4 border-background">
                  <AvatarImage src={member.avatar || "/placeholder.svg"} alt={member.name} />
                  <AvatarFallback className="bg-primary text-primary-foreground">
                    {member.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
              ))}
            </div>
          </div>
          <h1 className="text-4xl font-bold text-foreground mb-4">{teamData.name}</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">{teamData.description}</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Team Members */}
          <div className="lg:col-span-1">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-card-foreground">Meet the Team</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {teamData.members.map((member) => (
                  <div key={member.id} className="flex items-start space-x-3">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={member.avatar || "/placeholder.svg"} alt={member.name} />
                      <AvatarFallback className="bg-primary text-primary-foreground">
                        {member.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <h3 className="font-medium text-card-foreground">{member.name}</h3>
                        <div className="flex items-center space-x-1">
                          <Star className="h-3 w-3 text-yellow-500 fill-current" />
                          <span className="text-xs text-muted-foreground">{member.rating}</span>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{member.role}</p>
                      <div className="flex flex-wrap gap-1">
                        {member.specialties.map((specialty) => (
                          <Badge key={specialty} variant="outline" className="text-xs">
                            {specialty}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Meeting Types */}
          <div className="lg:col-span-2">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-card-foreground">Choose a Meeting Type</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {meetingTypes.map((meeting) => (
                  <div
                    key={meeting.id}
                    className={`p-6 border rounded-lg cursor-pointer transition-colors ${
                      selectedMeeting === meeting.id
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    }`}
                    onClick={() => setSelectedMeeting(meeting.id)}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-lg font-semibold text-card-foreground mb-2">{meeting.title}</h3>
                        <p className="text-muted-foreground mb-3">{meeting.description}</p>
                      </div>
                      <Badge variant="outline" className="ml-4">
                        {meeting.price}
                      </Badge>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                        <div className="flex items-center space-x-1">
                          <Clock className="h-4 w-4" />
                          <span>{meeting.duration}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Users className="h-4 w-4" />
                          <span>{meeting.teamMembers.length} team members</span>
                        </div>
                      </div>

                      <div className="flex -space-x-2">
                        {meeting.teamMembers.map((memberName) => {
                          const member = teamData.members.find((m) => m.name === memberName)
                          return (
                            <Avatar key={memberName} className="h-6 w-6 border-2 border-background">
                              <AvatarImage src={member?.avatar || "/placeholder.svg"} alt={memberName} />
                              <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                                {memberName
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")}
                              </AvatarFallback>
                            </Avatar>
                          )
                        })}
                      </div>
                    </div>

                    {selectedMeeting === meeting.id && (
                      <div className="mt-4 pt-4 border-t border-border">
                        <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                          <Calendar className="mr-2 h-4 w-4" />
                          Select Time & Book
                        </Button>
                      </div>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
