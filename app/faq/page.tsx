import type { Metadata } from "next";
import {
  contact,
  enquiryHref,
  faq,
  faqJsonLd,
  formatPhone,
  pageMetadata,
  pages,
  resolved,
} from "@/content/property";
import EnquireLink from "../components/EnquireLink";
import PageHero from "../components/PageHero";

/**
 * New route (audit §5.1) — every answer is sourced from content/property.ts,
 * never typed here (CLAUDE.md rule 1). Questions the module has no
 * confirmed answer for (couples/mixed groups, pets, alcohol, payment
 * method, bringing an outside cook) are deliberately absent — see the
 * comment above `faq` in content/property.ts.
 */

export function generateMetadata(): Metadata {
  return pageMetadata(pages.faq, "pages.faq");
}

export default function FaqPage() {
  const jsonLd = faqJsonLd();
  const phone = resolved(contact.phone);

  return (
    <main>
      {/* FAQPage schema, scoped to this page only. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <PageHero photo="exterior-night" title="Questions before booking">
        <p>
          Anything not covered here:{" "}
          {phone ? (
            <a href={`tel:${phone}`} className="link">
              call {formatPhone(phone)}
            </a>
          ) : (
            <EnquireLink href={enquiryHref} className="link">
              get in touch
            </EnquireLink>
          )}
          .
        </p>
      </PageHero>

      <section className="section">
        <div className="shell">
          <dl className="measure" style={{ borderTop: "1px solid var(--hairline)" }}>
            {faq.map((item) => (
              <div
                key={item.question}
                style={{ paddingBlock: "1.25rem", borderBottom: "1px solid var(--hairline)" }}
              >
                <dt className="type-display" style={{ fontSize: "var(--step-1)" }}>
                  <h2 style={{ font: "inherit", letterSpacing: "inherit", color: "inherit" }}>
                    {item.question}
                  </h2>
                </dt>
                <dd className="mt-2" style={{ margin: 0 }}>
                  {item.answer}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </main>
  );
}
