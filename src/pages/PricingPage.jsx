import { PageHero } from "../components/Layout";
import { pricing } from "../data/siteData";

export function PricingPage({
  activePrice,
  setActivePrice,
  query,
  setQuery,
  filteredPrices,
}) {
  return (
    <PageHero
      title="Transparent Price List"
      text="Searchable appliance service and spare parts pricing. Final quote is confirmed after inspection."
    >
      <section className="section-shell section-block">
        <div className="price-toolbar">
          <div className="tabs">
            {Object.keys(pricing).map((tab) => (
              <button
                className={activePrice === tab ? "active" : ""}
                key={tab}
                onClick={() => setActivePrice(tab)}
                type="button"
              >
                {tab}
              </button>
            ))}
          </div>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search parts or service"
          />
        </div>
        <p className="labour-note mb-2">
          All spare part jobs include labour charge where applicable.
        </p>
        <div className="price-table">
          {filteredPrices.map(([item, amount]) => (
            <div className="price-row" key={item}>
              <span>{item}</span>
              <strong>{amount}</strong>
            </div>
          ))}
        </div>
      </section>
    </PageHero>
  );
}
