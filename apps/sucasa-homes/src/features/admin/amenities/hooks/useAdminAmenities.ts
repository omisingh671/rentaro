import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  fetchAdminAmenities,
  createAmenity,
  updateAmenity,
} from "../api/amenities.api";

import type {
  PaginatedAmenitiesResponse,
  CreateAmenityPayload,
  UpdateAmenityVariables,
} from "../types";

type Filters = {
  search: string;
  isActive: "" | "true" | "false";
};

const LIST_QUERY_KEY = ["admin", "amenities"] as const;

export function useAdminAmenities(
  page: number,
  limit: number,
  filters: Filters,
) {
  const queryClient = useQueryClient();

  const currentQueryKey = [...LIST_QUERY_KEY, page, limit, filters] as const;

  /* ---------------- LIST ---------------- */
  const listQuery = useQuery<PaginatedAmenitiesResponse>({
    queryKey: currentQueryKey,
    queryFn: () =>
      fetchAdminAmenities(page, limit, {
        ...(filters.search && { search: filters.search }),
        ...(filters.isActive && {
          isActive: filters.isActive === "true",
        }),
      }),
    placeholderData: (prev) => prev,
  });

  /* ---------------- CREATE ---------------- */
  const createMutation = useMutation({
    mutationFn: (payload: CreateAmenityPayload) => createAmenity(payload),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: LIST_QUERY_KEY });
    },
  });

  /* ---------------- INLINE UPDATE (Toggle etc.) ---------------- */
  const inlineUpdateMutation = useMutation({
    mutationFn: (vars: UpdateAmenityVariables) => updateAmenity(vars),

    onMutate: async ({ amenityId, payload }) => {
      // Cancel only the current query (not all amenities queries)
      await queryClient.cancelQueries({ queryKey: currentQueryKey });

      const previous =
        queryClient.getQueryData<PaginatedAmenitiesResponse>(currentQueryKey);

      // Optimistic update only on active query
      if (previous) {
        queryClient.setQueryData<PaginatedAmenitiesResponse>(currentQueryKey, {
          ...previous,
          items: previous.items.map((a) =>
            a.id === amenityId ? { ...a, ...payload } : a,
          ),
        });
      }

      return { previous };
    },

    onError: (_err, _vars, ctx) => {
      if (ctx?.previous) {
        queryClient.setQueryData(currentQueryKey, ctx.previous);
      }
    },

    onSettled: () => {
      // Always refetch active query after mutation
      queryClient.invalidateQueries({ queryKey: currentQueryKey });

      // Also invalidate base key to sync other pages if needed
      queryClient.invalidateQueries({ queryKey: LIST_QUERY_KEY });
    },
  });

  return {
    ...listQuery,

    /* create */
    createAmenity: createMutation.mutate,
    isCreating: createMutation.isPending,

    /* inline update */
    updateAmenity: inlineUpdateMutation.mutate,
    isUpdating: inlineUpdateMutation.isPending,
  };
}
