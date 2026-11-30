// Shared colours, static data and theme for the Control Authority screen.

export const BROWN = "#947458";
export const BROWN_DARK = "#7d6149";
export const BROWN_LIGHT = "#F3ECE5";
export const BG = "#F7F7F7";
export const GREEN = "#2E9E5B";
export const RED = "#E5484D";

export const PAGE_SIZE = 10;

export const MODULES = [
  "Dashboard",
  "Order Management",
  "Customers",
  "Coupon Code",
  "Categories",
  "Transaction",
  "Brand",
  "Products",
  "Product Reviews",
  "Contact Us",
  "Control Authority",
];

// Shown only until the real permissions arrive from the backend
export const INITIAL_PERMISSIONS = {
  "Super Admin": [...MODULES],
  Manager: MODULES.filter((item) => item !== "Control Authority"),
  Editor: ["Dashboard", "Categories", "Brand", "Products", "Product Reviews"],
  Support: ["Dashboard", "Order Management", "Customers", "Contact Us"],
};

export const EMPTY_FORM = {
  id: "",
  name: "",
  email: "",
  role: "Support",
  status: "Active",
  lastActive: "",
};

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const clonePermissions = (permissions) =>
  Object.fromEntries(
    Object.entries(permissions).map(([role, modules]) => [role, [...modules]]),
  );

export const getTheme = (darkMode) => ({
  page: darkMode ? "#1C1917" : BG,
  card: darkMode ? "#292421" : "#FFFFFF",
  text: darkMode ? "#F5F0EB" : "#222222",
  heading: darkMode ? "#F5F0EB" : "#0F172A",
  muted: darkMode ? "#B8AAA0" : "#777777",
  border: darkMode ? "#403832" : "#E8EDF3",
  soft: darkMode ? "#332D28" : BG,
  header: darkMode ? "#332D28" : BROWN_LIGHT,
});
