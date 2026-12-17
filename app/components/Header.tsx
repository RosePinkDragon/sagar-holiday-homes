import Link from "next/link";
import { brand, enquiryHref, identity, navRoutes } from "@/content/property";
import EnquireLink from "./EnquireLink";
import MobileNav from "./MobileNav";
import NavLinks from "./NavLinks";

/**
 * `navRoutes` (content/property.ts) is plain path strings with no display name
 * attached — BRIEF §8's site-map table is the only place these labels exist.
 * Kept here rather than in content/property.ts: this is nav copy tied to a
 * route, not a property fact (rate, dimension, amenity, phone number, ...).
 */
const NAV_LABELS: Record<string, string> = {
  "/": "Home",
  "/villa": "Villa",
  "/pool-and-grounds": "Pool & Grounds",
  "/gallery": "Gallery",
  "/food": "Food",
  "/location": "Location",
  "/tariff": "Tariff",
  "/faq": "FAQ",
};

/**
 * One row at every width, sticky, fixed height:
 *
 *   1280px+   [logo] Sagar Holiday Home      Home Villa Pool …  [ Enquire ]
 *   below     [logo] Sagar Holiday Home                [ Enquire ] [ menu ]
 *
 * Below 1280px the links live in the drawer (MobileNav). The 1280 break is
 * deliberate: 8 links plus the name do not fit on one row any earlier.
 */
export default function Header() {
  const navItems = navRoutes.map((route) => ({ route, label: NAV_LABELS[route] ?? route }));

  return (
    <header className="site-header">
      <div className="shell header-grid">
        <Link href="/" className="header-logo" aria-label={identity.name}>
          {/* A static export serves public/ as-is, so next/image adds nothing here. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={brand.logo.src}
            srcSet={`${brand.logo.src} 1x, ${brand.logo.src2x} 2x`}
            width={brand.logo.size}
            height={brand.logo.size}
            alt=""
          />
        </Link>

        {/* The logo link above already names the home link for assistive tech. */}
        <Link href="/" className="header-name type-display" tabIndex={-1} aria-hidden="true">
          {identity.name}
        </Link>

        <NavLinks items={navItems} />

        <div className="header-cta">
          <EnquireLink href={enquiryHref} className="btn btn-solid hidden md:inline-flex shrink-0">
            Enquire
          </EnquireLink>
          <MobileNav items={navItems} />
        </div>
      </div>
    </header>
  );
}
