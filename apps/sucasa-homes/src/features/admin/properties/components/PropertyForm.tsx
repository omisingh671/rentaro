import { FormProvider, useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import Button from "@/components/ui/Button";
import { InputField } from "@/components/inputs/InputField/InputField";
import { SelectField } from "@/components/inputs/SelectField/SelectField";
import { ErrorSummary } from "@/components/inputs";

import AmenitiesGrid from "./AmenitiesGrid";

export const propertyFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  address: z.string().min(5, "Address must be at least 5 characters"),
  city: z.string().min(2, "City is required"),
  state: z.string().min(2, "State is required"),
  status: z.enum(["ACTIVE", "INACTIVE", "MAINTENANCE"]),
  amenityIds: z.array(z.string().uuid()).optional(),
  isActive: z.enum(["true", "false"]).optional(),
});

export type PropertyFormValues = z.infer<typeof propertyFormSchema>;

type Props = {
  defaultValues?: Partial<PropertyFormValues>;
  submitLabel: string;
  isSubmitting?: boolean;
  onCancel?: () => void;

  onSubmit: (
    values: PropertyFormValues,
    setServerError: (message: string) => void,
  ) => void;
};

export default function PropertyForm({
  defaultValues,
  submitLabel,
  onSubmit,
  onCancel,
  isSubmitting = false,
}: Props) {
  const methods = useForm<PropertyFormValues>({
    resolver: zodResolver(propertyFormSchema),
    defaultValues,
  });

  const { handleSubmit, setError, clearErrors } = methods;

  const submitHandler = (values: PropertyFormValues) => {
    clearErrors("root.server");

    onSubmit(values, (message) => {
      setError("root.server", {
        type: "server",
        message,
      });
    });
  };

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={handleSubmit(submitHandler)}
        className="space-y-8"
        noValidate
      >
        <ErrorSummary />

        <div className="bg-white">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,560px)_1px_minmax(0,1fr)] gap-10">
            <div className="space-y-6">
              <InputField name="name" label="Property Name" />
              <InputField name="address" label="Address" />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <InputField name="city" label="City" />
                <InputField name="state" label="State" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <SelectField name="status" label="Status">
                  <option value="ACTIVE">Active</option>
                  <option value="INACTIVE">Inactive</option>
                  <option value="MAINTENANCE">Maintenance</option>
                </SelectField>

                {defaultValues?.isActive !== undefined && (
                  <SelectField name="isActive" label="Enabled">
                    <option value="true">Enabled</option>
                    <option value="false">Disabled</option>
                  </SelectField>
                )}
              </div>
            </div>

            <div className="hidden lg:block w-px bg-slate-200" />

            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-slate-700 tracking-wide">
                Amenities
              </h3>

              <div className="w-full">
                <AmenitiesGrid iconSize={20} />
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 border-t border-slate-200 py-4">
            {onCancel && (
              <Button type="button" variant="dark" onClick={onCancel}>
                Cancel
              </Button>
            )}
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Saving…" : submitLabel}
            </Button>
          </div>
        </div>
      </form>
    </FormProvider>
  );
}
