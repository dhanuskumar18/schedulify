"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CreditCard, Plus, MoreHorizontal } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

const paymentMethods = [
  {
    id: "1",
    type: "visa",
    last4: "4242",
    expiryMonth: "12",
    expiryYear: "2027",
    isDefault: true,
  },
  {
    id: "2",
    type: "mastercard",
    last4: "5555",
    expiryMonth: "08",
    expiryYear: "2026",
    isDefault: false,
  },
]

export function PaymentMethods() {
  const [methods, setMethods] = useState(paymentMethods)

  const handleAddPaymentMethod = () => {
    // Integrate with Stripe Elements
    console.log("Opening payment method form...")
  }

  const handleSetDefault = (id: string) => {
    setMethods((prev) =>
      prev.map((method) => ({
        ...method,
        isDefault: method.id === id,
      })),
    )
  }

  const handleRemove = (id: string) => {
    setMethods((prev) => prev.filter((method) => method.id !== id))
  }

  const getCardIcon = (type: string) => {
    switch (type) {
      case "visa":
        return "💳"
      case "mastercard":
        return "💳"
      case "amex":
        return "💳"
      default:
        return "💳"
    }
  }

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-card-foreground flex items-center">
            <CreditCard className="mr-2 h-5 w-5" />
            Payment Methods
          </CardTitle>
          <Button
            variant="outline"
            size="sm"
            onClick={handleAddPaymentMethod}
            className="border-border text-foreground bg-transparent"
          >
            <Plus className="mr-2 h-3 w-3" />
            Add Card
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {methods.map((method) => (
          <div key={method.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
            <div className="flex items-center space-x-3">
              <div className="text-2xl">{getCardIcon(method.type)}</div>
              <div>
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-medium text-card-foreground">•••• •••• •••• {method.last4}</span>
                  {method.isDefault && (
                    <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                      Default
                    </Badge>
                  )}
                </div>
                <p className="text-xs text-muted-foreground">
                  Expires {method.expiryMonth}/{method.expiryYear}
                </p>
              </div>
            </div>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="bg-popover border-border">
                {!method.isDefault && (
                  <DropdownMenuItem
                    onClick={() => handleSetDefault(method.id)}
                    className="text-popover-foreground hover:bg-accent"
                  >
                    Set as Default
                  </DropdownMenuItem>
                )}
                <DropdownMenuItem className="text-popover-foreground hover:bg-accent">Edit</DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleRemove(method.id)} className="text-red-500 hover:bg-red-500/10">
                  Remove
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        ))}

        {methods.length === 0 && (
          <div className="text-center py-8">
            <CreditCard className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground mb-4">No payment methods added yet.</p>
            <Button onClick={handleAddPaymentMethod} className="bg-primary hover:bg-primary/90 text-primary-foreground">
              <Plus className="mr-2 h-4 w-4" />
              Add Your First Card
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
