import { useNavigate } from "react-router-dom";
import { AxiosError } from "axios";

import PropertyForm, { type PropertyFormValues } from "./PropertyForm";
import { ADMIN_ROUTES, adminPath } from "@/configs/routePathsAdmin";
import { useAdminProperty } from "../hooks/useAdminProperty";

export default function EditPropertyForm({ id }: { id: string }) {
  const navigate = useNavigate();

  const {
    data: property,
    isLoading,
    updateProperty,
    isUpdating,
  } = useAdminProperty(id);

  if (isLoading) {
    return <div className="text-slate-500">Loading property…</div>;
  }

  if (!property) {
    return <div className="text-rose-600">Property not found</div>;
  }

  const handleSubmit = (
    values: PropertyFormValues,
    setServerError: (msg: string) => void,
  ) => {
    updateProperty(
      {
        name: values.name,
        address: values.address,
        city: values.city,
        state: values.state,
        status: values.status,
        isActive: values.isActive === "true",
        amenityIds: values.amenityIds ?? [],
      },
      {
        onSuccess: () => {
          navigate(adminPath(ADMIN_ROUTES.PROPERTIES));
        },
        onError: (err) => {
          const message =
            (err as AxiosError<{ error?: { message?: string } }>)?.response
              ?.data?.error?.message ?? "Failed to update property";

          setServerError(message);
        },
      },
    );
  };

  return (
    <PropertyForm
      submitLabel="Save Changes"
      isSubmitting={isUpdating}
      defaultValues={{
        name: property.name,
        address: property.address,
        city: property.city,
        state: property.state,
        status: property.status,
        isActive: property.isActive ? "true" : "false",
        amenityIds: property.amenityIds ?? [],
      }}
      onSubmit={handleSubmit}
      onCancel={() => navigate(adminPath(ADMIN_ROUTES.PROPERTIES))}
    />
  );
}
