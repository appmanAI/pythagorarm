import { useForm } from "react-hook-form"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MaintenanceRequest } from "@/api/maintenance"

interface MaintenanceFormProps {
  onSubmit: (data: Partial<MaintenanceRequest>) => void
  initialData?: Partial<MaintenanceRequest>
}

export function MaintenanceForm({ onSubmit, initialData }: MaintenanceFormProps) {
  const { register, handleSubmit, setValue, formState: { errors } } = useForm({
    defaultValues: {
      propertyAddress: initialData?.propertyAddress || "",
      tenantName: initialData?.tenantName || "",
      title: initialData?.title || "",
      description: initialData?.description || "",
      priority: initialData?.priority || "medium",
      category: initialData?.category || "other",
    }
  })

  const handleFormSubmit = (data: any) => {
    console.log("Submitting maintenance form:", data)
    onSubmit(data)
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
          <Label htmlFor="title">Issue Title</Label>
          <Input
            id="title"
            {...register("title", { required: "Title is required" })}
            placeholder="Brief description of the issue"
          />
          {errors.title && (
            <p className="text-sm text-red-500 mt-1">{errors.title.message}</p>
          )}
        </div>

        <div>
          <Label htmlFor="category">Category</Label>
          <Select onValueChange={(value) => setValue("category", value as any)} defaultValue={initialData?.category}>
            <SelectTrigger>
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="plumbing">Plumbing</SelectItem>
              <SelectItem value="electrical">Electrical</SelectItem>
              <SelectItem value="hvac">HVAC</SelectItem>
              <SelectItem value="appliance">Appliance</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="priority">Priority</Label>
          <Select onValueChange={(value) => setValue("priority", value as any)} defaultValue={initialData?.priority || "medium"}>
            <SelectTrigger>
              <SelectValue placeholder="Select priority" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="low">Low</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="high">High</SelectItem>
              <SelectItem value="emergency">Emergency</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div>
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          {...register("description", { required: "Description is required" })}
          placeholder="Provide detailed information about the maintenance issue..."
          rows={4}
        />
        {errors.description && (
          <p className="text-sm text-red-500 mt-1">{errors.description.message}</p>
        )}
      </div>

      <div className="flex justify-end gap-3">
        <Button type="button" variant="outline">
          Cancel
        </Button>
        <Button type="submit" className="bg-gradient-to-r from-blue-500 to-indigo-500">
          {initialData ? "Update Request" : "Create Request"}
        </Button>
      </div>
    </form>
  )
}