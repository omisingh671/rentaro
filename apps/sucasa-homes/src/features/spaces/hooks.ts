/**
 * - useSpaces: queries the list of spaces
 * - useSpace: queries a single space by id
 **/

import { useQuery } from "@tanstack/react-query";
import * as api from "./api";
import type { Space } from "./types";

export const useSpaces = (enabled = true) => {
  return useQuery<Space[], Error>({
    queryKey: ["spaces"],
    queryFn: async () => {
      return api.listSpaces();
    },
    enabled,
    retry: false,
  });
};

export const useSpace = (id?: string, enabled = true) => {
  return useQuery<Space, Error>({
    queryKey: ["spaces", id],
    queryFn: async () => {
      if (!id) throw new Error("Missing space id");
      return api.getSpace(id);
    },
    enabled: Boolean(id) && enabled,
    retry: false,
  });
};
