"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { MoreHorizontal, UserPlus, Crown, Shield, User, Users } from "lucide-react"

const teamMembers = [
  {
    id: "1",
    name: "John Doe",
    email: "john@company.com",
    role: "owner",
    avatar: "/diverse-user-avatars.png",
    status: "active",
    joinedAt: "Jan 2024",
    lastActive: "2 minutes ago",
  },
  {
    id: "2",
    name: "Sarah Johnson",
    email: "sarah@company.com",
    role: "admin",
    avatar: "/sarah-avatar.png",
    status: "active",
    joinedAt: "Feb 2024",
    lastActive: "1 hour ago",
  },
  {
    id: "3",
    name: "Mike Chen",
    email: "mike@company.com",
    role: "member",
    avatar: "/mike-avatar.jpg",
    status: "active",
    joinedAt: "Mar 2024",
    lastActive: "3 hours ago",
  },
  {
    id: "4",
    name: "Emily Davis",
    email: "emily@company.com",
    role: "member",
    avatar: "/emily-avatar.jpg",
    status: "inactive",
    joinedAt: "Apr 2024",
    lastActive: "2 days ago",
  },
  {
    id: "5",
    name: "Alex Rodriguez",
    email: "alex@company.com",
    role: "member",
    avatar: "/alex-avatar.png",
    status: "active",
    joinedAt: "May 2024",
    lastActive: "30 minutes ago",
  },
]

export function TeamMembers() {
  const [members, setMembers] = useState(teamMembers)

  const getRoleIcon = (role: string) => {
    switch (role) {
      case "owner":
        return <Crown className="h-3 w-3 text-yellow-500" />
      case "admin":
        return <Shield className="h-3 w-3 text-blue-500" />
      default:
        return <User className="h-3 w-3 text-gray-500" />
    }
  }

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case "owner":
        return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20"
      case "admin":
        return "bg-blue-500/10 text-blue-500 border-blue-500/20"
      default:
        return "bg-gray-500/10 text-gray-500 border-gray-500/20"
    }
  }

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-500/10 text-green-500 border-green-500/20"
      case "inactive":
        return "bg-gray-500/10 text-gray-500 border-gray-500/20"
      default:
        return "bg-gray-500/10 text-gray-500 border-gray-500/20"
    }
  }

  const handleRemoveMember = (memberId: string) => {
    setMembers((prev) => prev.filter((member) => member.id !== memberId))
  }

  const handleChangeRole = (memberId: string, newRole: string) => {
    setMembers((prev) => prev.map((member) => (member.id === memberId ? { ...member, role: newRole } : member)))
  }

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-card-foreground flex items-center">
            <Users className="mr-2 h-5 w-5" />
            Team Members ({members.length})
          </CardTitle>
          <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground">
            <UserPlus className="mr-2 h-3 w-3" />
            Invite Member
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {members.map((member) => (
            <div key={member.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
              <div className="flex items-center space-x-4">
                <Avatar className="h-10 w-10">
                  <AvatarImage src={member.avatar || "/placeholder.svg"} alt={member.name} />
                  <AvatarFallback className="bg-primary text-primary-foreground">
                    {member.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <p className="text-sm font-medium text-card-foreground">{member.name}</p>
                    <Badge variant="outline" className={getRoleBadgeColor(member.role)}>
                      <span className="flex items-center space-x-1">
                        {getRoleIcon(member.role)}
                        <span className="capitalize">{member.role}</span>
                      </span>
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">{member.email}</p>
                  <div className="flex items-center space-x-4 mt-1">
                    <span className="text-xs text-muted-foreground">Joined {member.joinedAt}</span>
                    <span className="text-xs text-muted-foreground">•</span>
                    <span className="text-xs text-muted-foreground">Active {member.lastActive}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Badge variant="outline" className={getStatusBadgeColor(member.status)}>
                  {member.status}
                </Badge>

                {member.role !== "owner" && (
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="bg-popover border-border">
                      <DropdownMenuItem className="text-popover-foreground hover:bg-accent">
                        View Profile
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() => handleChangeRole(member.id, member.role === "admin" ? "member" : "admin")}
                        className="text-popover-foreground hover:bg-accent"
                      >
                        {member.role === "admin" ? "Make Member" : "Make Admin"}
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-popover-foreground hover:bg-accent">
                        Manage Permissions
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() => handleRemoveMember(member.id)}
                        className="text-red-500 hover:bg-red-500/10"
                      >
                        Remove from Team
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                )}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
