"use client"

import { useState } from "react"
import { Calendar, Clock, Users, Settings, CreditCard, BarChart3, Link, Home, Plug, UserCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: Home, current: true },
  { name: "Calendar", href: "/dashboard/calendar", icon: Calendar, current: false },
  { name: "Bookings", href: "/dashboard/bookings", icon: Clock, current: false },
  { name: "Availability", href: "/dashboard/availability", icon: Users, current: false },
  { name: "Booking Links", href: "/dashboard/links", icon: Link, current: false },
  { name: "Team", href: "/dashboard/team", icon: UserCheck, current: false },
  { name: "Integrations", href: "/dashboard/integrations", icon: Plug, current: false },
  { name: "Analytics", href: "/dashboard/analytics", icon: BarChart3, current: false },
  { name: "Billing", href: "/dashboard/billing", icon: CreditCard, current: false },
  { name: "Settings", href: "/dashboard/settings", icon: Settings, current: false },
]

export function DashboardSidebar() {
  const [currentPath, setCurrentPath] = useState("/dashboard")

  return (
    <div className="fixed inset-y-0 left-0 z-50 w-64 bg-sidebar border-r border-sidebar-border">
      <div className="flex h-16 items-center px-6 border-b border-sidebar-border">
        <div className="flex items-center space-x-2">
          <Calendar className="h-8 w-8 text-sidebar-primary" />
          <span className="text-xl font-bold text-sidebar-foreground">TidyCal</span>
        </div>
      </div>

      <nav className="mt-6 px-3">
        <ul className="space-y-1">
          {navigation.map((item) => (
            <li key={item.name}>
              <Button
                variant="ghost"
                className={cn(
                  "w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                  item.href === currentPath &&
                    "bg-sidebar-primary text-sidebar-primary-foreground hover:bg-sidebar-primary/90",
                )}
                onClick={() => setCurrentPath(item.href)}
              >
                <item.icon className="mr-3 h-4 w-4" />
                {item.name}
              </Button>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}
