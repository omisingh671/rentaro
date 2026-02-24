/**
 * API Endpoints
 * ------------------------------------------------------------------------
 * Axios baseURL already includes: `${API_BASE_URL}${API_PREFIX}` → /api/v1
 * ------------------------------------------------------------------------
 */

export const API_ENDPOINTS = {
  auth: {
    login: "/auth/login",
    register: "/auth/register",
    logout: "/auth/logout",
    refreshToken: "/auth/refresh",
    me: "/auth/me",

    /**
     * Password recovery
     */
    forgotPassword: "/auth/forgot-password",
    resetPassword: "/auth/reset-password",
    changePassword: "/auth/change-password",
  },

  users: {
    /**
     * Self (authenticated user)
     */
    me: "/users/me",
    updateMe: "/users/me",

    /**
     * Admin-only routes
     */
    list: "/users",
    create: "/users",
    updateById: (userId: string) => `/users/${userId}`,
    updatePhoneById: (userId: string) => `/users/${userId}/phone`,
    deleteById: (userId: string) => `/users/${userId}`,
  },

  properties: {
    list: "/properties",
    create: "/properties",
    byId: (propertyId: string) => `/properties/${propertyId}`,
    updateById: (propertyId: string) => `/properties/${propertyId}`,
  },

  amenities: {
    list: "/amenities",
    create: "/amenities",
    byId: (amenityId: string) => `/amenities/${amenityId}`,
    updateById: (amenityId: string) => `/amenities/${amenityId}`,
  },
} as const;
