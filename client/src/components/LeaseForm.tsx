import { useState } from "react"
import { useForm } from "react-hook-form"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Lease } from "@/api/leases"

interface LeaseFormProps {
  onSubmit: (data: Partial<Lease>) => void
  initialData?: Partial<Lease>
}

export function LeaseForm({ onSubmit, initialData }: LeaseFormProps) {
  const { register, handleSubmit, setValue, formState: { errors } } = useForm({
    defaultValues: {
      propertyAddress: initialData?.propertyAddress || "",
      tenantName: initialData?.tenantName || "",
      tenantEmail: initialData?.tenantEmail || "",
      startDate: initialData?.startDate || "",
      endDate: initialData?.endDate || "",
      monthlyRent: initialData?.monthlyRent || 0,
      deposit: initialData?.deposit || 0,
      petPolicy: initialData?.terms?.petPolicy || "",
      smokingPolicy: initialData?.terms?.smokingPolicy || "",
      maintenanceResponsibility: initialData?.terms?.maintenanceResponsibility || "",
    }
  })

  const handleFormSubmit = (data: any) => {
    const leaseData = {
      ...data,
      terms: {
        petPolicy: data.petPolicy,
        smokingPolicy: data.smokingPolicy,
        maintenanceResponsibility: data.maintenanceResponsibility,
      }
    }
    console.log("Submitting lease form:", leaseData)
    onSubmit(leaseData)
  }

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="md:col-span-2">
          <Label htmlFor="propertyAddress">Property Address</Label>
          <Input
            id="propertyAddress"
            {...register("propertyAddress", { required: "Property address is required" })}
            placeholder="123 Main St, City, State"
          />
          {errors.propertyAddress && (
            <p className="text-sm text-red-500 mt-1">{errors.propertyAddress.message}</p>
          )}
        </div>

        <div>
          <Label htmlFor="tenantName">Tenant Name</Label>
          <Input
            id="tenantName"
            {...register("tenantName", { required: "Tenant name is required" })}
            placeholder="John Doe"
          />
          {errors.tenantName && (
            <p className="text-sm text-red-500 mt-1">{errors.tenantName.message}</p>
          )}
        </div>

        <div>
          <Label htmlFor="tenantEmail">Tenant Email</Label>
          <Input
            id="tenantEmail"
            type="email"
            {...register("tenantEmail", { required: "Tenant email is required" })}
            placeholder="john@email.com"
          />
          {errors.tenantEmail && (
            <p className="text-sm text-red-500 mt-1">{errors.tenantEmail.message}</p>
          )}
        </div>

        <div>
          <Label htmlFor="startDate">Lease Start Date</Label>
          <Input
            id="startDate"
            type="date"
            {...register("startDate", { required: "Start date is required" })}
          />
          {errors.startDate && (
            <p className="text-sm text-red-500 mt-1">{errors.startDate.message}</p>
          )}
        </div>

        <div>
          <Label htmlFor="endDate">Lease End Date</Label>
          <Input
            id="endDate"
            type="date"
            {...register("endDate", { required: "End date is required" })}
          />
          {errors.endDate && (
            <p className="text-sm text-red-500 mt-1">{errors.endDate.message}</p>
          )}
        </div>

        <div>
          <Label htmlFor="monthlyRent">Monthly Rent ($)</Label>
          <Input
            id="monthlyRent"
            type="number"
            min="0"
            {...register("monthlyRent", { required: "Monthly rent is required", min: 0 })}
          />
          {errors.monthlyRent && (
            <p className="text-sm text-red-500 mt-1">{errors.monthlyRent.message}</p>
          )}
        </div>

        <div>
          <Label htmlFor="deposit">Security Deposit ($)</Label>
          <Input
            id="deposit"
            type="number"
            min="0"
            {...register("deposit", { required: "Deposit is required", min: 0 })}
          />
          {errors.deposit && (
            <p className="text-sm text-red-500 mt-1">{errors.deposit.message}</p>
          )}
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Lease Terms</h3>

        <div>
          <Label htmlFor="petPolicy">Pet Policy</Label>
          <Select onValueChange={(value) => setValue("petPolicy", value)}>
            <SelectTrigger>
              <SelectValue placeholder="Select pet policy" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="no_pets">No pets allowed</SelectItem>
              <SelectItem value="cats_only">Cats only with deposit</SelectItem>
              <SelectItem value="dogs_only">Dogs only with deposit</SelectItem>
              <SelectItem value="pets_allowed">Pets allowed with deposit</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="smokingPolicy">Smoking Policy</Label>
          <Select onValueChange={(value) => setValue("smokingPolicy", value)}>
            <SelectTrigger>
              <SelectValue placeholder="Select smoking policy" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="no_smoking">No smoking</SelectItem>
              <SelectItem value="outdoor_only">Outdoor smoking only</SelectItem>
              <SelectItem value="smoking_allowed">Smoking allowed</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="maintenanceResponsibility">Maintenance Responsibility</Label>
          <Select onValueChange={(value) => setValue("maintenanceResponsibility", value)}>
            <SelectTrigger>
              <SelectValue placeholder="Select maintenance responsibility" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="landlord_all">Landlord responsible for all repairs</SelectItem>
              <SelectItem value="tenant_minor">Tenant responsible for minor repairs</SelectItem>
              <SelectItem value="shared">Shared responsibility</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <Button type="button" variant="outline">
          Cancel
        </Button>
        <Button type="submit" className="bg-gradient-to-r from-blue-500 to-indigo-500">
          {initialData ? "Update Lease" : "Create Lease"}
        </Button>
      </div>
    </form>
  )
}