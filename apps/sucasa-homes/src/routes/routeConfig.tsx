import { lazy } from "react";
import type { RouteObject } from "react-router-dom";

import RouteError from "@/components/RouteError";
import { ROUTES } from "@/configs/routePaths";
import { ADMIN_ROUTES } from "@/configs/routePathsAdmin";

import UserLayout from "@/layouts/UserLayout";
import AdminLayout from "@/layouts/admin/AdminLayout";
import AuthLayout from "@/layouts/AuthLayout";

import { RequireAuth, RequireRole, RequireGuest } from "./protected";

/* Auth (guest-only) */
const LoginPage = lazy(() => import("@/pages/guest/LoginPage"));
const RegisterPage = lazy(() => import("@/pages/guest/RegisterPage"));
const ForgotPasswordPage = lazy(
  () => import("@/pages/guest/ForgotPasswordPage"),
);
const ResetPasswordPage = lazy(() => import("@/pages/guest/ResetPasswordPage"));

/* Guest */
const HomePage = lazy(() => import("@/pages/guest/HomePage"));
const ApartmentsPage = lazy(() => import("@/pages/guest/ApartmentsPage"));
const RoomsTariffsPage = lazy(() => import("@/pages/guest/RoomsTariffsPage"));
const AmenitiesPage = lazy(() => import("@/pages/guest/AmenitiesPage"));
const GalleryPage = lazy(() => import("@/pages/guest/GalleryPage"));
const LocationPage = lazy(() => import("@/pages/guest/LocationPage"));
const LongStaysPage = lazy(() => import("@/pages/guest/LongStaysPage"));
const FaqPage = lazy(() => import("@/pages/guest/FaqPage"));
const ContactPage = lazy(() => import("@/pages/guest/ContactPage"));

const SpacesListPage = lazy(() => import("@/pages/guest/SpacesListPage"));
const SpaceDetailPage = lazy(() => import("@/pages/guest/SpaceDetailPage"));
const AvailabilityResultPage = lazy(
  () => import("@/pages/guest/AvailabilityResultPage"),
);

const BookingsPage = lazy(() => import("@/pages/guest/BookingsPage"));
const AccountPage = lazy(() => import("@/pages/guest/account/AccountPage"));

/* Shared profile pages (guest + admin) */
const ProfilePage = lazy(() => import("@/pages/profile/ProfilePage"));
const ChangePasswordPage = lazy(
  () => import("@/pages/profile/ChangePasswordPage"),
);

/* Static */
const PrivacyPage = lazy(() => import("@/pages/PrivacyPage"));
const TermsPage = lazy(() => import("@/pages/TermsPage"));

/* Admin */
const AdminDashboardPage = lazy(() => import("@/pages/admin/DashboardPage"));

const AdminUsersPage = lazy(() => import("@/pages/admin/UsersPage"));
const AdminPropertiesPage = lazy(() => import("@/pages/admin/PropertiesPage"));
const AdminCreatePropertyPage = lazy(
  () => import("@/pages/admin/CreatePropertyPage"),
);
const AdminEditPropertyPage = lazy(
  () => import("@/pages/admin/EditPropertyPage"),
);
const AdminAmenitiesPage = lazy(() => import("@/pages/admin/AmenitiesPage"));

const AdminSpacesPage = lazy(() => import("@/pages/admin/SpacesPage"));
const AdminAvailabilityPage = lazy(
  () => import("@/pages/admin/AvailabilityPage"),
);
const AdminPricingPage = lazy(() => import("@/pages/admin/PricingPage"));
const AdminBookingsPage = lazy(() => import("@/pages/admin/BookingsPage"));
const AdminSettingsPage = lazy(() => import("@/pages/admin/SettingsPage"));

