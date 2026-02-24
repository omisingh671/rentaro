export type PropertyStatus = "ACTIVE" | "INACTIVE" | "MAINTENANCE";

export type AdminProperty = {
  id: string;
  name: string;
  address: string;
  city: string;
  state: string;
  status: PropertyStatus;
  amenityIds?: string[];
  isActive: boolean;
  createdAt: string;
};

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface PaginatedPropertiesResponse {
  items: AdminProperty[];
  pagination: PaginationMeta;
}

export interface CreatePropertyPayload {
  name: string;
  address: string;
  city: string;
  state: string;
  status?: PropertyStatus;
  amenityIds?: string[];
}

export interface UpdatePropertyPayload {
  name?: string;
  address?: string;
  city?: string;
  state?: string;
  status?: PropertyStatus;
  amenityIds?: string[];
  isActive?: boolean;
}

export interface UpdatePropertyVariables {
  propertyId: string;
  payload: UpdatePropertyPayload;
}
