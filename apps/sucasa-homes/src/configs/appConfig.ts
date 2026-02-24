// Basic app meta
export const APP_NAME = "Booking App";
export const SUPPORT_EMAIL = "support@sucasahomes.com";
export const SUPPORT_PHONE = "+91 8099480994";
export const SUPPORT_PHONE_WA = SUPPORT_PHONE.replace(/\D/g, "");

// User Roles
export const USER_ROLES = ["ADMIN", "MANAGER", "STAFF", "GUEST"] as const;
export type UserRole = (typeof USER_ROLES)[number];

// Auth / tokens
export const TOKEN_TYPE = "Bearer";
export const REQUEST_HEADER_AUTH_KEY = "Authorization";
export const APP_HEADER_CLIENT_NAME_KEY = "X-APP-NAME";

// Storage keys
export const TOKEN_NAME_IN_STORAGE = "token";
export const REFRESH_TOKEN_NAME_IN_STORAGE = "refreshToken";

// API route prefixes
export const API_PREFIX = "/api/v1";

// API base URL (centralised here)
export const API_BASE_URL: string =
  (import.meta.env.VITE_API_BASE as string | undefined) ??
  "http://localhost:4000";

// Axios / HTTP behaviour flags
export const AXIOS_WITH_CREDENTIALS = true;
