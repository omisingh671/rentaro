import { useState, useEffect } from "react";

import Button from "@/components/ui/Button";

import AmenitiesTable from "@/features/admin/amenities/components/AmenitiesTable";
import AmenitiesFilters from "@/features/admin/amenities/components/AmenitiesFilters";
import AmenityForm from "@/features/admin/amenities/components/AmenityForm/AmenityForm";

import PageSizeSelector from "@/components/common/PageSizeSelector";
import Pagination from "@/components/common/Pagination";

import { useAdminAmenities } from "@/features/admin/amenities/hooks/useAdminAmenities";
import type { Amenity } from "@/features/admin/amenities/types";

const SEARCH_DEBOUNCE_MS = 500;

type Filters = {
  search: string;
  isActive: "" | "true" | "false";
};

export default function AmenitiesPage() {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const [filters, setFilters] = useState<Filters>({
    search: "",
    isActive: "",
  });

  const [debouncedSearch, setDebouncedSearch] = useState(filters.search);

  const [modalState, setModalState] = useState<
    { type: "create" } | { type: "edit"; amenity: Amenity } | null
  >(null);

  const {
    data,
    isPending,
    isFetching,
    createAmenity,
    updateAmenity,
    isCreating,
    isUpdating,
  } = useAdminAmenities(page, pageSize, {
    search: debouncedSearch,
    isActive: filters.isActive,
  });

  const items = data?.items ?? [];
  const pagination = data?.pagination;

  // 🔹 Filters handler — reset page ONLY when non-search filter changes
  const handleFiltersChange = (next: Filters) => {
    setFilters(next);

    if (next.isActive !== filters.isActive) {
      setPage(1);
    }
  };

  // 🔹 Debounced search effect
  useEffect(() => {
    const id = setTimeout(() => {
      if (filters.search !== debouncedSearch) {
        setDebouncedSearch(filters.search);
        setPage(1);
      }
    }, SEARCH_DEBOUNCE_MS);

    return () => clearTimeout(id);
  }, [filters.search, debouncedSearch]);

  const handleCreate = (values: { name: string; icon?: string }) => {
    createAmenity(values);
    setModalState(null);
  };

  const handleEdit = (amenity: Amenity) => {
    setModalState({ type: "edit", amenity });
  };

  const handleUpdate = (values: { name?: string; icon?: string }) => {
    if (modalState?.type !== "edit") return;

    updateAmenity({
      amenityId: modalState.amenity.id,
      payload: values,
    });

    setModalState(null);
  };

  const handleToggle = (args: {
    amenityId: string;
    payload: { isActive?: boolean };
  }) => {
    updateAmenity(args);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col-reverse lg:flex-row justify-between gap-4">
        <AmenitiesFilters
          search={filters.search}
          isActive={filters.isActive}
          onChange={handleFiltersChange}
        />

        <Button onClick={() => setModalState({ type: "create" })}>
          + Create Amenity
        </Button>
      </div>

      {/* Table */}
      <AmenitiesTable
        items={items}
        page={page}
        pageSize={pageSize}
        search={debouncedSearch}
        isPending={isPending}
        isFetching={isFetching}
        isUpdating={isUpdating}
        onUpdate={handleToggle}
        onEdit={handleEdit}
      />

      <div className="flex items-center justify-between">
        <PageSizeSelector
          value={pageSize}
          onChange={(next) => {
            setPageSize(next);
            setPage(1);
          }}
        />

        {pagination && pagination.totalPages > 1 && (
          <Pagination
            page={pagination.page}
            totalPages={pagination.totalPages}
            onPageChange={setPage}
          />
        )}
      </div>

      {/* Modal */}
      {modalState && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="w-full max-w-md rounded-lg bg-white p-6">
            <h2 className="mb-4 text-lg font-semibold">
              {modalState.type === "create" ? "Create Amenity" : "Edit Amenity"}
            </h2>

            <AmenityForm
              defaultValues={
                modalState.type === "edit"
                  ? {
                      name: modalState.amenity.name,
                      icon: modalState.amenity.icon ?? undefined,
                    }
                  : undefined
              }
              onSubmit={
                modalState.type === "create" ? handleCreate : handleUpdate
              }
              isSubmitting={isCreating || isUpdating}
            />

            <div className="mt-4 text-right">
              <Button variant="dark" onClick={() => setModalState(null)}>
                Cancel
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
