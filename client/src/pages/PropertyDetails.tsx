import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { getPropertyById, Property } from "@/api/properties"
import { Building2, Bed, Bath, DollarSign, MapPin, Calendar, User, Wrench, FileText } from "lucide-react"
import { useToast } from "@/hooks/useToast"

export function PropertyDetails() {
  const { id } = useParams<{ id: string }>()
  const [property, setProperty] = useState<Property | null>(null)
  const [loading, setLoading] = useState(true)
  const { toast } = useToast()

  useEffect(() => {
    const fetchProperty = async () => {
      if (!id) return

      try {
        console.log(`Loading property details for ${id}`)
        const response = await getPropertyById(id)
        setProperty(response.property)
      } catch (error) {
        console.error("Error loading property details:", error)
        toast({
          title: "Error",
          description: "Failed to load property details",
          variant: "destructive",
        })
      } finally {
        setLoading(false)
      }
    }

    fetchProperty()
  }, [id, toast])

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse">
          <div className="h-8 bg-slate-200 rounded w-64 mb-4"></div>
          <div className="h-64 bg-slate-200 rounded mb-6"></div>
          <div className="grid gap-4 md:grid-cols-3">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-32 bg-slate-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (!property) {
    return (
      <div className="text-center py-12">
        <Building2 className="h-16 w-16 text-slate-400 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-slate-600 mb-2">Property not found</h3>
        <p className="text-slate-500">The property you're looking for doesn't exist.</p>
      </div>
    )
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available':
        return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
      case 'rented':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400'
      case 'maintenance':
        return 'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-400'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400'
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-transparent dark:from-slate-100 dark:to-slate-400">
            {property.address}
          </h1>
          <div className="flex items-center gap-3 mt-2">
            <Badge className={getStatusColor(property.status)}>
              {property.status}
            </Badge>
            <span className="text-muted-foreground capitalize">{property.type}</span>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">Edit Property</Button>
          <Button className="bg-gradient-to-r from-blue-500 to-indigo-500">
            Create Listing
          </Button>
        </div>
      </div>

      {/* Property Images */}
      <Card className="bg-white/80 backdrop-blur-sm overflow-hidden">
        <div className="h-64 bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-700">
          {property.images.length > 0 ? (
            <img
              src={property.images[0]}
              alt={property.address}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="flex items-center justify-center h-full">
              <Building2 className="h-24 w-24 text-slate-400" />
            </div>
          )}
        </div>
      </Card>

      {/* Property Overview */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="bg-white/80 backdrop-blur-sm">
          <CardContent className="p-6 text-center">
            <Bed className="h-8 w-8 mx-auto mb-2 text-blue-600" />
            <div className="text-2xl font-bold">{property.bedrooms}</div>
            <div className="text-sm text-muted-foreground">Bedrooms</div>
          </CardContent>
        </Card>

        <Card className="bg-white/80 backdrop-blur-sm">
          <CardContent className="p-6 text-center">
            <Bath className="h-8 w-8 mx-auto mb-2 text-blue-600" />
            <div className="text-2xl font-bold">{property.bathrooms}</div>
            <div className="text-sm text-muted-foreground">Bathrooms</div>
          </CardContent>
        </Card>

        <Card className="bg-white/80 backdrop-blur-sm">
          <CardContent className="p-6 text-center">
            <DollarSign className="h-8 w-8 mx-auto mb-2 text-green-600" />
            <div className="text-2xl font-bold">${property.rent.toLocaleString()}</div>
            <div className="text-sm text-muted-foreground">Monthly Rent</div>
          </CardContent>
        </Card>

        <Card className="bg-white/80 backdrop-blur-sm">
          <CardContent className="p-6 text-center">
            <DollarSign className="h-8 w-8 mx-auto mb-2 text-orange-600" />
            <div className="text-2xl font-bold">${property.deposit.toLocaleString()}</div>
            <div className="text-sm text-muted-foreground">Security Deposit</div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="details" className="space-y-4">
        <TabsList>
          <TabsTrigger value="details">Details</TabsTrigger>
          <TabsTrigger value="tenant">Current Tenant</TabsTrigger>
          <TabsTrigger value="maintenance">Maintenance</TabsTrigger>
          <TabsTrigger value="financial">Financial</TabsTrigger>
        </TabsList>

        <TabsContent value="details" className="space-y-4">
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Property Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-medium">Type:</span>
                    <p className="capitalize">{property.type}</p>
                  </div>
                  <div>
                    <span className="font-medium">Status:</span>
                    <p className="capitalize">{property.status}</p>
                  </div>
                  <div>
                    <span className="font-medium">Available Date:</span>
                    <p>{new Date(property.availableDate).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <span className="font-medium">Owner:</span>
                    <p>{property.owner.name}</p>
                  </div>
                </div>
                <div>
                  <span className="font-medium">Description:</span>
                  <p className="mt-1 text-muted-foreground">{property.description}</p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Amenities</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {property.amenities.map((amenity) => (
                    <Badge key={amenity} variant="secondary">
                      {amenity}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="tenant" className="space-y-4">
          <Card className="bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>Current Tenant Information</CardTitle>
              <CardDescription>
                {property.status === 'rented' ? 'Property is currently occupied' : 'Property is currently vacant'}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {property.status === 'rented' ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <span className="font-medium">Tenant Name:</span>
                      <p>Emily Rodriguez</p>
                    </div>
                    <div>
                      <span className="font-medium">Email:</span>
                      <p>emily@email.com</p>
                    </div>
                    <div>
                      <span className="font-medium">Phone:</span>
                      <p>(555) 123-4567</p>
                    </div>
                    <div>
                      <span className="font-medium">Lease End:</span>
                      <p>January 31, 2025</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <User className="h-4 w-4 mr-1" />
                      View Profile
                    </Button>
                    <Button variant="outline" size="sm">
                      <FileText className="h-4 w-4 mr-1" />
                      View Lease
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <User className="h-16 w-16 text-slate-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-slate-600 mb-2">No Current Tenant</h3>
                  <p className="text-slate-500 mb-4">This property is currently vacant</p>
                  <Button className="bg-gradient-to-r from-blue-500 to-indigo-500">
                    Create Listing
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="maintenance" className="space-y-4">
          <Card className="bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>Maintenance History</CardTitle>
              <CardDescription>Recent maintenance requests and repairs</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <div>
                    <p className="font-medium">Leaky Faucet Repair</p>
                    <p className="text-sm text-muted-foreground">Completed on January 10, 2024</p>
                  </div>
                  <Badge variant="default">Completed</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <div>
                    <p className="font-medium">HVAC Maintenance</p>
                    <p className="text-sm text-muted-foreground">Scheduled for January 20, 2024</p>
                  </div>
                  <Badge variant="secondary">Scheduled</Badge>
                </div>
              </div>
              <Button variant="outline" className="w-full mt-4">
                <Wrench className="h-4 w-4 mr-2" />
                Create Maintenance Request
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="financial" className="space-y-4">
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Financial Summary</CardTitle>
                <CardDescription>Year-to-date financial performance</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-sm text-muted-foreground">Total Revenue</span>
                    <p className="text-2xl font-bold text-green-600">$14,400</p>
                  </div>
                  <div>
                    <span className="text-sm text-muted-foreground">Total Expenses</span>
                    <p className="text-2xl font-bold text-red-600">$2,400</p>
                  </div>
                  <div>
                    <span className="text-sm text-muted-foreground">Net Income</span>
                    <p className="text-2xl font-bold text-blue-600">$12,000</p>
                  </div>
                  <div>
                    <span className="text-sm text-muted-foreground">ROI</span>
                    <p className="text-2xl font-bold">83.3%</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Recent Transactions</CardTitle>
                <CardDescription>Latest income and expenses</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Rent Payment</p>
                      <p className="text-sm text-muted-foreground">January 1, 2024</p>
                    </div>
                    <span className="font-bold text-green-600">+$1,200</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Maintenance Repair</p>
                      <p className="text-sm text-muted-foreground">January 10, 2024</p>
                    </div>
                    <span className="font-bold text-red-600">-$150</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}