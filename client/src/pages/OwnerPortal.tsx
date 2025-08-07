import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Building2, DollarSign, TrendingUp, Users, Calendar, FileText, Download, Eye } from "lucide-react"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

interface OwnerData {
  name: string
  email: string
  phone: string
  properties: Array<{
    id: string
    address: string
    type: string
    rent: number
    status: string
    tenant?: {
      name: string
      email: string
      leaseEnd: string
    }
  }>
  financialSummary: {
    totalRevenue: number
    totalExpenses: number
    netIncome: number
    occupancyRate: number
  }
  monthlyData: Array<{
    month: string
    revenue: number
    expenses: number
  }>
}

export function OwnerPortal() {
  const [ownerData, setOwnerData] = useState<OwnerData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Mock owner data
    const mockData: OwnerData = {
      name: "Sarah Johnson",
      email: "sarah@email.com",
      phone: "(555) 123-4567",
      properties: [
        {
          id: "1",
          address: "123 Main St, Apt 4B",
          type: "apartment",
          rent: 1200,
          status: "rented",
          tenant: {
            name: "Emily Rodriguez",
            email: "emily@email.com",
            leaseEnd: "2025-01-31"
          }
        },
        {
          id: "2",
          address: "456 Oak Avenue",
          type: "house",
          rent: 1800,
          status: "available"
        }
      ],
      financialSummary: {
        totalRevenue: 18000,
        totalExpenses: 3600,
        netIncome: 14400,
        occupancyRate: 75
      },
      monthlyData: [
        { month: 'Jan', revenue: 3000, expenses: 600 },
        { month: 'Dec', revenue: 2800, expenses: 550 },
        { month: 'Nov', revenue: 3000, expenses: 650 },
        { month: 'Oct', revenue: 3000, expenses: 500 },
        { month: 'Sep', revenue: 2400, expenses: 600 },
        { month: 'Aug', revenue: 3000, expenses: 700 }
      ]
    }

    setTimeout(() => {
      setOwnerData(mockData)
      setLoading(false)
    }, 500)
  }, [])

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse">
          <div className="h-8 bg-slate-200 rounded w-64 mb-4"></div>
          <div className="grid gap-4 md:grid-cols-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-32 bg-slate-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (!ownerData) return null

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-transparent dark:from-slate-100 dark:to-slate-400">
            Welcome, {ownerData.name}
          </h1>
          <p className="text-muted-foreground mt-1">Monitor your property portfolio performance</p>
        </div>
        <Button className="bg-gradient-to-r from-blue-500 to-indigo-500">
          <Download className="h-4 w-4 mr-2" />
          Download Report
        </Button>
      </div>

      {/* Financial Overview */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/50 dark:to-indigo-950/50 border-blue-200/50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-700 dark:text-blue-300">Total Revenue</p>
                <p className="text-2xl font-bold text-blue-900 dark:text-blue-100">
                  ${ownerData.financialSummary.totalRevenue.toLocaleString()}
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
                <p className="text-sm font-medium text-green-700 dark:text-green-300">Net Income</p>
                <p className="text-2xl font-bold text-green-900 dark:text-green-100">
                  ${ownerData.financialSummary.netIncome.toLocaleString()}
                </p>
              </div>
              <TrendingUp className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950/50 dark:to-pink-950/50 border-purple-200/50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-purple-700 dark:text-purple-300">Occupancy Rate</p>
                <p className="text-2xl font-bold text-purple-900 dark:text-purple-100">
                  {ownerData.financialSummary.occupancyRate}%
                </p>
              </div>
              <Building2 className="h-8 w-8 text-purple-600" />
            </div>
            <Progress value={ownerData.financialSummary.occupancyRate} className="mt-2" />
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-950/50 dark:to-red-950/50 border-orange-200/50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-orange-700 dark:text-orange-300">Properties</p>
                <p className="text-2xl font-bold text-orange-900 dark:text-orange-100">
                  {ownerData.properties.length}
                </p>
              </div>
              <Building2 className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Revenue Chart */}
        <Card className="bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Monthly Performance</CardTitle>
            <CardDescription>Revenue and expenses over the last 6 months</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={ownerData.monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="revenue" fill="#3b82f6" name="Revenue" />
                <Bar dataKey="expenses" fill="#ef4444" name="Expenses" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Properties Overview */}
        <Card className="bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building2 className="h-5 w-5" />
              Property Portfolio
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {ownerData.properties.map((property) => (
              <div key={property.id} className="p-4 bg-slate-50 rounded-lg">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="font-semibold">{property.address}</p>
                    <p className="text-sm text-muted-foreground capitalize">{property.type}</p>
                  </div>
                  <Badge variant={property.status === 'rented' ? 'default' : 'secondary'}>
                    {property.status}
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-medium text-green-600">${property.rent}/mo</span>
                  <Button variant="outline" size="sm">
                    <Eye className="h-4 w-4 mr-1" />
                    View Details
                  </Button>
                </div>
                {property.tenant && (
                  <div className="mt-2 pt-2 border-t text-sm">
                    <p><strong>Tenant:</strong> {property.tenant.name}</p>
                    <p><strong>Lease ends:</strong> {new Date(property.tenant.leaseEnd).toLocaleDateString()}</p>
                  </div>
                )}
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Financial Details */}
      <Card className="bg-white/80 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Financial Summary
          </CardTitle>
          <CardDescription>Detailed breakdown of your property income and expenses</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <p className="text-sm text-muted-foreground">Total Revenue</p>
              <p className="text-2xl font-bold text-green-600">
                ${ownerData.financialSummary.totalRevenue.toLocaleString()}
              </p>
            </div>
            <div className="text-center p-4 bg-red-50 rounded-lg">
              <p className="text-sm text-muted-foreground">Total Expenses</p>
              <p className="text-2xl font-bold text-red-600">
                ${ownerData.financialSummary.totalExpenses.toLocaleString()}
              </p>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-muted-foreground">Net Income</p>
              <p className="text-2xl font-bold text-blue-600">
                ${ownerData.financialSummary.netIncome.toLocaleString()}
              </p>
            </div>
          </div>
          <div className="mt-6 flex gap-4">
            <Button variant="outline" className="flex-1">
              <FileText className="h-4 w-4 mr-2" />
              View Detailed Report
            </Button>
            <Button className="flex-1 bg-gradient-to-r from-blue-500 to-indigo-500">
              <Download className="h-4 w-4 mr-2" />
              Export Financial Data
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}