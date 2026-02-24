import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  fetchAdminUsers,
  updateUser,
  type PaginatedUsersResponse,
} from "../api";

const QUERY_KEY = ["admin", "users"] as const;

type Filters = {
  search: string;
  role: string;
  isActive: string;
};

export function useAdminUsers(page: number, limit: number, filters: Filters) {
  const queryClient = useQueryClient();

  /**
   * List users
   **/
  const usersQuery = useQuery<PaginatedUsersResponse>({
    queryKey: [...QUERY_KEY, page, limit, filters],
    queryFn: () =>
      fetchAdminUsers(page, limit, {
        ...(filters.search && { search: filters.search }),
        ...(filters.role && { role: filters.role }),
        ...(filters.isActive && { isActive: filters.isActive }),
      }),
    placeholderData: (prev) => prev,
  });

  /**
   * Optimistic update (enable / disable / role)
   **/
  const updateMutation = useMutation({
    mutationFn: updateUser,

    onMutate: async ({ userId, payload }) => {
      await queryClient.cancelQueries({ queryKey: QUERY_KEY });

      const previous = queryClient.getQueriesData<PaginatedUsersResponse>({
        queryKey: QUERY_KEY,
      });

      queryClient.setQueriesData<PaginatedUsersResponse>(
        { queryKey: QUERY_KEY },
        (old) =>
          old
            ? {
                ...old,
                items: old.items.map((u) =>
                  u.id === userId ? { ...u, ...payload } : u,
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
      queryClient.invalidateQueries({ queryKey: QUERY_KEY });
    },
  });

  return {
    ...usersQuery,
    updateUser: updateMutation.mutate,
    isUpdating: updateMutation.isPending,
  };
}
