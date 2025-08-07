import { useState } from "react"
import { useForm } from "react-hook-form"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { X } from "lucide-react"
import { Property } from "@/api/properties"

interface PropertyFormProps {
  onSubmit: (data: Partial<Property>) => void
  initialData?: Partial<Property>
}

export function PropertyForm({ onSubmit, initialData }: PropertyFormProps) {
  const [amenities, setAmenities] = useState<string[]>(initialData?.amenities || [])
  const [newAmenity, setNewAmenity] = useState("")
  
  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm({
    defaultValues: {
      address: initialData?.address || "",
      type: initialData?.type || "",
      bedrooms: initialData?.bedrooms || 1,
      bathrooms: initialData?.bathrooms || 1,
      rent: initialData?.rent || 0,
      deposit: initialData?.deposit || 0,
      description: initialData?.description || "",
    }
  })

  const addAmenity = () => {
    if (newAmenity.trim() && !amenities.includes(newAmenity.trim())) {
      setAmenities([...amenities, newAmenity.trim()])
      setNewAmenity("")
    }
  }

  const removeAmenity = (amenity: string) => {
    setAmenities(amenities.filter(a => a !== amenity))
  }

  const handleFormSubmit = (data: any) => {
    console.log("Submitting property form:", { ...data, amenities })
    onSubmit({ ...data, amenities })
  }

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="md:col-span-2">
          <Label htmlFor="address">Property Address</Label>
          <Input
            id="address"
            {...register("address", { required: "Address is required" })}
            placeholder="123 Main St, City, State"
          />
          {errors.address && (
            <p className="text-sm text-red-500 mt-1">{errors.address.message}</p>
          )}
        </div>

        <div>
          <Label htmlFor="type">Property Type</Label>
          <Select onValueChange={(value) => setValue("type", value)} defaultValue={initialData?.type}>
            <SelectTrigger>
              <SelectValue placeholder="Select type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="apartment">Apartment</SelectItem>
              <SelectItem value="house">House</SelectItem>
              <SelectItem value="condo">Condo</SelectItem>
              <SelectItem value="townhouse">Townhouse</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="bedrooms">Bedrooms</Label>
          <Input
            id="bedrooms"
            type="number"
            min="0"
            {...register("bedrooms", { required: "Bedrooms is required", min: 0 })}
          />
        </div>

        <div>
          <Label htmlFor="bathrooms">Bathrooms</Label>
          <Input
            id="bathrooms"
            type="number"
            min="0"
            step="0.5"
            {...register("bathrooms", { required: "Bathrooms is required", min: 0 })}
          />
        </div>

        <div>
          <Label htmlFor="rent">Monthly Rent ($)</Label>
          <Input
            id="rent"
            type="number"
            min="0"
            {...register("rent", { required: "Rent is required", min: 0 })}
          />
        </div>

        <div>
          <Label htmlFor="deposit">Security Deposit ($)</Label>
          <Input
            id="deposit"
            type="number"
            min="0"
            {...register("deposit", { required: "Deposit is required", min: 0 })}
          />
        </div>
      </div>

      <div>
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          {...register("description")}
          placeholder="Describe the property features, location, and any special details..."
          rows={4}
        />
      </div>

      <div>
        <Label>Amenities</Label>
        <div className="flex gap-2 mb-3">
          <Input
            value={newAmenity}
            onChange={(e) => setNewAmenity(e.target.value)}
            placeholder="Add amenity (e.g., Parking, Pool, Gym)"
            onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addAmenity())}
          />
          <Button type="button" onClick={addAmenity} variant="outline">
            Add
          </Button>
        </div>
        <div className="flex flex-wrap gap-2">
          {amenities.map((amenity) => (
            <Badge key={amenity} variant="secondary" className="flex items-center gap-1">
              {amenity}
              <X
                className="h-3 w-3 cursor-pointer hover:text-red-500"
                onClick={() => removeAmenity(amenity)}
              />
            </Badge>
          ))}
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <Button type="button" variant="outline">
          Cancel
        </Button>
        <Button type="submit" className="bg-gradient-to-r from-blue-500 to-indigo-500">
          {initialData ? "Update Property" : "Create Property"}
        </Button>
      </div>
    </form>
  )
}