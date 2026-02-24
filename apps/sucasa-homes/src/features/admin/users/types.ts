import { type UserRole } from "@/configs/appConfig";

export type AdminUser = {
  id: string;
  fullName: string;
  email: string;
  role: UserRole;

  countryCode: string | null;
  contactNumber: string | null;

  isActive: boolean;

  createdAt: string;
  updatedAt: string;
};

export interface UpdateUserPayload {
  role?: UserRole;
  isActive?: boolean;
}

export interface UpdateUserVariables {
  userId: string;
  payload: UpdateUserPayload;
}
