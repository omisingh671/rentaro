import axiosInstance from "@/api/axios";
import { API_ENDPOINTS } from "@/configs/apiEndpoints";
import type {
  PaginatedPropertiesResponse,
  UpdatePropertyVariables,
  CreatePropertyPayload,
  AdminProperty,
} from "./types";

interface ApiResponse<T> {
  success: boolean;
  data: T;
}

export const fetchAdminProperties = async (
  page: number,
  limit: number,
  filters: {
    search?: string;
    status?: string;
    isActive?: boolean;
  },
): Promise<PaginatedPropertiesResponse> => {
  const res = await axiosInstance.get<ApiResponse<PaginatedPropertiesResponse>>(
    API_ENDPOINTS.properties.list,
    {
      params: { page, limit, ...filters },
    },
  );

  return res.data.data;
};

export const createProperty = async (
  payload: CreatePropertyPayload,
): Promise<void> => {
  await axiosInstance.post(API_ENDPOINTS.properties.create, payload);
};

export const updateProperty = async (
  variables: UpdatePropertyVariables,
): Promise<void> => {
  const { propertyId, payload } = variables;

  await axiosInstance.put(
    API_ENDPOINTS.properties.updateById(propertyId),
    payload,
  );
};

export const fetchPropertyById = async (
  propertyId: string,
): Promise<AdminProperty> => {
  const res = await axiosInstance.get<ApiResponse<AdminProperty>>(
    API_ENDPOINTS.properties.byId(propertyId),
  );

  return res.data.data;
};
