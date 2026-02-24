import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { amenitySchema, type AmenityFormValues } from "./amenity.schema";
import { InputField } from "@/components/inputs/InputField/InputField";
import { SelectField } from "@/components/inputs/SelectField/SelectField";
import { ErrorSummary } from "@/components/inputs/ErrorSummary";
import Button from "@/components/ui/Button";
import { AMENITY_ICONS } from "../../constants/amenityIcons";

type Props = {
  defaultValues?: AmenityFormValues;
  onSubmit: (values: AmenityFormValues) => void;
  isSubmitting?: boolean;
};

export default function AmenityForm({
  defaultValues,
  onSubmit,
  isSubmitting,
}: Props) {
  const methods = useForm<AmenityFormValues>({
    resolver: zodResolver(amenitySchema),
    defaultValues,
  });

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)} className="space-y-5">
        <ErrorSummary />

        <InputField name="name" label="Amenity Name" required />

        <SelectField name="icon" label="Icon">
          <option value="">Select Icon</option>

          {AMENITY_ICONS.map((icon) => (
            <option key={`${icon.value}-${icon.label}`} value={icon.value}>
              {icon.label}
            </option>
          ))}
        </SelectField>

        <Button
          type="submit"
          variant="primary"
          fullWidth
          disabled={isSubmitting}
        >
          {isSubmitting ? "Saving..." : "Save"}
        </Button>
      </form>
    </FormProvider>
  );
}
