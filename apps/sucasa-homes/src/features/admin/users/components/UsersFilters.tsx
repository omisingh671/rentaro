import type { UserRole } from "@/configs/appConfig";
import { USER_ROLES } from "@/configs/appConfig";

import Button from "@/components/ui/Button";
import { HiXMark, HiChevronDown } from "react-icons/hi2";

type Props = {
  search: string;
  role: UserRole | "";
  isActive: "" | "true" | "false";
  onChange: (next: {
    search: string;
    role: UserRole | "";
    isActive: "" | "true" | "false";
  }) => void;
};

export default function UsersFilters({
  search,
  role,
  isActive,
  onChange,
}: Props) {
  const hasFilters = !!search || !!role || !!isActive;

  const clearFilters = () => {
    onChange({ search: "", role: "", isActive: "" });
  };

  const controlBase =
    "relative py-1 rounded-md text-sm bg-white text-slate-700 transition border border-slate-300 focus-within:ring-2 focus-within:ring-slate-300";

  return (
    <div className="flex flex-wrap items-center gap-3">
      {/* Search */}
      <div className={controlBase}>
        <input
          type="text"
          placeholder="Search name or email"
          value={search}
          onChange={(e) => onChange({ search: e.target.value, role, isActive })}
          className={`h-8 w-64 px-3 outline-none`}
        />
      </div>

      {/* Role select */}
      <div className={`${controlBase} w-40`}>
        <select
          value={role}
          onChange={(e) =>
            onChange({
              search,
              role: e.target.value as UserRole | "",
              isActive,
            })
          }
          className="appearance-none h-8 w-full bg-transparent text-sm outline-none cursor-pointer px-2"
        >
          <option value="">All roles</option>
          {USER_ROLES.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>

        <HiChevronDown className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
      </div>

      {/* Status select */}
      <div className={`${controlBase} w-40`}>
        <select
          value={isActive}
          onChange={(e) =>
            onChange({
              search,
              role,
              isActive: e.target.value as "" | "true" | "false",
            })
          }
          className="appearance-none h-8 w-full bg-transparent text-sm outline-none cursor-pointer px-2"
        >
          <option value="">All statuses</option>
          <option value="true">Active</option>
          <option value="false">Inactive</option>
        </select>

        <HiChevronDown className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
      </div>

      {hasFilters && (
        <Button
          onClick={clearFilters}
          variant="dark"
          icon={<HiXMark className="h-4 w-4" />}
          className="h-[42px]"
        >
          Clear
        </Button>
      )}
    </div>
  );
}
