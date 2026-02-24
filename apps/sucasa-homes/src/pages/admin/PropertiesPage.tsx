import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import Button from "@/components/ui/Button";

import { ADMIN_ROUTES, adminPath } from "@/configs/routePathsAdmin";

import { useAdminProperties } from "@/features/admin/properties/hooks/useAdminProperties";
import PropertiesTable from "@/features/admin/properties/components/PropertiesTable";
import PropertiesFilters from "@/features/admin/properties/components/PropertiesFilters";

import Pagination from "@/components/common/Pagination";
import PageSizeSelector from "@/components/common/PageSizeSelector";

import type { PropertyStatus } from "@/features/admin/properties/types";

const SEARCH_DEBOUNCE_MS = 500;

export default function PropertiesPage() {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const [filters, setFilters] = useState<{
    search: string;
    status: PropertyStatus | "";
    isActive: "" | "true" | "false";
  }>({
    search: "",
    status: "",
    isActive: "",
  });

  const [debouncedSearch, setDebouncedSearch] = useState(filters.search);

  /* Debounced search */
  useEffect(() => {
    const id = setTimeout(() => {
      if (filters.search !== debouncedSearch) {
        setDebouncedSearch(filters.search);
        setPage(1);
      }
    }, SEARCH_DEBOUNCE_MS);

    return () => clearTimeout(id);
  }, [filters.search, debouncedSearch]);

  const handleFiltersChange = (next: {
    search: string;
    status: PropertyStatus | "";
    isActive: "" | "true" | "false";
  }) => {
    setFilters(next);

    // reset page on non-search filter changes
    if (next.status !== filters.status || next.isActive !== filters.isActive) {
      setPage(1);
    }
  };

  const { data, isPending, isFetching, isError, updateProperty, isUpdating } =
    useAdminProperties(page, pageSize, {
      search: debouncedSearch,
      status: filters.status,
      isActive: filters.isActive,
    });

  if (isError) {
    return (
      <div className="rounded border border-rose-300 bg-rose-50 p-4 text-rose-700">
        Failed to load properties
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-col-reverse lg:flex-row justify-between gap-4">
        <PropertiesFilters {...filters} onChange={handleFiltersChange} />

        <div className="">
          <Link to={adminPath(ADMIN_ROUTES.PROPERTIES, "create")}>
            <Button>Create Property</Button>
          </Link>
        </div>
      </div>

      {/* Table */}
      <PropertiesTable
        search={debouncedSearch}
        items={data?.items ?? []}
        page={page}
        pageSize={pageSize}
        isPending={isPending}
        isFetching={isFetching}
        isUpdating={isUpdating}
        onUpdate={updateProperty}
      />

      {/* Pagination */}
      {data?.pagination && data.pagination.totalPages > 1 && (
        <div className="flex items-center justify-between">
          <PageSizeSelector
            value={pageSize}
            onChange={(next) => {
              setPageSize(next);
              setPage(1);
            }}
          />

          <Pagination
            page={data.pagination.page}
            totalPages={data.pagination.totalPages}
            onPageChange={setPage}
          />
        </div>
      )}
    </div>
  );
}
