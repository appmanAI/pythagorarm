import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { UserCheck, Search, Phone, Mail, Building2, DollarSign, TrendingUp } from "lucide-react"
import { useToast } from "@/hooks/useToast"

interface Owner {
  _id: string
  name: string
  email: string
  phone: string
  properties: Array<{
    _id: string
    address: string
    type: string
    rent: number
    status: string
  }>
  totalRevenue: number
  totalExpenses: number
  netIncome: number
}

export function Owners() {
  const [owners, setOwners] = useState<Owner[]>([])
  const [filteredOwners, setFilteredOwners] = useState<Owner[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const { toast } = useToast()

  useEffect(() => {
    const fetchOwners = async () => {
      try {
        console.log("Loading owners")
        // Mock data for owners
        const mockOwners: Owner[] = [
          {
            _id: '1',
            name: 'Sarah Johnson',
            email: 'sarah@email.com',
            phone: '(555) 123-4567',
            properties: [
              {
                _id: '1',
                address: '123 Main St, Apt 4B',
                type: 'apartment',
                rent: 1200,
                status: 'rented'
              }
            ],
            totalRevenue: 14400,
            totalExpenses: 2400,
            netIncome: 12000
          },
          {
            _id: '2',
            name: 'Mike Wilson',
            email: 'mike@email.com',
            phone: '(555) 234-5678',
            properties: [
              {
                _id: '2',
                address: '456 Oak Avenue',
                type: 'house',
                rent: 1800,
                status: 'rented'
              }
            ],
            totalRevenue: 21600,
            totalExpenses: 3600,
            netIncome: 18000
          },
          {
            _id: '3',
            name: 'Lisa Chen',
            email: 'lisa@email.com',
            phone: '(555) 345-6789',
            properties: [
              {
                _id: '3',
                address: '789 Pine Street, Unit 12',
                type: 'condo',
                rent: 950,
                status: 'maintenance'
              }
            ],
            totalRevenue: 9500,
            totalExpenses: 2800,
            netIncome: 6700
          }
        ]
        setOwners(mockOwners)
        setFilteredOwners(mockOwners)
      } catch (error) {
        console.error("Error loading owners:", error)
        toast({
          title: "Error",
          description: "Failed to load owners",
          variant: "destructive",
        })
      } finally {
        setLoading(false)
      }
    }

    fetchOwners()
  }, [toast])

  useEffect(() => {
    let filtered = owners

    if (searchTerm) {
      filtered = filtered.filter(owner =>
        owner.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        owner.email.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    setFilteredOwners(filtered)
  }, [owners, searchTerm])

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="h-8 bg-slate-200 rounded w-32 animate-pulse"></div>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[...Array(6)].map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardContent className="p-6 space-y-3">
                <div className="h-4 bg-slate-200 rounded w-3/4"></div>
                <div className="h-3 bg-slate-200 rounded w-1/2"></div>
                <div className="h-3 bg-slate-200 rounded w-2/3"></div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-transparent dark:from-slate-100 dark:to-slate-400">
          Property Owners
        </h1>
      </div>

      {/* Search */}
      <div className="flex flex-col sm:flex-row gap-4 p-4 bg-white/80 backdrop-blur-sm rounded-lg border">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input
            placeholder="Search owners..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {/* Owners Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredOwners.map((owner) => (
          <Card key={owner._id} className="bg-white/80 backdrop-blur-sm border-slate-200/60 hover:shadow-lg transition-all duration-200">
            <CardContent className="p-6">
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold">{owner.name}</h3>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                    <Building2 className="h-4 w-4" />
                    <span>{owner.properties.length} {owner.properties.length === 1 ? 'property' : 'properties'}</span>
                  </div>
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Mail className="h-4 w-4" />
                    <span>{owner.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Phone className="h-4 w-4" />
                    <span>{owner.phone}</span>
                  </div>
                </div>

                {/* Financial Summary */}
                <div className="grid grid-cols-3 gap-2 p-3 bg-slate-50 dark:bg-slate-800 rounded-lg">
                  <div className="text-center">
                    <div className="text-xs text-muted-foreground">Revenue</div>
                    <div className="text-sm font-semibold text-green-600">
                      ${owner.totalRevenue.toLocaleString()}
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-xs text-muted-foreground">Expenses</div>
                    <div className="text-sm font-semibold text-red-600">
                      ${owner.totalExpenses.toLocaleString()}
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-xs text-muted-foreground">Net</div>
                    <div className="text-sm font-semibold text-blue-600">
                      ${owner.netIncome.toLocaleString()}
                    </div>
                  </div>
                </div>

                {/* Properties */}
                <div className="space-y-2">
                  <div className="text-sm font-medium">Properties</div>
                  <div className="space-y-1">
                    {owner.properties.map((property) => (
                      <div key={property._id} className="flex items-center justify-between text-sm p-2 bg-slate-50 dark:bg-slate-800 rounded">
                        <div>
                          <p className="font-medium">{property.address}</p>
                          <p className="text-xs text-muted-foreground capitalize">{property.type}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-medium">${property.rent}/mo</p>
                          <Badge variant={property.status === 'rented' ? 'default' : 'secondary'} className="text-xs">
                            {property.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2 pt-2">
                  <Button variant="outline" size="sm" className="flex-1">
                    View Report
                  </Button>
                  <Button size="sm" className="flex-1 bg-gradient-to-r from-blue-500 to-indigo-500">
                    Contact
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredOwners.length === 0 && (
        <div className="text-center py-12">
          <UserCheck className="h-16 w-16 text-slate-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-slate-600 mb-2">No owners found</h3>
          <p className="text-slate-500">
            {searchTerm
              ? "Try adjusting your search"
              : "Property owners will appear here when they're added to the system"
            }
          </p>
        </div>
      )}
    </div>
  )
}