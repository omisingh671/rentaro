export type Amenity = {
  id: string;
  name: string;
  icon: string | null;
  isActive: boolean;
  createdAt: string;
};

export type PaginatedAmenitiesResponse = {
  items: Amenity[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};

export type CreateAmenityPayload = {
  name: string;
  icon?: string;
};

export type UpdateAmenityPayload = {
  name?: string;
  icon?: string;
  isActive?: boolean;
};

export type UpdateAmenityVariables = {
  amenityId: string;
  payload: UpdateAmenityPayload;
};
