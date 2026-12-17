import Link from "next/link";
import {
  contact,
  formatPhone,
  identity,
  mapsSearchHref,
  resolved,
  whatsAppLink,
} from "@/content/property";
import { navItems } from "./nav";

/**
 * The visit footer: the address set large and linked to the map, the way to
 * reach us, the nav as one row, one legal line. No second "Get directions"
 * button here (the visit block has it). The name is not set across the footer
 * because the page above closes on the brand band.
 */
export default function Footer() {
  const address = resolved(contact.address);
  const phone = resolved(contact.phone);
  const wa = whatsAppLink();
  const mapHref = address
    ? mapsSearchHref(`${identity.name}, ${address.village}, ${address.taluka}`)
    : null;

  return (
    <footer className="bg-canopy-deep text-bone">
      <div className="shell" style={{ paddingBlock: "clamp(2.5rem, 6vw, 4rem)" }}>
        <div className="grid gap-10 md:grid-cols-12">
          {address && mapHref ? (
            <div className="md:col-span-7">
              <p className="type-display" style={{ color: "var(--bone)", fontSize: "var(--step-2)", lineHeight: 1.25 }}>
                <a href={mapHref} target="_blank" rel="noopener noreferrer" className="footer-link" style={{ textDecoration: "none" }}>
                  {address.lines.slice(1).map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </a>
              </p>
            </div>
          ) : null}

          <div className="md:col-span-4 md:col-start-9">
            {phone ? (
              <p>
                <a href={`tel:${phone}`} className="footer-link">
                  {formatPhone(phone)}
                </a>
              </p>
            ) : null}
            {wa ? (
              <p className="mt-2">
                <a href={wa} target="_blank" rel="noopener noreferrer" className="footer-link">
                  WhatsApp
                </a>
              </p>
            ) : null}
          </div>
        </div>

        <nav
          aria-label="Footer"
          className="mt-10 flex flex-wrap gap-x-6 gap-y-2 pt-6"
          style={{ borderTop: "1px solid color-mix(in srgb, var(--bone) 25%, transparent)" }}
        >
          {navItems.map(({ route, label }) => (
            <Link key={route} href={route} className="footer-link" style={{ textDecoration: "none" }}>
              {label}
            </Link>
          ))}
        </nav>

        <p className="mt-6 text-fine" style={{ color: "var(--bone-deep)" }}>
          &copy; {new Date().getFullYear()} {identity.name}
        </p>
      </div>
    </footer>
  );
}
