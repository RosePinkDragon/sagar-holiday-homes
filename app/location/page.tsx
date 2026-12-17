import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink, Navigation } from "lucide-react";
import {
  contact,
  describe,
  facts,
  identity,
  mapsSearchHref,
  nearbyPlaces,
  pageMetadata,
  pages,
  policy,
  resolved,
} from "@/content/property";
import PageHero from "../components/PageHero";
import LocationMap from "../components/LocationMap";

/**
 * BRIEF §8, Location: "Embedded map pin at the actual gate ... this page is
 * where local SEO is won." Every number here comes from content/property.ts
 * (CLAUDE.md rule 1) — nothing is retyped.
 */

export function generateMetadata(): Metadata {
  return pageMetadata(pages.location, "pages.location");
}

export default function LocationPage() {
  const geo = resolved(contact.geo);
  const address = contact.address.value;

  const directionsHref = geo
    ? `https://www.google.com/maps/dir/?api=1&destination=${geo.lat},${geo.lng}`
    : `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
        address.lines.join(", ")
      )}`;

  return (
    <main>
      <PageHero photo="aerial-dusk" title="Saldure, Dapoli: 5 minutes from the beach">
        <p>
          Sagar Holiday Home is in {address.village} village, {address.taluka}{" "}
          taluka, {address.district} district, {address.state}. The villa is
          inland, in the orchard, not on the seafront. Saldure beach is{" "}
          {describe.beachDistance()} away, and the rest of the Dapoli coast is a
          short drive further.
        </p>
      </PageHero>

      <section className="section">
        <div className="shell">
          <div className="split">
            <h2 className="type-display" style={{ fontSize: "var(--step-2)" }}>
              Getting here
            </h2>
            <div className="measure">
              <dl className="rows">
                {facts.distances.driveTimes.value.map((drive) => (
                  <div key={drive.from}>
                    <dt>{drive.from}</dt>
                    <dd>{drive.duration} by road</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4">{facts.distances.routeNote.value}.</p>
              <p className="mt-4">
                Most groups stay more than one night after that drive. The
                minimum stay is {policy.stay.minimumNights.value.standard} night (
                {policy.stay.minimumNights.value.peak} on peak dates). See{" "}
                <Link href="/tariff" className="link">
                  rates and booking
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="split">
            <h2 className="type-display" style={{ fontSize: "var(--step-2)" }}>
              Nearby
            </h2>
            <ul className="plain-list measure">
              {nearbyPlaces.map((place) => (
                <li key={place.name}>
                  <a
                    className="link with-icon"
                    href={mapsSearchHref(place.mapsQuery)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {place.name}
                    <ExternalLink className="icon" aria-hidden="true" style={{ width: "0.85em", height: "0.85em" }} />
                    <span className="sr-only"> (opens Google Maps)</span>
                  </a>
                  {place.detail ? <>, {place.detail}</> : null}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="grid gap-8 lg:grid-cols-[auto_minmax(0,34rem)] lg:items-center lg:justify-center lg:gap-20">
            <div>
              <h2
                className="type-display"
                style={{ fontSize: "var(--step-2)" }}
              >
                Find us
              </h2>
              <address className="measure mt-6 not-italic">
                {address.lines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
                <span className="block">{contact.postalCode.value}</span>
              </address>
              <p className="mt-6">
                <a
                  className="btn btn-outline"
                  href={directionsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Navigation className="icon" aria-hidden="true" />
                  Get directions
                </a>
              </p>
              {geo ? (
                <p className="muted mt-4 text-fine">
                  Tap a pin to open it in Google Maps.
                </p>
              ) : null}
            </div>

            {geo ? (
              <LocationMap
                title={`Map showing ${identity.name} in ${address.village}, ${address.taluka}`}
                pins={[{ label: identity.name, ...geo, primary: true }]}
              />
            ) : (
              <div
                className="photo-placeholder"
                style={{ aspectRatio: "4 / 3" }}
              >
                <p className="muted text-fine">
                  MAP — pin at the gate, pending coordinates
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
