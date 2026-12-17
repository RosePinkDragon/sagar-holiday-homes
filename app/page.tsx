import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MessageSquare, Navigation } from "lucide-react";
import {
  contact,
  describe,
  describePoolDepth,
  describePoolSize,
  enquiryHref,
  facts,
  food,
  formatInr,
  formatPhone,
  identity,
  mapsSearchHref,
  pageMetadata,
  pages,
  policy,
  pool,
  resolved,
  tariff,
  testimonials,
} from "@/content/property";
import DevelopOnView from "./components/DevelopOnView";
import EnquireLink from "./components/EnquireLink";
import LinkedPhoto from "./components/LinkedPhoto";
import PageHero from "./components/PageHero";
import Photo from "./components/Photo";

/**
 * BRIEF §8, Home, laid out as taste-skill's guesthouse plan: photo hero, the
 * visit block on screen two, the rates, the land as one wide photograph, the
 * pool and rooms, then the close. Each fact appears once. Built last (CLAUDE.md
 * build order) because it summarises the other pages.
 *
 * Deviations from BRIEF §8, flagged for the owner:
 *  - the hero is the drone shot, not "pool with orchard behind it" (no such
 *    photo exists yet);
 *  - the three-fact strip is the sub-line under the title;
 *  - the photo teaser is the photographs inside each section;
 *  - the testimonials block shows only real reviews (`testimonials`).
 */

export function generateMetadata(): Metadata {
  return pageMetadata(pages.home, "pages.home");
}

