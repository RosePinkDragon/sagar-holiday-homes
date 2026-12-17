import type { Metadata } from "next";
import Link from "next/link";
import { MessageCircle, MessageSquare, Phone } from "lucide-react";
import {
  contact,
  describe,
  describeLaunchOffer,
  describePoolDepth,
  describePoolSize,
  enquiryHref,
  facts,
  food,
  formatInr,
  formatPhone,
  pageMetadata,
  pages,
  policy,
  pool,
  resolved,
  testimonials,
  whatsAppLink,
} from "@/content/property";
import EnquireLink from "./components/EnquireLink";
import PageHero from "./components/PageHero";
import Photo from "./components/Photo";

/**
 * BRIEF §8, Home. Built last (CLAUDE.md build order) because it summarises
 * the other pages rather than introducing new facts. Photo first; each fact
 * appears once, inside the sentence it belongs to.
 *
 * Deviations from BRIEF §8, flagged for the owner (see the PR notes):
 *  - the hero is the drone shot of the villa in its fields, not "pool with
 *    orchard behind it" (no such photo exists yet);
 *  - the three-fact strip is the opening sentence, not a row of chips;
 *  - the photo teaser is the photos inside each section, not a separate grid;
 *  - the testimonials block renders only once `testimonials` has entries.
 */

export function generateMetadata(): Metadata {
  return pageMetadata(pages.home, "pages.home");
}

export default function HomePage() {
  const launchOffer = describeLaunchOffer();
  const phone = resolved(contact.phone);
  const wa = whatsAppLink();
  const callback = resolved(contact.callbackWindow);
  const confirmation = policy.confirmation.value;
  const firstTier = policy.cancellation.value[0];
  const feeFirstTier =
    "processingFeeInr" in firstTier && firstTier.processingFeeInr
      ? formatInr(firstTier.processingFeeInr)
      : null;

  return (
    <main>
      <PageHero
        photo="aerial-approach"
        title={`A private pool villa in Dapoli for groups of up to ${facts.occupancy.max.value}`}
      >
        <p>
          Sagar Holiday Home is a {facts.configuration.value} in Saldure, let to
          one group at a time. It has {facts.bedrooms.value} air-conditioned
          bedrooms, a pool nobody else uses, and {describe.ground()}. Saldure
          beach is {describe.beachDistance()} away.
        </p>
        <p className="mt-6 flex flex-wrap gap-3">
          <EnquireLink href={enquiryHref} className="btn btn-solid">
            <MessageSquare className="icon" aria-hidden="true" />
            Send an enquiry
          </EnquireLink>
          {wa ? (
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              <MessageCircle className="icon" aria-hidden="true" />
              WhatsApp us
            </a>
          ) : null}
        </p>
      </PageHero>

      {/* The ground: the reason to pick this villa, so it comes first. */}
      <section className="section">
        <div className="shell">
          <div className="split">
            <h2 className="type-display" style={{ fontSize: "var(--step-2)" }}>
              The ground
            </h2>
            <div className="measure">
              <p>
                {describe.groundSentence()}, with the orchard around it:{" "}
                {describe.orchard()}. {facts.orchard.value.season}.
              </p>
              <p className="mt-4">
                <Link href="/pool-and-grounds" className="link">
                  Ground, orchard and weddings
                </Link>
              </p>
            </div>
          </div>
          <div className="frame mt-8" style={{ aspectRatio: "16 / 9" }}>
            <Photo id="aerial-fields" sizes="(min-width: 1180px) 1100px, 100vw" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="split">
            <h2 className="type-display" style={{ fontSize: "var(--step-2)" }}>
              The pool
            </h2>
            <div className="measure">
              <p>
                {pool.summary.value}. It is {describePoolSize()} and{" "}
                {describePoolDepth()}.
              </p>
              <p className="mt-4">
                <Link href="/pool-and-grounds" className="link">
                  Pool details and safety notice
                </Link>
              </p>
            </div>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-[2fr_1fr]">
            <div className="frame" style={{ aspectRatio: "3 / 2" }}>
              <Photo id="pool-wide" sizes="(min-width: 768px) 66vw, 100vw" />
            </div>
            <div className="frame" style={{ aspectRatio: "3 / 2" }}>
              <Photo id="pool-seating" sizes="(min-width: 768px) 33vw, 100vw" />
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="split">
            <h2 className="type-display" style={{ fontSize: "var(--step-2)" }}>
              Rooms and kitchen
            </h2>
            <div className="measure">
              <p>
                {describe.occupancy()}. {describe.beds()}. {facts.kitchen.value}.{" "}
                {food.cook.value}.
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
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <div className="frame" style={{ aspectRatio: "3 / 2" }}>
              <Photo id="bedroom-blue-dresser" sizes="(min-width: 768px) 50vw, 100vw" />
            </div>
            <div className="frame" style={{ aspectRatio: "3 / 2" }}>
              <Photo id="sitting-sofa" sizes="(min-width: 768px) 50vw, 100vw" />
            </div>
          </div>
        </div>
      </section>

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
                <div>
                  <dt>Saldure beach</dt>
                  <dd>{describe.beachDistance()}</dd>
                </div>
              </dl>
              <p className="mt-4">
                {facts.distances.routeNote.value}.{" "}
                <Link href="/location" className="link">
                  Map and nearby places
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      {testimonials.length > 0 ? (
        <section className="section">
          <div className="shell">
            <div className="split">
              <h2 className="type-display" style={{ fontSize: "var(--step-2)" }}>
                Guests
              </h2>
              <div className="measure space-y-6">
                {testimonials.map((t) => (
                  <figure key={t.quote} style={{ margin: 0 }}>
                    <blockquote style={{ margin: 0 }}>{t.quote}</blockquote>
                    <figcaption className="muted mt-2 text-fine">
                      {t.name}
                      {t.detail ? `, ${t.detail}` : ""}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </section>
      ) : null}

      <section className="section">
        <div className="shell">
          <div className="split">
            <h2 className="type-display" style={{ fontSize: "var(--step-2)" }}>
              Booking
            </h2>
            <div className="measure">
              <p>{confirmation.line}</p>
              <p className="mt-4">
                Cancel {firstTier.noticeBeforeCheckIn} before check-in and the
                advance is refunded
                {feeFirstTier ? `, less a ${feeFirstTier} processing fee` : ""}.
                Closer to your dates the refund is smaller. Weekday, weekend and
                peak rates, and the full policy, are on the{" "}
                <Link href="/tariff" className="link">
                  tariff page
                </Link>
                {launchOffer ? `; the rates there are already ${launchOffer}` : ""}.
              </p>
              {callback ? <p className="mt-4">{callback.confirmationLine}</p> : null}
              <p className="mt-6 flex flex-wrap gap-3">
                <EnquireLink href={enquiryHref} className="btn btn-solid">
                  <MessageSquare className="icon" aria-hidden="true" />
                  Send an enquiry
                </EnquireLink>
                {phone ? (
                  <a href={`tel:${phone}`} className="btn btn-outline">
                    <Phone className="icon" aria-hidden="true" />
                    {formatPhone(phone)}
                  </a>
                ) : null}
              </p>
              <p className="mt-4">
                <Link href="/faq" className="link">
                  Common questions
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
