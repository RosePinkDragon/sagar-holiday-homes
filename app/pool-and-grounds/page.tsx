import type { Metadata } from "next";
import {
  describe,
  describePoolDepth,
  describePoolSize,
  enquiryHref,
  facts,
  pageMetadata,
  pages,
  pool,
} from "@/content/property";
import EnquireLink from "../components/EnquireLink";
import PageHero from "../components/PageHero";
import Photo from "../components/Photo";

/**
 * BRIEF §8, Pool & Grounds: dimensions and depth stated plainly, safety
 * disclosure verbatim from BRIEF §3 (CLAUDE.md rule 6 — never paraphrased).
 */

export function generateMetadata(): Metadata {
  return pageMetadata(pages.poolAndGrounds, "pages.poolAndGrounds");
}

export default function PoolAndGroundsPage() {
  return (
    <main>
      <PageHero photo="pool-wide" title="The pool, the ground and the orchard">
        <p>
          {pool.summary.value}. {describe.groundSentence()}. {describe.orchard()}.
        </p>
      </PageHero>

      <section className="section">
        <div className="shell">
          <div className="split">
            <h2 className="type-display" style={{ fontSize: "var(--step-2)" }}>
              The pool
            </h2>
            <div className="measure">
              <dl className="rows">
                <div>
                  <dt>Size</dt>
                  <dd>{describePoolSize()}</dd>
                </div>
                <div>
                  <dt>Depth</dt>
                  <dd>{describePoolDepth()}</dd>
                </div>
                <div>
                  <dt>Open</dt>
                  <dd>{pool.access.value.display}</dd>
                </div>
              </dl>

              {/* Verbatim from BRIEF §3. Do not edit, shorten or reword. */}
              <div
                className="mt-8 p-5"
                style={{ border: "1px solid var(--canopy)", borderRadius: "var(--radius)" }}
              >
                <h3 className="type-display" style={{ fontSize: "var(--step-1)" }}>
                  Pool safety
                </h3>
                <p className="mt-2">{pool.disclosure.value}</p>
              </div>
            </div>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <div className="frame" style={{ aspectRatio: "3 / 2" }}>
              <Photo id="pool-loungers" sizes="(min-width: 768px) 50vw, 100vw" priority={false} />
            </div>
            <div className="frame" style={{ aspectRatio: "3 / 2" }}>
              <Photo id="terrace-seating" sizes="(min-width: 768px) 50vw, 100vw" />
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="split">
            <h2 className="type-display" style={{ fontSize: "var(--step-2)" }}>
              Ground and orchard
            </h2>
            <p className="measure">
              {describe.groundSentence()}. The orchard has {describe.orchard()};{" "}
              {facts.orchard.value.season.toLowerCase()}.
            </p>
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
              Weddings and functions
            </h2>
            <div className="measure">
              <p>{describe.weddingLine()}</p>
              <p className="mt-6">
                <EnquireLink href={enquiryHref} className="btn btn-solid">
                  Ask about a wedding
                </EnquireLink>
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
