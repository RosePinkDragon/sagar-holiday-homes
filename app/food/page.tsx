import type { Metadata } from "next";
import { food, pageMetadata, pages } from "@/content/property";
import PageHero from "../components/PageHero";

/**
 * BRIEF §6 wants per-head prices published; the owner's decision
 * (food.menu, content/property.ts) was not to publish them online, so this
 * page says that plainly rather than showing a placeholder number.
 */

export function generateMetadata(): Metadata {
  return pageMetadata(pages.food, "pages.food");
}

export default function FoodPage() {
  return (
    <main>
      <PageHero photo="kitchen-counter" title="Food: cook your own, or order in">
        <p>
          {food.kitchen.value}. {food.cook.value}, for home-style Konkani food
          and local seafood on request.
        </p>
      </PageHero>

      <section className="section">
        <div className="shell">
          <div className="split">
            <h2 className="type-display" style={{ fontSize: "var(--step-2)" }}>
              Prices
            </h2>
            <p className="measure">
              Dishes are priced one by one, not as a package. Seafood is{" "}
              {food.seafoodPricing.value.toLowerCase()}. Menu cards are handed to
              you at the villa; prices are not published online yet.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="split">
            <h2 className="type-display" style={{ fontSize: "var(--step-2)" }}>
              Ordering
            </h2>
            <p className="measure">
              You pay the cook directly, not the villa. Tell the cook a meal
              ahead when you can; plans change and that is fine.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
