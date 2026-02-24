import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import * as api from "./api";
import type { Booking } from "./types";
import { useAuthStore } from "@/stores/authStore";

export const useBookings = (enabled = true) => {
  const isAuthenticated = useAuthStore((s) => !!s.accessToken && !!s.user);
  return useQuery<Booking[], Error>({
    queryKey: ["bookings"],
    queryFn: async () => api.listBookings(),
    enabled: enabled && isAuthenticated,
    retry: false,
  });
};

export const useBooking = (id?: string, enabled = true) => {
  return useQuery<Booking, Error>({
    queryKey: ["bookings", id],
    queryFn: async () => {
      if (!id) throw new Error("Missing booking id");
      return api.getBooking(id);
    },
    enabled: Boolean(id) && enabled,
    retry: false,
  });
};

export const useCreateBooking = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (payload: {
      spaceId: string;
      from: string;
      to: string;
      totalPrice: number;
    }) => {
      return api.createBooking(payload);
    },
    onSuccess: () => {
      // refresh bookings list
      queryClient.invalidateQueries({ queryKey: ["bookings"] });
      // optionally refresh other queries (spaces availability etc.)
    },
  });
};
