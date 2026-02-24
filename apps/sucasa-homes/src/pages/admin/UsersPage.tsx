import { useState, useEffect } from "react";
import UsersTable from "@/features/admin/users/components/UsersTable";
import UsersFilters from "@/features/admin/users/components/UsersFilters";
import { useAdminUsers } from "@/features/admin/users/hooks/useAdminUsers";

import PageSizeSelector from "@/components/common/PageSizeSelector";
import Pagination from "@/components/common/Pagination";

import type { UserRole } from "@/configs/appConfig";

const SEARCH_DEBOUNCE_MS = 500;

type Filters = {
  search: string;
  role: UserRole | "";
  isActive: "" | "true" | "false";
};

const UsersPage = () => {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const [filters, setFilters] = useState<Filters>({
    search: "",
    role: "",
    isActive: "",
  });

  const [debouncedSearch, setDebouncedSearch] = useState(filters.search);

  const { data, isPending, isFetching, isError, updateUser, isUpdating } =
    useAdminUsers(page, pageSize, {
      search: debouncedSearch,
      role: filters.role,
      isActive: filters.isActive,
    });

  const users = data?.items ?? [];
  const pagination = data?.pagination;

  const handleFiltersChange = (next: Filters) => {
    setFilters(next);

    // role / active changes should reset page immediately
    if (next.role !== filters.role || next.isActive !== filters.isActive) {
      setPage(1);
    }
  };

  // debounced search (used for api calls)
  useEffect(() => {
    const id = setTimeout(() => {
      if (filters.search !== debouncedSearch) {
        setDebouncedSearch(filters.search);
        setPage(1);
      }
    }, SEARCH_DEBOUNCE_MS);

    return () => clearTimeout(id);
  }, [filters.search, debouncedSearch]);

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <UsersFilters {...filters} onChange={handleFiltersChange} />

        <UsersTable
          users={users}
          page={page}
          pageSize={pageSize}
          search={debouncedSearch}
          isPending={isPending}
          isFetching={isFetching}
          isError={isError}
          isUpdating={isUpdating}
          onUpdateUser={updateUser}
        />
      </div>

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
    </div>
  );
};

export default UsersPage;
