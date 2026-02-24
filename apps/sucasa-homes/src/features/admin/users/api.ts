import axiosInstance from "@/api/axios";
import { API_ENDPOINTS } from "@/configs/apiEndpoints";
import type { AdminUser, UpdateUserVariables } from "./types";

interface ApiResponse<T> {
  success: boolean;
  data: T;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface PaginatedUsersResponse {
  items: AdminUser[];
  pagination: PaginationMeta;
}

export const fetchAdminUsers = async (
  page: number,
  limit: number,
  filters: {
    search?: string;
    role?: string;
    isActive?: string;
  },
): Promise<PaginatedUsersResponse> => {
  const res = await axiosInstance.get<ApiResponse<PaginatedUsersResponse>>(
    API_ENDPOINTS.users.list,
    {
      params: {
        page,
        limit,
        ...filters,
      },
    },
  );

  return res.data.data;
};

export const updateUser = async (
  variables: UpdateUserVariables,
): Promise<void> => {
  const { userId, payload } = variables;
  await axiosInstance.patch(API_ENDPOINTS.users.updateById(userId), payload);
};
