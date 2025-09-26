"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Mail, Send, X, RefreshCw } from "lucide-react"

const pendingInvitations = [
  {
    id: "1",
    email: "jane@company.com",
    role: "member",
    sentAt: "2 days ago",
    status: "pending",
  },
  {
    id: "2",
    email: "bob@company.com",
    role: "admin",
    sentAt: "1 week ago",
    status: "pending",
  },
  {
    id: "3",
    email: "lisa@company.com",
    role: "member",
    sentAt: "3 days ago",
    status: "expired",
  },
]

export function TeamInvitations() {
  const [invitations, setInvitations] = useState(pendingInvitations)
  const [newInvite, setNewInvite] = useState({ email: "", role: "member" })
  const [isLoading, setIsLoading] = useState(false)

  const handleSendInvite = async () => {
    if (!newInvite.email) return

    setIsLoading(true)
    // Simulate API call
    setTimeout(() => {
      const invitation = {
        id: Date.now().toString(),
        email: newInvite.email,
        role: newInvite.role,
        sentAt: "Just now",
        status: "pending" as const,
      }
      setInvitations((prev) => [invitation, ...prev])
      setNewInvite({ email: "", role: "member" })
      setIsLoading(false)
    }, 1000)
  }

  const handleResendInvite = (inviteId: string) => {
    setInvitations((prev) =>
      prev.map((invite) => (invite.id === inviteId ? { ...invite, sentAt: "Just now", status: "pending" } : invite)),
    )
  }

  const handleCancelInvite = (inviteId: string) => {
    setInvitations((prev) => prev.filter((invite) => invite.id !== inviteId))
  }

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20"
      case "expired":
        return "bg-red-500/10 text-red-500 border-red-500/20"
      default:
        return "bg-gray-500/10 text-gray-500 border-gray-500/20"
    }
  }

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case "admin":
        return "bg-blue-500/10 text-blue-500 border-blue-500/20"
      default:
        return "bg-gray-500/10 text-gray-500 border-gray-500/20"
    }
  }

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-card-foreground flex items-center">
          <Mail className="mr-2 h-5 w-5" />
          Team Invitations
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Send New Invitation */}
        <div className="space-y-4 p-4 border border-border rounded-lg">
          <h4 className="text-sm font-medium text-card-foreground">Invite New Member</h4>
          <div className="space-y-3">
            <div>
              <Label htmlFor="invite-email" className="text-card-foreground">
                Email Address
              </Label>
              <Input
                id="invite-email"
                type="email"
                placeholder="colleague@company.com"
                value={newInvite.email}
                onChange={(e) => setNewInvite((prev) => ({ ...prev, email: e.target.value }))}
                className="bg-input border-border text-foreground"
              />
            </div>
            <div>
              <Label htmlFor="invite-role" className="text-card-foreground">
                Role
              </Label>
              <Select
                value={newInvite.role}
                onValueChange={(value) => setNewInvite((prev) => ({ ...prev, role: value }))}
              >
                <SelectTrigger className="bg-input border-border text-foreground">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-popover border-border">
                  <SelectItem value="member">Member</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button
              onClick={handleSendInvite}
              disabled={!newInvite.email || isLoading}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              {isLoading ? "Sending..." : "Send Invitation"}
              <Send className="ml-2 h-3 w-3" />
            </Button>
          </div>
        </div>

        {/* Pending Invitations */}
        <div className="space-y-4">
          <h4 className="text-sm font-medium text-card-foreground">Pending Invitations ({invitations.length})</h4>
          {invitations.length === 0 ? (
            <div className="text-center py-8">
              <Mail className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No pending invitations</p>
            </div>
          ) : (
            <div className="space-y-3">
              {invitations.map((invitation) => (
                <div
                  key={invitation.id}
                  className="flex items-center justify-between p-3 border border-border rounded-lg"
                >
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <p className="text-sm font-medium text-card-foreground">{invitation.email}</p>
                      <Badge variant="outline" className={getRoleBadgeColor(invitation.role)}>
                        {invitation.role}
                      </Badge>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-xs text-muted-foreground">Sent {invitation.sentAt}</span>
                      <Badge variant="outline" className={getStatusBadgeColor(invitation.status)}>
                        {invitation.status}
                      </Badge>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    {invitation.status === "expired" && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleResendInvite(invitation.id)}
                        className="text-muted-foreground hover:text-foreground"
                      >
                        <RefreshCw className="h-3 w-3" />
                      </Button>
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleCancelInvite(invitation.id)}
                      className="text-muted-foreground hover:text-red-500"
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
