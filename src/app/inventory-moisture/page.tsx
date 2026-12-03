import { Answer, Ask, Crumb, Qa, Related, SourceLink, Sources } from "@/components/article";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Warehouse Condensation and Inventory Protection",
  description:
    "How air movement relates to stagnant zones and moisture, and what to measure before claiming that a fan protected inventory.",
  path: "/inventory-moisture/",
});

export default function InventoryPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-10 px-5 py-12 md:px-8">
      <Crumb current="Inventory and moisture" />
      <header>
        <h1 className="font-serif text-4xl text-navy md:text-5xl">Warehouse condensation and inventory protection</h1>
        <Answer>
          Managing air movement can help reduce stagnant zones, even out conditions, and support drying when the surrounding air can take up moisture. Condensation can still form when humid air meets a surface below its dew point.
        </Answer>
      </header>
      <Qa q="Can airflow help protect inventory?">
        <p>
          Monitor dock and storage zones, surface temperature, product-specific temperature and humidity limits, and actual damage. Investigate humid infiltration, leaks, refrigeration, packaging, and storage practices. Maintain required cold-chain, sanitation, and humidity controls separately.
        </p>
        <p>
          Report avoided write-offs using observed losses and the accounting treatment approved by Finance.
        </p>
      </Qa>
      <section>
        <h2 className="font-serif text-2xl text-navy">What to measure</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-7 text-ink-soft">
          <li>Dew point and surface temperature at the locations where damage shows up.</li>
          <li>Humidity excursions by dock door, storage aisle, and cold zone.</li>
          <li>Write-offs and packaging damage, classified with Finance.</li>
        </ul>
      </section>
      <Sources>
        <SourceLink href="https://www.epa.gov/indoor-air-quality-iaq">EPA moisture-control guidance</SourceLink>
      </Sources>
      <Ask label="See what to measure" />
      <Related
        links={[
          { href: "/industrial-airflow/", label: "Why industrial airflow matters" },
          { href: "/energy/", label: "Heating and cooling energy" },
        ]}
      />
    </article>
  );
}
