import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Home, DollarSign, Wrench, FileText, Calendar, Phone, Mail, User, Download } from "lucide-react"

interface TenantData {
  name: string
  email: string
  phone: string
  lease: {
    property: string
    startDate: string
    endDate: string
    monthlyRent: number
    deposit: number
  }
  balance: number
  nextPaymentDue: string
  maintenanceRequests: Array<{
    id: string
    title: string
    status: string
    submittedDate: string
  }>
  paymentHistory: Array<{
    date: string
    amount: number
    status: string
  }>
}

export function TenantPortal() {
  const [tenantData, setTenantData] = useState<TenantData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Mock tenant data
    const mockData: TenantData = {
      name: "Emily Rodriguez",
      email: "emily@email.com",
      phone: "(555) 123-4567",
      lease: {
        property: "123 Main St, Apt 4B",
        startDate: "2024-02-01",
        endDate: "2025-01-31",
        monthlyRent: 1200,
        deposit: 1200
      },
      balance: 0,
      nextPaymentDue: "2024-02-01",
      maintenanceRequests: [
        {
          id: "1",
          title: "Leaky Faucet in Kitchen",
          status: "in_progress",
          submittedDate: "2024-01-15"
        }
      ],
      paymentHistory: [
        {
          date: "2024-01-01",
          amount: 1200,
          status: "paid"
        }
      ]
    }

    setTimeout(() => {
      setTenantData(mockData)
      setLoading(false)
    }, 500)
  }, [])

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse">
          <div className="h-8 bg-slate-200 rounded w-64 mb-4"></div>
          <div className="grid gap-4 md:grid-cols-3">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-32 bg-slate-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (!tenantData) return null

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-transparent dark:from-slate-100 dark:to-slate-400">
            Welcome, {tenantData.name}
          </h1>
          <p className="text-muted-foreground mt-1">Manage your rental information and requests</p>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/50 dark:to-indigo-950/50 border-blue-200/50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-700 dark:text-blue-300">Current Balance</p>
                <p className="text-2xl font-bold text-blue-900 dark:text-blue-100">
                  ${tenantData.balance.toLocaleString()}
                </p>
              </div>
              <DollarSign className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/50 dark:to-emerald-950/50 border-green-200/50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-700 dark:text-green-300">Monthly Rent</p>
                <p className="text-2xl font-bold text-green-900 dark:text-green-100">
                  ${tenantData.lease.monthlyRent.toLocaleString()}
                </p>
              </div>
              <Home className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-950/50 dark:to-red-950/50 border-orange-200/50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-orange-700 dark:text-orange-300">Maintenance Requests</p>
                <p className="text-2xl font-bold text-orange-900 dark:text-orange-100">
                  {tenantData.maintenanceRequests.length}
                </p>
              </div>
              <Wrench className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Lease Information */}
        <Card className="bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Lease Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Property Address</p>
              <p className="font-semibold">{tenantData.lease.property}</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Lease Start</p>
                <p>{new Date(tenantData.lease.startDate).toLocaleDateString()}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Lease End</p>
                <p>{new Date(tenantData.lease.endDate).toLocaleDateString()}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Monthly Rent</p>
                <p className="font-semibold">${tenantData.lease.monthlyRent.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Security Deposit</p>
                <p className="font-semibold">${tenantData.lease.deposit.toLocaleString()}</p>
              </div>
            </div>
            <Button variant="outline" className="w-full">
              <Download className="h-4 w-4 mr-2" />
              Download Lease Agreement
            </Button>
          </CardContent>
        </Card>

        {/* Contact Information */}
        <Card className="bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              Contact Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <span>{tenantData.email}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <span>{tenantData.phone}</span>
              </div>
            </div>
            <div className="pt-4 border-t">
              <p className="text-sm font-medium text-muted-foreground mb-2">Property Management</p>
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span>(555) 999-0000</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span>management@propertyhub.com</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Maintenance Requests */}
        <Card className="bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Wrench className="h-5 w-5" />
              Maintenance Requests
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {tenantData.maintenanceRequests.map((request) => (
              <div key={request.id} className="p-3 bg-slate-50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <p className="font-medium">{request.title}</p>
                  <Badge variant={request.status === 'completed' ? 'default' : 'secondary'}>
                    {request.status.replace('_', ' ')}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                  Submitted: {new Date(request.submittedDate).toLocaleDateString()}
                </p>
              </div>
            ))}
            <Button className="w-full bg-gradient-to-r from-blue-500 to-indigo-500">
              <Wrench className="h-4 w-4 mr-2" />
              Submit New Request
            </Button>
          </CardContent>
        </Card>

        {/* Payment History */}
        <Card className="bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <DollarSign className="h-5 w-5" />
              Payment History
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {tenantData.paymentHistory.map((payment, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                <div>
                  <p className="font-medium">${payment.amount.toLocaleString()}</p>
                  <p className="text-sm text-muted-foreground">
                    {new Date(payment.date).toLocaleDateString()}
                  </p>
                </div>
                <Badge variant={payment.status === 'paid' ? 'default' : 'secondary'}>
                  {payment.status}
                </Badge>
              </div>
            ))}
            <Button variant="outline" className="w-full">
              <FileText className="h-4 w-4 mr-2" />
              View All Payments
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}