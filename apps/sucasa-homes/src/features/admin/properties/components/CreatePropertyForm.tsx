import { useNavigate } from "react-router-dom";
import { AxiosError } from "axios";

import PropertyForm, { type PropertyFormValues } from "./PropertyForm";
import { ADMIN_ROUTES, adminPath } from "@/configs/routePathsAdmin";
import { useAdminProperties } from "../hooks/useAdminProperties";

export default function CreatePropertyForm() {
  const navigate = useNavigate();

  const { createProperty, isCreating } = useAdminProperties(1, 10, {
    search: "",
    status: "",
    isActive: "",
  });

  const handleSubmit = (
    values: PropertyFormValues,
    setServerError: (msg: string) => void,
  ) => {
    createProperty(
      {
        name: values.name,
        address: values.address,
        city: values.city,
        state: values.state,
        status: values.status,
        amenityIds: values.amenityIds ?? [],
      },
      {
        onSuccess: () => {
          navigate(adminPath(ADMIN_ROUTES.PROPERTIES));
        },
        onError: (err) => {
          const message =
            (err as AxiosError<{ error?: { message?: string } }>)?.response
              ?.data?.error?.message ?? "Failed to create property";

          setServerError(message);
        },
      },
    );
  };

  return (
    <PropertyForm
      submitLabel="Create Property"
      isSubmitting={isCreating}
      onSubmit={handleSubmit}
      onCancel={() => navigate(adminPath(ADMIN_ROUTES.PROPERTIES))}
    />
  );
}