const routes: RouteObject[] = [
  /* ---------- AUTH ROUTES ---------- */
  {
    element: <RequireGuest />,
    errorElement: <RouteError />,
    children: [
      {
        element: <AuthLayout />,
        children: [
          { path: ROUTES.LOGIN, element: <LoginPage /> },
          { path: ROUTES.REGISTER, element: <RegisterPage /> },
          { path: ROUTES.FORGOT_PASSWORD, element: <ForgotPasswordPage /> },
          { path: ROUTES.RESET_PASSWORD(), element: <ResetPasswordPage /> },
        ],
      },
    ],
  },

  /* ---------- PUBLIC / USER ROUTES ---------- */
  {
    path: ROUTES.HOME,
    element: <UserLayout />,
    errorElement: <RouteError />,
    children: [
      { index: true, element: <HomePage /> },

      { path: ROUTES.APARTMENTS, element: <ApartmentsPage /> },
      { path: ROUTES.ROOMS_TARIFFS, element: <RoomsTariffsPage /> },
      { path: ROUTES.AMENITIES, element: <AmenitiesPage /> },
      { path: ROUTES.GALLERY, element: <GalleryPage /> },
      { path: ROUTES.LOCATION, element: <LocationPage /> },
      { path: ROUTES.LONG_STAYS, element: <LongStaysPage /> },
      { path: ROUTES.FAQ, element: <FaqPage /> },
      { path: ROUTES.CONTACT, element: <ContactPage /> },

      { path: ROUTES.SPACES, element: <SpacesListPage /> },
      { path: ROUTES.SPACE_DETAIL(), element: <SpaceDetailPage /> },
      { path: ROUTES.AVAILABILITY_RESULT, element: <AvailabilityResultPage /> },

      {
        element: <RequireAuth />,
        children: [
          { path: ROUTES.ACCOUNT, element: <AccountPage /> },
          { path: ROUTES.BOOKINGS, element: <BookingsPage /> },
        ],
      },

      { path: ROUTES.PRIVACY, element: <PrivacyPage /> },
      { path: ROUTES.TERMS, element: <TermsPage /> },
    ],
  },

  /* ---------- ADMIN ROUTES ---------- */
  {
    path: ADMIN_ROUTES.ROOT,
    errorElement: <RouteError />,
    children: [
      {
        element: <RequireAuth />,
        children: [
          {
            element: <RequireRole roles={["ADMIN", "STAFF"]} />,
            children: [
              {
                element: <AdminLayout />,
                children: [
                  { index: true, element: <AdminDashboardPage /> },
                  {
                    path: ADMIN_ROUTES.DASHBOARD,
                    element: <AdminDashboardPage />,
                  },
                  { path: ADMIN_ROUTES.USERS, element: <AdminUsersPage /> },
                  {
                    path: ADMIN_ROUTES.PROPERTIES,
                    children: [
                      { index: true, element: <AdminPropertiesPage /> },
                      {
                        path: "create",
                        element: <AdminCreatePropertyPage />,
                      },
                      {
                        path: ":id/edit",
                        element: <AdminEditPropertyPage />,
                      },
                    ],
                  },
                  {
                    path: ADMIN_ROUTES.INVENTORY,
                    children: [
                      {
                        path: ADMIN_ROUTES.INVENTORY_CHILDREN.AMENITIES,
                        element: <AdminAmenitiesPage />,
                      },
                      {
                        path: ADMIN_ROUTES.INVENTORY_CHILDREN.SPACES,
                        element: <AdminSpacesPage />,
                      },
                      {
                        path: ADMIN_ROUTES.INVENTORY_CHILDREN.AVAILABILITY,
                        element: <AdminAvailabilityPage />,
                      },
                      {
                        path: ADMIN_ROUTES.INVENTORY_CHILDREN.PRICING,
                        element: <AdminPricingPage />,
                      },
                    ],
                  },

                  {
                    path: ADMIN_ROUTES.BOOKINGS,
                    element: <AdminBookingsPage />,
                  },
                  {
                    path: ADMIN_ROUTES.SETTINGS,
                    element: <AdminSettingsPage />,
                  },
                  { path: ADMIN_ROUTES.PROFILE, element: <ProfilePage /> },
                  {
                    path: ADMIN_ROUTES.CHANGE_PASSWORD,
                    element: <ChangePasswordPage />,
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },

  /* ---------- FALLBACK ---------- */
  {
    path: ROUTES.NOT_FOUND,
    element: <RouteError />,
  },
];

export default routes;
