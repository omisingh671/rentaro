import axiosInstance from "@/api/axios";
import type { Booking } from "./types";

export const listBookings = async (): Promise<Booking[]> => {
  const res = await axiosInstance.get("/bookings");
  return res.data?.data ?? [];
};

export const createBooking = async (payload: {
  spaceId: string;
  from: string;
  to: string;
  totalPrice: number;
}): Promise<Booking> => {
  const res = await axiosInstance.post("/bookings", payload);
  return res.data?.data;
};

export const getBooking = async (id: string): Promise<Booking> => {
  const res = await axiosInstance.get(`/bookings/${id}`);
  return res.data?.data;
};
