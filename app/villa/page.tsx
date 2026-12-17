import type { Metadata } from "next";
import Link from "next/link";
import { amenities, describe, facts, pageMetadata, pages } from "@/content/property";
import PageHero from "../components/PageHero";
import Photo from "../components/Photo";

/**
 * BRIEF §8, The Villa: "Rooms, occupancy, amenities, floor logic." Floor
 * logic has no source fact (see facts.floorLayout in content/property.ts) so
 * this page does not claim one — CLAUDE.md rule 2, never invent property
 * facts.
 */

export function generateMetadata(): Metadata {
  return pageMetadata(pages.villa, "pages.villa");
}

export default function VillaPage() {
  return (
    <main>
      <PageHero
        photo="bedroom-blue"
        title={`A ${facts.configuration.value} in Dapoli, yours alone`}
      >
        <p>
          {facts.saleModel.value} {describe.occupancy()}. Rates are built around{" "}
          {facts.occupancy.base.value} guests, {facts.occupancy.comfortable.value} is
          a comfortable number to plan a group around, and{" "}
          {facts.occupancy.max.value} is the most the villa takes.
        </p>
      </PageHero>

      <section className="section">
        <div className="shell">
          <div className="split">
            <h2 className="type-display" style={{ fontSize: "var(--step-2)" }}>
              Bedrooms
            </h2>
            <p className="measure">
              {facts.bedrooms.value} bedrooms. Air conditioning:{" "}
              {facts.airConditioning.value.toLowerCase()}. {describe.beds()}.
            </p>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <div className="frame" style={{ aspectRatio: "3 / 2" }}>
              <Photo id="bedroom-lilac" sizes="(min-width: 768px) 33vw, 100vw" priority={false} />
            </div>
            <div className="frame" style={{ aspectRatio: "3 / 2" }}>
              <Photo id="bedroom-cream-2" sizes="(min-width: 768px) 33vw, 100vw" />
            </div>
            <div className="frame" style={{ aspectRatio: "3 / 2" }}>
              <Photo id="bathroom-patterned" sizes="(min-width: 768px) 33vw, 100vw" />
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="split">
            <h2 className="type-display" style={{ fontSize: "var(--step-2)" }}>
              What is here
            </h2>
            <div>
              <ul className="plain-list measure">
                {amenities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="measure mt-6">
                More on the{" "}
                <Link href="/pool-and-grounds" className="link">
                  pool, ground and orchard
                </Link>{" "}
                and on{" "}
                <Link href="/food" className="link">
                  food and the kitchen
                </Link>
                .
              </p>
            </div>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <div className="frame" style={{ aspectRatio: "3 / 2" }}>
              <Photo id="sitting-kitchen" sizes="(min-width: 768px) 50vw, 100vw" />
            </div>
            <div className="frame" style={{ aspectRatio: "3 / 2" }}>
              <Photo id="exterior-night" sizes="(min-width: 768px) 50vw, 100vw" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
