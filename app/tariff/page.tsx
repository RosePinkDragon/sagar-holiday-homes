import type { Metadata } from "next";
import Link from "next/link";
import {
  describeLaunchOffer,
  describeWorkedExample,
  facts,
  formatInr,
  type Fact,
  type Rate,
  type RateCard,
  pageMetadata,
  pages,
  policy,
  requireFact,
  resolved,
  tariff,
  tariffOfferJsonLd,
} from "@/content/property";
import ContactEnquiry from "../components/ContactEnquiry";
import PageHero from "../components/PageHero";

/**
 * BRIEF §4 hard-gates all site copy on the GST decision — resolved
 * (tariff.gst.charged) — Any fact still `assumed` rather than
 * `confirmed` (content/property.ts) is labelled "Indicative", so the flag
 * clears itself automatically the day someone promotes it to `confirmed`.
 */

export function generateMetadata(): Metadata {
  return pageMetadata(pages.tariff, "pages.tariff");
}

function Indicative() {
  return <span className="label"> · indicative</span>;
}

function RateValue({ rate }: { rate: Rate }) {
  return (
    <>
      <s className="muted" style={{ fontSize: "var(--step-0)" }}>
        <span className="sr-only">Was </span>
        {formatInr(rate.published)}
      </s>{" "}
      <span className="sr-only">now </span>
      {formatInr(rate.offer)}
    </>
  );
}

