import { navRoutes } from "@/content/property";

/**
 * `navRoutes` (content/property.ts) is plain path strings with no display name
 * attached — BRIEF §8's site-map table is the only place these labels exist.
 * Kept here rather than in content/property.ts: this is nav copy tied to a
 * route, not a property fact (rate, dimension, amenity, phone number, ...).
 * Shared by the header, the drawer and the footer.
 */
export const NAV_LABELS: Record<string, string> = {
  "/": "Home",
  "/villa": "Villa",
  "/pool-and-grounds": "Pool & Grounds",
  "/gallery": "Gallery",
  "/food": "Food",
  "/location": "Location",
  "/tariff": "Tariff",
  "/faq": "FAQ",
};

export const navItems = navRoutes.map((route) => ({
  route,
  label: NAV_LABELS[route] ?? route,
}));
