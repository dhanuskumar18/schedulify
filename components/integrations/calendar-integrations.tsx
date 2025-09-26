"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Calendar, CheckCircle, AlertCircle, ExternalLink, Send as Sync, Settings } from "lucide-react"

const integrations = [
  {
    id: "google",
    name: "Google Calendar",
    description: "Sync with your Google Calendar to check availability and create events automatically.",
    icon: "🗓️",
    connected: true,
    lastSync: "2 minutes ago",
    calendars: [
      { id: "primary", name: "Primary", enabled: true, color: "bg-blue-500" },
      { id: "work", name: "Work", enabled: true, color: "bg-green-500" },
      { id: "personal", name: "Personal", enabled: false, color: "bg-purple-500" },
    ],
  },
  {
    id: "outlook",
    name: "Microsoft Outlook",
    description: "Connect your Outlook calendar for seamless scheduling across platforms.",
    icon: "📅",
    connected: false,
    lastSync: null,
    calendars: [],
  },
  {
    id: "apple",
    name: "Apple Calendar",
    description: "Sync with iCloud Calendar to manage your Apple device schedules.",
    icon: "🍎",
    connected: false,
    lastSync: null,
    calendars: [],
  },
]

export function CalendarIntegrations() {
  const [connectedIntegrations, setConnectedIntegrations] = useState(
    integrations.reduce((acc, integration) => ({ ...acc, [integration.id]: integration.connected }), {}),
  )

  const handleConnect = (integrationId: string) => {
    // Simulate OAuth flow
    setConnectedIntegrations((prev) => ({ ...prev, [integrationId]: true }))
  }

  const handleDisconnect = (integrationId: string) => {
    setConnectedIntegrations((prev) => ({ ...prev, [integrationId]: false }))
  }

  const handleSync = (integrationId: string) => {
    // Simulate sync
    console.log(`Syncing ${integrationId}...`)
  }

  return (
    <div className="space-y-6">
      <Alert className="border-blue-500/20 bg-blue-500/5">
        <AlertCircle className="h-4 w-4 text-blue-500" />
        <AlertDescription className="text-foreground">
          Calendar integrations help prevent double bookings by checking your existing events before confirming new
          meetings.
        </AlertDescription>
      </Alert>

      <div className="grid gap-6">
        {integrations.map((integration) => {
          const isConnected = connectedIntegrations[integration.id]
          return (
            <Card key={integration.id} className="bg-card border-border">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="text-2xl">{integration.icon}</div>
                    <div>
                      <CardTitle className="text-card-foreground flex items-center space-x-2">
                        <span>{integration.name}</span>
                        {isConnected && <CheckCircle className="h-4 w-4 text-green-500" />}
                      </CardTitle>
                      <p className="text-sm text-muted-foreground mt-1">{integration.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {isConnected ? (
                      <Badge variant="outline" className="bg-green-500/10 text-green-500 border-green-500/20">
                        Connected
                      </Badge>
                    ) : (
                      <Badge variant="outline" className="bg-gray-500/10 text-gray-500 border-gray-500/20">
                        Not Connected
                      </Badge>
                    )}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {isConnected ? (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Last sync: {integration.lastSync}</span>
                      <div className="flex items-center space-x-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleSync(integration.id)}
                          className="border-border text-foreground"
                        >
                          <Sync className="mr-2 h-3 w-3" />
                          Sync Now
                        </Button>
                        <Button variant="outline" size="sm" className="border-border text-foreground bg-transparent">
                          <Settings className="mr-2 h-3 w-3" />
                          Settings
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDisconnect(integration.id)}
                          className="border-red-500/20 text-red-500 hover:bg-red-500/10"
                        >
                          Disconnect
                        </Button>
                      </div>
                    </div>

                    {integration.calendars.length > 0 && (
                      <div>
                        <h4 className="text-sm font-medium text-card-foreground mb-3">Connected Calendars</h4>
                        <div className="space-y-2">
                          {integration.calendars.map((calendar) => (
                            <div
                              key={calendar.id}
                              className="flex items-center justify-between p-3 border border-border rounded-lg"
                            >
                              <div className="flex items-center space-x-3">
                                <div className={`w-3 h-3 rounded-full ${calendar.color}`} />
                                <span className="text-sm text-card-foreground">{calendar.name}</span>
                              </div>
                              <Switch defaultChecked={calendar.enabled} />
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground">
                      Connect your {integration.name} to sync events and check availability.
                    </p>
                    <Button
                      onClick={() => handleConnect(integration.id)}
                      className="bg-primary hover:bg-primary/90 text-primary-foreground"
                    >
                      <ExternalLink className="mr-2 h-4 w-4" />
                      Connect
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          )
        })}
      </div>

      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-card-foreground flex items-center">
            <Calendar className="mr-2 h-5 w-5" />
            Sync Settings
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-card-foreground">Auto-sync calendars</p>
              <p className="text-xs text-muted-foreground">Automatically sync your calendars every 15 minutes</p>
            </div>
            <Switch defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-card-foreground">Create events automatically</p>
              <p className="text-xs text-muted-foreground">Add confirmed bookings to your connected calendars</p>
            </div>
            <Switch defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-card-foreground">Check for conflicts</p>
              <p className="text-xs text-muted-foreground">Prevent double bookings by checking existing events</p>
            </div>
            <Switch defaultChecked />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
