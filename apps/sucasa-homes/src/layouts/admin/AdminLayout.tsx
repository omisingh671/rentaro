import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import AdminSidebar from "./AdminSidebar";
import AdminHeader from "./AdminHeader";
import { useAuthStore } from "@/stores/authStore";
import { useLogout } from "@/features/auth/hooks";
import { ADMIN_ROUTES } from "@/configs/routePathsAdmin";

function getAdminPageMeta(pathname: string) {
  if (pathname.includes(ADMIN_ROUTES.DASHBOARD))
    return { title: "Welcome Back", subtitle: "Admin dashboard" };

  if (pathname.includes(ADMIN_ROUTES.PROFILE))
    return { title: "My Profile", subtitle: "Manage personal information" };

  if (pathname.includes(ADMIN_ROUTES.CHANGE_PASSWORD))
    return { title: "Change Password", subtitle: "Update security" };

  if (pathname.includes(ADMIN_ROUTES.USERS))
    return { title: "Users", subtitle: "Manage platform users" };

  if (pathname.includes(ADMIN_ROUTES.PROPERTIES))
    return { title: "Properties", subtitle: "Manage properties" };

  /* Inventory Children (Specific First) */
  if (pathname.includes(ADMIN_ROUTES.INVENTORY_CHILDREN.AMENITIES))
    return {
      title: "Amenities",
      subtitle: "Manage global amenity catalog",
    };

  if (pathname.includes(ADMIN_ROUTES.INVENTORY_CHILDREN.SPACES))
    return {
      title: "Spaces",
      subtitle: "Manage units and rooms",
    };

  if (pathname.includes(ADMIN_ROUTES.INVENTORY_CHILDREN.AVAILABILITY))
    return {
      title: "Availability",
      subtitle: "Control availability schedules",
    };

  if (pathname.includes(ADMIN_ROUTES.INVENTORY_CHILDREN.PRICING))
    return {
      title: "Pricing",
      subtitle: "Manage pricing rules",
    };

  /* Generic Inventory */
  if (pathname.includes(ADMIN_ROUTES.INVENTORY))
    return { title: "Inventory", subtitle: "Manage inventory" };

  if (pathname.includes(ADMIN_ROUTES.BOOKINGS))
    return { title: "Bookings", subtitle: "Reservations overview" };

  if (pathname.includes(ADMIN_ROUTES.SETTINGS))
    return { title: "Settings", subtitle: "Platform preferences" };

  return { title: "Admin", subtitle: "Administration panel" };
}

export default function AdminLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const user = useAuthStore((s) => s.user);
  const logout = useLogout();

  const admin = {
    name: user?.fullName ?? "System Admin",
    email: user?.email ?? "",
    roleLabel: "Property Manager",
  };

  const handleLogout = () => {
    logout.mutate(undefined, {
      onSuccess: () => navigate("/login", { replace: true }),
    });
  };

  const { title, subtitle } = getAdminPageMeta(location.pathname);

  return (
    <div className="flex h-screen bg-slate-100">
      <AdminSidebar
        admin={admin}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onLogout={handleLogout}
      />

      <div className="flex flex-1 flex-col">
        <AdminHeader
          title={title}
          subtitle={subtitle}
          onMenuClick={() => setSidebarOpen(true)}
        />

        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
