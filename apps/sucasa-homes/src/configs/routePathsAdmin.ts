export const ADMIN_ROUTES = {
  ROOT: "/admin",

  DASHBOARD: "dashboard",
  USERS: "users",

  PROPERTIES: "properties",
  PROPERTIES_CREATE: "properties/create",
  PROPERTY_EDIT: (id: string) => `properties/${id}/edit`,

  INVENTORY: "inventory",
  INVENTORY_CHILDREN: {
    SPACES: "spaces",
    AVAILABILITY: "availability",
    PRICING: "pricing",
    AMENITIES: "amenities",
  },

  BOOKINGS: "bookings",
  SETTINGS: "settings",

  PROFILE: "profile",
  CHANGE_PASSWORD: "change-password",
} as const;

/**
 * Build absolute admin URLs (navigation only)
 */
export const adminPath = (...segments: string[]) =>
  `${ADMIN_ROUTES.ROOT}/${segments.join("/")}`;
