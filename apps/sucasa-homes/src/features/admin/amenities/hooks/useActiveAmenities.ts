import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/api/axios";
import { API_ENDPOINTS } from "@/configs/apiEndpoints";

interface Amenity {
  id: string;
  name: string;
  icon: string | null;
}

interface ApiResponse<T> {
  success: boolean;
  data: T;
}

export function useActiveAmenities() {
  return useQuery<Amenity[]>({
    queryKey: ["admin", "amenities", "active"],
    queryFn: async () => {
      const res = await axiosInstance.get<ApiResponse<{ items: Amenity[] }>>(
        API_ENDPOINTS.amenities.list,
        {
          params: {
            page: 1,
            limit: 1000,
            isActive: true,
          },
        },
      );

      return res.data.data.items;
    },
    placeholderData: (prev) => prev,
  });
}