export default function TariffPage() {
  const rateCardFact: Fact<RateCard> = tariff.rateCard;
  const rateCard = requireFact(rateCardFact, "tariff.rateCard");
  const rateCardIndicative = rateCardFact.status !== "confirmed";

  const launchOffer = describeLaunchOffer();

  const deposit = resolved(policy.securityDeposit);
  const depositIndicative = policy.securityDeposit.status === "assumed";

  const worked = describeWorkedExample();
  const offerJsonLd = tariffOfferJsonLd();

  return (
    <main>
      {offerJsonLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(offerJsonLd) }}
        />
      ) : null}

      <PageHero photo="pool-loungers" title="Tariff and booking">
        <p>Whole-villa buyout only.</p>
      </PageHero>

      <section className="section">
        <div className="shell">
          <h2 className="type-display" style={{ fontSize: "var(--step-2)" }}>
            Rate card
            {rateCardIndicative ? <Indicative /> : null}
          </h2>
          <dl className="rows measure mt-8">
            <div>
              <dt>Weekday, {tariff.periods.value.weekday}</dt>
              <dd className="type-display" style={{ fontSize: "var(--step-1)" }}>
                <RateValue rate={rateCard.weekday} />
              </dd>
            </div>
            <div>
              <dt>Weekend, {tariff.periods.value.weekend}</dt>
              <dd className="type-display" style={{ fontSize: "var(--step-1)" }}>
                <RateValue rate={rateCard.weekend} />
              </dd>
            </div>
            <div>
              <dt>Peak dates</dt>
              <dd className="type-display" style={{ fontSize: "var(--step-1)" }}>
                <RateValue rate={rateCard.peak} />
              </dd>
            </div>
          </dl>
          <p className="measure mt-3 text-fine muted">
            Peak dates: {tariff.peakDates.value.join(", ")}.
          </p>
          <p className="measure mt-6">
            Extra guest: {formatInr(tariff.extraGuest.value)} per night above{" "}
            {facts.occupancy.base.value} guests, up to the maximum of{" "}
            {facts.occupancy.max.value}. See the{" "}
            <Link href="/villa" className="link">
              villa page
            </Link>{" "}
            for the room and bed breakdown behind that number.
          </p>

          {worked ? (
            <div className="measure mt-8">
              <h3 className="type-display" style={{ fontSize: "var(--step-1)" }}>
                Worked example
                {rateCardIndicative ? <Indicative /> : null}
              </h3>
              <p className="mt-3">
                A group of {worked.guests}, {worked.nights} weekend nights:
              </p>
              <p className="measure mt-2 text-fine">
                {formatInr(worked.nightlyRate)} × {worked.nights} nights ={" "}
                {formatInr(worked.nightsTotal)}
                <br />
                Extra guests ({worked.extraGuests} above{" "}
                {facts.occupancy.base.value}) — {formatInr(tariff.extraGuest.value)} ×{" "}
                {worked.extraGuests} × {worked.nights} = {formatInr(worked.extrasTotal)}
              </p>
              <p className="type-display mt-4" style={{ fontSize: "var(--step-1)" }}>
                Total {formatInr(worked.grandTotal)}
              </p>
              <p className="muted mt-2 text-fine">
                That&rsquo;s {formatInr(worked.perPersonPerNight)} per
                person, per night.
              </p>
            </div>
          ) : null}
        </div>
      </section>

      {launchOffer ? (
        <section className="section">
          <div className="shell">
            <h2 className="type-display" style={{ fontSize: "var(--step-2)" }}>
              Launch offer
            </h2>
            <p className="measure mt-6">
              {launchOffer}, already included in the rates above.
            </p>
          </div>
        </section>
      ) : null}

      <section className="section">
        <div className="shell">
          <h2 className="type-display" style={{ fontSize: "var(--step-2)" }}>
            What&rsquo;s included
          </h2>
          <p className="measure mt-6">
            The rate covers the whole villa — private pool, ground, orchard,
            parking, Wi-Fi and generator backup. Food is separate: the
            kitchen is yours to use, or order from our local cook. See the{" "}
            <Link href="/food" className="link">
              food page
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <h2 className="type-display" style={{ fontSize: "var(--step-2)" }}>
            Booking &amp; cancellation
          </h2>
          <p className="measure mt-6">{policy.confirmation.value.line}</p>

          <div className="hairline mt-8 overflow-x-auto">
            <table className="w-full" style={{ borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th className="p-4 text-left">Notice before check-in</th>
                  <th className="p-4 text-left">Refund</th>
                </tr>
              </thead>
              <tbody>
                {policy.cancellation.value.map((tier) => (
                  <tr key={tier.noticeBeforeCheckIn} className="rule">
                    <td className="p-4">{tier.noticeBeforeCheckIn}</td>
                    <td className="p-4">
                      {tier.refundPercent}%
                      {tier.processingFeeInr
                        ? `, less ${formatInr(tier.processingFeeInr)} processing`
                        : ""}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="measure mt-6">{policy.dateTransfer.value.line}</p>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <h2 className="type-display" style={{ fontSize: "var(--step-2)" }}>
            Stay details
          </h2>
          <dl className="rows measure mt-8">
            <div>
              <dt>Check-in</dt>
              <dd>{policy.stay.checkIn.value.display}</dd>
            </div>
            <div>
              <dt>Check-out</dt>
              <dd>{policy.stay.checkOut.value.display}</dd>
            </div>
            <div>
              <dt>Minimum stay</dt>
              <dd>
                {policy.stay.minimumNights.value.standard} night,{" "}
                {policy.stay.minimumNights.value.peak} on peak dates
              </dd>
            </div>
            <div>
              <dt>Single-night Saturday</dt>
              <dd>+{policy.stay.singleNightSaturdaySurchargePercent.value}%</dd>
            </div>
          </dl>

          <p className="measure mt-8">
            {policy.stay.flexibleTimings.value.condition} Early check-in from{" "}
            {policy.stay.flexibleTimings.value.earlyCheckIn}, late check-out
            until {policy.stay.flexibleTimings.value.lateCheckOut}.
          </p>

          <p className="measure mt-6">{policy.stay.quietHours.value.line}</p>

          {deposit ? (
            <p className="measure mt-6">
              Refundable security deposit {formatInr(deposit.amountInr)}
              {depositIndicative ? <Indicative /> : null}, returned within{" "}
              {deposit.refundWithinHours} hours of check-out.
            </p>
          ) : null}

          <ul className="plain-list measure mt-6">
            {policy.otherTerms.value.map((term) => (
              <li key={term}>
                {term.includes("pool safety notice") ? (
                  <>
                    {term.split("pool safety notice")[0]}
                    <Link href="/pool-and-grounds" className="link">
                      pool safety notice
                    </Link>
                    {term.split("pool safety notice")[1]}
                  </>
                ) : (
                  term
                )}
              </li>
            ))}
          </ul>

          <p className="measure mt-6 text-fine">{policy.forceMajeure.value}</p>
        </div>
      </section>

      <ContactEnquiry />
    </main>
  );
}
