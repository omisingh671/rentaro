import type { ElementType } from "react";

/* ========= FEATHER (fi) ========= */
import {
  // Connectivity & power
  FiWifi,
  FiGlobe,
  FiZap,
  FiBatteryCharging,

  // Location / building
  FiMapPin,
  FiHome,
  FiNavigation,
  FiCompass,

  // Security
  FiShield,
  FiLock,
  FiUnlock,
  FiCamera,
  FiAlertTriangle,

  // Comfort / environment
  FiWind,
  FiSun,
  FiCloudRain,
  FiDroplet,

  // Appliances
  FiMonitor,
  FiCpu,
  FiBox,
  FiPackage,
  FiRefreshCw,

  // Maintenance / services
  FiTool,
  FiRepeat,
  FiPhone,

  // Lifestyle
  FiActivity,
  FiFeather,
  FiCoffee,

  // Parking / transport
  FiTruck,

  // Workspace / misc
  FiBriefcase,

  // Users & auth
  FiUser,
  FiUsers,
  FiUserCheck,
  FiUserX,

  // CRUD / actions
  FiEdit,
  FiTrash2,
  FiPlus,
  FiMinus,
  FiCheck,
  FiX,
  FiSave,

  // Navigation
  FiArrowUp,
  FiArrowDown,
  FiArrowLeft,
  FiArrowRight,

  // Dashboard / analytics
  FiBarChart2,
  FiPieChart,
  FiTrendingUp,
  FiTrendingDown,

  // Calendar / scheduling
  FiCalendar,
  FiClock,

  // Documents
  FiFile,
  FiFileText,
  FiFolder,

  // Notifications
  FiBell,

  // System
  FiSettings,
  FiLogIn,
  FiLogOut,
} from "react-icons/fi";

/* ========= FONT AWESOME (fa) ========= */
import {
  // Cleaning / facilities
  FaBroom,

  // Sports & lifestyle
  FaDumbbell,
  FaSwimmingPool,

  // Parking / vehicle
  FaParking,
  FaCar,

  // Finance
  FaRupeeSign,
  FaMoneyBillWave,
  FaCreditCard,

  // Documents
  FaFileInvoice,

  // Communication
  FaPhoneAlt,
  FaEnvelope,

  // Media
  FaImage,
  FaVideo,

  // Map / location
  FaMapMarkedAlt,
} from "react-icons/fa";

/* ========= UNIFIED REGISTRY ========= */

export const ICON_REGISTRY: Record<string, ElementType> = {
  /* ===== Existing Amenity Icons ===== */
  FiWifi,
  FiGlobe,
  FiZap,
  FiBatteryCharging,
  FiArrowUp,
  FiTruck,
  FiMapPin,
  FiDroplet,
  FiCloudRain,
  FiShield,
  FiCamera,
  FiLock,
  FiUnlock,
  FiAlertTriangle,
  FiWind,
  FiSun,
  FiHome,
  FiPackage,
  FiRefreshCw,
  FiBox,
  FiMonitor,
  FiCpu,
  FiActivity,
  FiFeather,
  FiTool,
  FiPhone,
  FiBriefcase,
  FiCoffee,
  FiRepeat,

  /* ===== Cleaning / housekeeping ===== */
  FaBroom,

  /* ===== Users ===== */
  FiUser,
  FiUsers,
  FiUserCheck,
  FiUserX,

  /* ===== CRUD ===== */
  FiEdit,
  FiTrash2,
  FiPlus,
  FiMinus,
  FiCheck,
  FiX,
  FiSave,

  /* ===== Navigation ===== */
  FiArrowDown,
  FiArrowLeft,
  FiArrowRight,

  /* ===== Analytics ===== */
  FiBarChart2,
  FiPieChart,
  FiTrendingUp,
  FiTrendingDown,

  /* ===== Calendar ===== */
  FiCalendar,
  FiClock,

  /* ===== Documents ===== */
  FiFile,
  FiFileText,
  FiFolder,
  FaFileInvoice,

  /* ===== Notifications ===== */
  FiBell,

  /* ===== System ===== */
  FiSettings,
  FiLogIn,
  FiLogOut,

  /* ===== Finance ===== */
  FaRupeeSign,
  FaMoneyBillWave,
  FaCreditCard,

  /* ===== Lifestyle ===== */
  FaDumbbell,
  FaSwimmingPool,

  /* ===== Parking / vehicles ===== */
  FaParking,
  FaCar,

  /* ===== Communication ===== */
  FaPhoneAlt,
  FaEnvelope,

  /* ===== Media ===== */
  FaImage,
  FaVideo,

  /* ===== Maps ===== */
  FiNavigation,
  FiCompass,
  FaMapMarkedAlt,
};
