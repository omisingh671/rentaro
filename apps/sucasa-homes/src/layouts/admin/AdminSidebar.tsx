import { NavLink, useNavigate } from "react-router-dom";
import {
  FiGrid,
  FiUsers,
  FiHome,
  FiCalendar,
  FiSettings,
  FiLogOut,
  FiX,
  FiLayers,
} from "react-icons/fi";
import { ADMIN_ROUTES, adminPath } from "@/configs/routePathsAdmin";
import AdminUserDropdown from "./AdminUserDropdown";

interface AdminSidebarProps {
  admin: {
    name: string;
    email: string;
    roleLabel?: string;
  };
  isOpen: boolean;
  onClose: () => void;
  onLogout: () => void;
}

const navBase =
  "flex items-center gap-3 rounded-md px-4 py-3 text-base font-medium transition-colors";
const navActive = "bg-[#3f4270] text-white";
const navInactive = "text-[#c7c9f1] hover:bg-[#3f4270]";

export default function AdminSidebar({
  admin,
  isOpen,
  onClose,
  onLogout,
}: AdminSidebarProps) {
  const navigate = useNavigate();

  const initials = admin.name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const closeAndNavigate = (path: string) => {
    navigate(path);
    onClose();
  };

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 md:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed z-50 flex h-screen w-64 flex-col bg-[#33365b] text-white transition-transform md:static md:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="shrink-0 border-b border-[#45497a] px-5 py-4 flex justify-between">
          <div>
            <h1 className="text-lg text-indigo-100 font-semibold">
              Admin Panel
            </h1>
            <p className="text-xs text-[#a9acd9]">Sucasa Homes</p>
          </div>
          <button
            onClick={onClose}
            className="rounded-md p-2 text-[#c7c9f1] hover:bg-[#3f4270] md:hidden"
          >
            <FiX size={18} />
          </button>
        </div>

        {/* Admin Card */}
        <div className="px-3 py-4">
          <div className="rounded-lg bg-[#4d5075] p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-400 text-sm font-semibold text-black">
                {initials}
              </div>
              <div>
                <p className="text-sm font-semibold">{admin.name}</p>
                <p className="text-xs text-[#c7c9f1]">
                  {admin.roleLabel ?? "Property Manager"}
                </p>
              </div>
            </div>
            <p className="mt-3 truncate text-xs text-[#a9acd9]">
              {admin.email}
            </p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-3 space-y-2">
          <NavLink
            to={adminPath(ADMIN_ROUTES.DASHBOARD)}
            className={({ isActive }) =>
              `${navBase} ${isActive ? navActive : navInactive}`
            }
          >
            <FiGrid /> Dashboard
          </NavLink>

          <NavLink
            to={adminPath(ADMIN_ROUTES.USERS)}
            className={({ isActive }) =>
              `${navBase} ${isActive ? navActive : navInactive}`
            }
          >
            <FiUsers /> Users
          </NavLink>

          <NavLink
            to={adminPath(ADMIN_ROUTES.PROPERTIES)}
            className={({ isActive }) =>
              `${navBase} ${isActive ? navActive : navInactive}`
            }
          >
            <FiHome /> Properties
          </NavLink>

          <NavLink
            to={adminPath(
              ADMIN_ROUTES.INVENTORY,
              ADMIN_ROUTES.INVENTORY_CHILDREN.AMENITIES,
            )}
            className={({ isActive }) =>
              `${navBase} ${isActive ? navActive : navInactive}`
            }
          >
            <FiLayers /> Amenities
          </NavLink>

          <NavLink
            to={adminPath(ADMIN_ROUTES.BOOKINGS)}
            className={({ isActive }) =>
              `${navBase} ${isActive ? navActive : navInactive}`
            }
          >
            <FiCalendar /> Bookings
          </NavLink>

          <NavLink
            to={adminPath(ADMIN_ROUTES.SETTINGS)}
            className={({ isActive }) =>
              `${navBase} ${isActive ? navActive : navInactive}`
            }
          >
            <FiSettings /> Settings
          </NavLink>
        </nav>

        {/* Footer */}
        <div className="border-t border-[#45497a] px-3 py-4">
          <AdminUserDropdown
            name={admin.name}
            initials={initials}
            onViewProfile={() =>
              closeAndNavigate(adminPath(ADMIN_ROUTES.PROFILE))
            }
            onChangePassword={() =>
              closeAndNavigate(adminPath(ADMIN_ROUTES.CHANGE_PASSWORD))
            }
          />

          <button
            onClick={onLogout}
            className="mt-4 flex w-full items-center gap-2 px-3 text-base text-[#c7c9f1] hover:text-rose-200"
          >
            <FiLogOut /> Logout
          </button>
        </div>
      </aside>
    </>
  );
}
