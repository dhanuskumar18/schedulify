import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Download, Receipt } from "lucide-react"

const invoices = [
  {
    id: "inv_001",
    date: "Dec 15, 2024",
    amount: "$49.00",
    status: "paid",
    description: "Pro Plan - Monthly",
    downloadUrl: "#",
  },
  {
    id: "inv_002",
    date: "Nov 15, 2024",
    amount: "$49.00",
    status: "paid",
    description: "Pro Plan - Monthly",
    downloadUrl: "#",
  },
  {
    id: "inv_003",
    date: "Oct 15, 2024",
    amount: "$49.00",
    status: "paid",
    description: "Pro Plan - Monthly",
    downloadUrl: "#",
  },
  {
    id: "inv_004",
    date: "Sep 15, 2024",
    amount: "$29.00",
    status: "paid",
    description: "Starter Plan - Monthly",
    downloadUrl: "#",
  },
  {
    id: "inv_005",
    date: "Aug 15, 2024",
    amount: "$29.00",
    status: "failed",
    description: "Starter Plan - Monthly",
    downloadUrl: "#",
  },
]

export function BillingHistory() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "paid":
        return "bg-green-500/10 text-green-500 border-green-500/20"
      case "pending":
        return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20"
      case "failed":
        return "bg-red-500/10 text-red-500 border-red-500/20"
      default:
        return "bg-gray-500/10 text-gray-500 border-gray-500/20"
    }
  }

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-card-foreground flex items-center">
            <Receipt className="mr-2 h-5 w-5" />
            Billing History
          </CardTitle>
          <Button variant="outline" size="sm" className="border-border text-foreground bg-transparent">
            <Download className="mr-2 h-3 w-3" />
            Export All
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow className="border-border">
              <TableHead className="text-muted-foreground">Invoice</TableHead>
              <TableHead className="text-muted-foreground">Date</TableHead>
              <TableHead className="text-muted-foreground">Description</TableHead>
              <TableHead className="text-muted-foreground">Amount</TableHead>
              <TableHead className="text-muted-foreground">Status</TableHead>
              <TableHead className="text-muted-foreground w-12"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {invoices.map((invoice) => (
              <TableRow key={invoice.id} className="border-border">
                <TableCell>
                  <span className="text-sm font-medium text-card-foreground">{invoice.id}</span>
                </TableCell>
                <TableCell>
                  <span className="text-sm text-card-foreground">{invoice.date}</span>
                </TableCell>
                <TableCell>
                  <span className="text-sm text-card-foreground">{invoice.description}</span>
                </TableCell>
                <TableCell>
                  <span className="text-sm font-medium text-card-foreground">{invoice.amount}</span>
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className={getStatusColor(invoice.status)}>
                    {invoice.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                    <Download className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
