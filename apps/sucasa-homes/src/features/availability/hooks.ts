/**
 * - useCheckAvailability: queries the list of spaces for availability check
 **/

import { useMutation } from "@tanstack/react-query";
import * as api from "./api";
import type {
  CheckAvailabilityPayload,
  CheckAvailabilityResponse,
} from "./types";

export const useCheckAvailability = () => {
  return useMutation<
    CheckAvailabilityResponse,
    Error,
    CheckAvailabilityPayload
  >({
    mutationFn: async (payload) => api.checkAvailability(payload),
    retry: false,
  });
};