export default function HomePage() {
  const address = contact.address.value;
  const phone = resolved(contact.phone);
  const callback = resolved(contact.callbackWindow);
  const geo = resolved(contact.geo);
  const rates = resolved(tariff.rateCard);
  const mapHref = mapsSearchHref(`${identity.name}, ${address.village}, ${address.taluka}`);
  const directionsHref = geo
    ? `https://www.google.com/maps/dir/?api=1&destination=${geo.lat},${geo.lng}`
    : mapHref;
  const quote = testimonials[0];

  return (
    <main>
      <PageHero photo="aerial-approach" title="Private pool villa in Dapoli">
        <p>
          A {facts.configuration.value} in {address.village} for groups of up to{" "}
          {facts.occupancy.max.value}. Saldure beach is {describe.beachDistance()} away.
        </p>
        <p className="mt-6">
          <EnquireLink href={enquiryHref} className="btn btn-solid">
            <MessageSquare className="icon" aria-hidden="true" />
            Send an enquiry
          </EnquireLink>
        </p>
      </PageHero>

      {/* Visit: always screen two. */}
      <section id="visit" className="section">
        <div className="shell">
          <h2 className="type-display h2">Find us</h2>
          <p className="type-moment">
            <a href={mapHref} target="_blank" rel="noopener noreferrer">
              {address.village}, {address.taluka}
            </a>
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-12">
            <div className="visit-panel md:col-span-6">
              <div className="visit-inner">
                <div>
                  <address className="not-italic" style={{ fontSize: "1.25rem", lineHeight: 1.5 }}>
                    <a href={mapHref} target="_blank" rel="noopener noreferrer" className="link">
                      {address.lines.slice(2).map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </a>
                  </address>
                  {phone ? (
                    <p className="mt-3">
                      <a href={`tel:${phone}`} className="link">
                        {formatPhone(phone)}
                      </a>
                    </p>
                  ) : null}
                  <p className="mt-5">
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
                </div>

                <dl className="price-rows" style={{ borderTop: "1px solid var(--hairline)" }}>
                  <div>
                    <dt>Check-in</dt>
                    <dd>{policy.stay.checkIn.value.display}</dd>
                  </div>
                  <div>
                    <dt>Check-out</dt>
                    <dd>{policy.stay.checkOut.value.display}</dd>
                  </div>
                  {facts.distances.driveTimes.value.map((drive) => (
                    <div key={drive.from}>
                      <dt>{drive.from}</dt>
                      <dd>{drive.duration}</dd>
                    </div>
                  ))}
                  <div>
                    <dt>Beach</dt>
                    <dd>{describe.beachDistance()}</dd>
                  </div>
                </dl>
              </div>
              <p className="mt-5" style={{ color: "var(--canopy-muted)" }}>
                {facts.distances.routeNote.value}, by road.{" "}
                <Link href="/location" className="link">
                  Map and nearby places
                </Link>
              </p>
            </div>

            <LinkedPhoto
              id="exterior-night"
              href="/gallery"
              ratio="4 / 3"
              sizes="(min-width: 768px) 50vw, 100vw"
              className="md:col-span-6"
            />
          </div>
        </div>
      </section>

      {/* The offer: rates, with the tall-and-small photograph composition. */}
      <section className="section" style={{ borderTop: "1px solid var(--hairline)" }}>
        <div className="shell">
          <div className="grid gap-8 md:grid-cols-12">
            <LinkedPhoto
              id="bedroom-cream-2"
              href="/villa"
              ratio="4 / 5"
              sizes="(min-width: 768px) 50vw, 100vw"
              className="md:col-span-6 md:!aspect-auto md:min-h-[480px]"
            />

            <div className="md:col-span-5 md:col-start-8 flex flex-col">
              <div className="head-row">
                <h2 className="type-display h2">Rates</h2>
                <Link href="/tariff" className="link with-icon">
                  Full tariff and policy
                  <ArrowRight className="icon arrow" aria-hidden="true" />
                </Link>
              </div>
              <p className="mt-3">
                {facts.saleModel.value} {describe.occupancy()}.
              </p>

              {rates ? (
                <div className="mt-8">
                  <p className="group-label">Per night</p>
                  <dl className="price-rows" style={{ borderTop: "1px solid var(--hairline)" }}>
                    <div>
                      <dt>
                        Weekday
                        <span className="desc">{tariff.periods.value.weekday}</span>
                      </dt>
                      <dd>
                        <s style={{ color: "var(--canopy-muted)", fontWeight: 400 }}>
                          <span className="sr-only">Was </span>
                          {formatInr(rates.weekday.published)}
                        </s>{" "}
                        <span className="sr-only">now </span>
                        {formatInr(rates.weekday.offer)}
                      </dd>
                    </div>
                    <div>
                      <dt>
                        Weekend
                        <span className="desc">{tariff.periods.value.weekend}</span>
                      </dt>
                      <dd>
                        <s style={{ color: "var(--canopy-muted)", fontWeight: 400 }}>
                          <span className="sr-only">Was </span>
                          {formatInr(rates.weekend.published)}
                        </s>{" "}
                        <span className="sr-only">now </span>
                        {formatInr(rates.weekend.offer)}
                      </dd>
                    </div>
                    <div>
                      <dt>Peak dates</dt>
                      <dd>
                        <s style={{ color: "var(--canopy-muted)", fontWeight: 400 }}>
                          <span className="sr-only">Was </span>
                          {formatInr(rates.peak.published)}
                        </s>{" "}
                        <span className="sr-only">now </span>
                        {formatInr(rates.peak.offer)}
                      </dd>
                    </div>
                  </dl>

                  <p className="group-label mt-8">Extras</p>
                  <dl className="price-rows" style={{ borderTop: "1px solid var(--hairline)" }}>
                    <div>
                      <dt>
                        Extra guest
                        <span className="desc">
                          Per night, above {facts.occupancy.base.value} guests
                        </span>
                      </dt>
                      <dd>{formatInr(tariff.extraGuest.value)}</dd>
                    </div>
                    <div>
                      <dt>Single-night Saturday</dt>
                      <dd>+{policy.stay.singleNightSaturdaySurchargePercent.value}%</dd>
                    </div>
                    <div>
                      <dt>
                        Food
                        <span className="desc">{food.cook.value}</span>
                      </dt>
                      <dd className="first-letter:uppercase">
                        {food.pricingModel.value.replace("-", " ")}
                      </dd>
                    </div>
                  </dl>
                </div>
              ) : null}

              <div className="mt-auto pt-8">
                <LinkedPhoto
                  id="kitchen-counter"
                  href="/food"
                  ratio="1 / 1"
                  sizes="(min-width: 768px) 20vw, 50vw"
                  className="max-w-[282px]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The land: one photograph across the whole viewport, nothing on it. */}
      <section className="section" style={{ borderTop: "1px solid var(--hairline)" }}>
        <div className="shell">
          <div className="head-row">
            <h2 className="type-display h2">The ground</h2>
            <p>
              {describe.groundSentence()}. The orchard has {describe.orchard()};{" "}
              {facts.orchard.value.season}.{" "}
              <Link href="/pool-and-grounds" className="link">
                Ground and orchard
              </Link>
            </p>
          </div>
        </div>
        <div className="mt-10">
          <DevelopOnView>
            <Link href="/pool-and-grounds" className="photo-link bleed">
              <Photo id="aerial-fields" sizes="100vw" />
            </Link>
          </DevelopOnView>
        </div>
      </section>

      {/* The pool and the house: the offset trio. */}
      <section className="section" style={{ borderTop: "1px solid var(--hairline)" }}>
        <div className="shell">
          <div className="head-row">
            <h2 className="type-display h2">Pool and rooms</h2>
            <p>
              {pool.summary.value}. It is {describePoolSize()} and {describePoolDepth()}.{" "}
              <Link href="/pool-and-grounds" className="link">
                Pool details and safety notice
              </Link>
            </p>
          </div>

          <div className="mt-10 grid items-start gap-6 md:grid-cols-12">
            <LinkedPhoto
              id="pool-wide"
              href="/pool-and-grounds"
              ratio="4 / 5"
              sizes="(min-width: 768px) 42vw, 100vw"
              className="md:col-span-5"
            />
            <LinkedPhoto
              id="pool-seating"
              href="/pool-and-grounds"
              ratio="1 / 1"
              sizes="(min-width: 768px) 33vw, 50vw"
              className="md:col-span-4"
            />
            <LinkedPhoto
              id="bedroom-blue-dresser"
              href="/villa"
              ratio="4 / 3"
              sizes="(min-width: 768px) 25vw, 50vw"
              className="md:col-span-3"
            />
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-12">
            <div className="md:col-span-5">
              <p>
                {describe.occupancy()}. {describe.beds()}. {facts.kitchen.value}.
              </p>
              <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                <Link href="/villa" className="link">
                  The villa
                </Link>
                <Link href="/food" className="link">
                  Food
                </Link>
                <Link href="/gallery" className="link">
                  All photos
                </Link>
              </p>
            </div>
            {quote ? (
              <figure className="md:col-span-6 md:col-start-7" style={{ margin: 0 }}>
                <blockquote
                  className="type-display"
                  style={{ margin: 0, fontSize: "var(--step-1)", fontWeight: 500, lineHeight: 1.3 }}
                >
                  {quote.quote}
                </blockquote>
                <figcaption className="mt-3" style={{ color: "var(--canopy-muted)" }}>
                  {quote.name}
                  {quote.detail ? `, ${quote.detail}` : ""}
                </figcaption>
              </figure>
            ) : null}
          </div>
        </div>
      </section>

      {/* Close: the one brand band. */}
      <section className="section ground-brand">
        <div className="shell">
          <div className="grid items-center gap-8 md:grid-cols-12">
            <div className="md:col-span-7">
              <h2 className="type-display h2">Ask for your dates</h2>
              {callback ? <p className="mt-4">{callback.confirmationLine}</p> : null}
              <p className="mt-6">
                <EnquireLink href={enquiryHref} className="btn btn-invert">
                  <MessageSquare className="icon" aria-hidden="true" />
                  Send an enquiry
                </EnquireLink>
              </p>
            </div>
            <div className="md:col-span-4 md:col-start-9">
              <div className="frame" style={{ aspectRatio: "1 / 1" }}>
                <Photo id="exterior-night-lamp" sizes="(min-width: 768px) 33vw, 100vw" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
