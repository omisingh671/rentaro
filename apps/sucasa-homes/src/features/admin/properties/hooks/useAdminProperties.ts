import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchAdminProperties, createProperty, updateProperty } from "../api";

import type {
  PaginatedPropertiesResponse,
  PropertyStatus,
  CreatePropertyPayload,
  UpdatePropertyVariables,
} from "../types";

type Filters = {
  search: string;
  status: PropertyStatus | "";
  isActive: "" | "true" | "false";
};

const LIST_QUERY_KEY = ["admin", "properties"] as const;

export function useAdminProperties(
  page: number,
  limit: number,
  filters: Filters,
) {
  const queryClient = useQueryClient();

  /* ---------------- LIST ---------------- */
  const listQuery = useQuery<PaginatedPropertiesResponse>({
    queryKey: [...LIST_QUERY_KEY, page, limit, filters],
    queryFn: () =>
      fetchAdminProperties(page, limit, {
        ...(filters.search && { search: filters.search }),
        ...(filters.status && { status: filters.status }),
        ...(filters.isActive && {
          isActive: filters.isActive === "true",
        }),
      }),
    placeholderData: (prev) => prev,
  });

  /* ---------------- CREATE ---------------- */
  const createMutation = useMutation({
    mutationFn: (payload: CreatePropertyPayload) => createProperty(payload),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: LIST_QUERY_KEY });
    },
  });

  /* ---------------- INLINE UPDATE ---------------- */
  const inlineUpdateMutation = useMutation({
    mutationFn: (vars: UpdatePropertyVariables) => updateProperty(vars),

    onMutate: async ({ propertyId, payload }) => {
      await queryClient.cancelQueries({ queryKey: LIST_QUERY_KEY });

      const previous = queryClient.getQueriesData<PaginatedPropertiesResponse>({
        queryKey: LIST_QUERY_KEY,
      });

      queryClient.setQueriesData<PaginatedPropertiesResponse>(
        { queryKey: LIST_QUERY_KEY },
        (old) =>
          old
            ? {
                ...old,
                items: old.items.map((p) =>
                  p.id === propertyId ? { ...p, ...payload } : p,
                ),
              }
            : old,
      );

      return { previous };
    },

    onError: (_err, _vars, ctx) => {
      ctx?.previous.forEach(([key, data]) => {
        queryClient.setQueryData(key, data);
      });
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: LIST_QUERY_KEY });
    },
  });

  return {
    ...listQuery,

    /* create */
    createProperty: createMutation.mutate,
    isCreating: createMutation.isPending,

    /* inline toggle */
    updateProperty: inlineUpdateMutation.mutate,
    isUpdating: inlineUpdateMutation.isPending,
  };
}
