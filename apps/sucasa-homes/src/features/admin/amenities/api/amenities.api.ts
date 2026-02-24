import axiosInstance from "@/api/axios";
import { API_ENDPOINTS } from "@/configs/apiEndpoints";

import type {
  PaginatedAmenitiesResponse,
  CreateAmenityPayload,
  UpdateAmenityVariables,
  Amenity,
} from "../types";

interface ApiResponse<T> {
  success: boolean;
  data: T;
}

/* ---------------- LIST ---------------- */
export const fetchAdminAmenities = async (
  page: number,
  limit: number,
  filters: {
    search?: string;
    isActive?: boolean;
  },
): Promise<PaginatedAmenitiesResponse> => {
  const res = await axiosInstance.get<ApiResponse<PaginatedAmenitiesResponse>>(
    API_ENDPOINTS.amenities.list,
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

/* ---------------- CREATE ---------------- */
export const createAmenity = async (
  payload: CreateAmenityPayload,
): Promise<Amenity> => {
  const res = await axiosInstance.post<ApiResponse<Amenity>>(
    API_ENDPOINTS.amenities.create,
    payload,
  );

  return res.data.data;
};

/* ---------------- UPDATE ---------------- */
export const updateAmenity = async ({
  amenityId,
  payload,
}: UpdateAmenityVariables): Promise<Amenity> => {
  const res = await axiosInstance.put<ApiResponse<Amenity>>(
    API_ENDPOINTS.amenities.updateById(amenityId),
    payload,
  );

  return res.data.data;
};

/* ---------------- GET BY ID ---------------- */
export const fetchAmenityById = async (amenityId: string): Promise<Amenity> => {
  const res = await axiosInstance.get<ApiResponse<Amenity>>(
    API_ENDPOINTS.amenities.byId(amenityId),
  );

  return res.data.data;
};
