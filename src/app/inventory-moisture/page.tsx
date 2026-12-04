import { Answer, Ask, Crumb, Qa, Related, SourceLink, Sources } from "@/components/article";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "How Warehouse Condensation Damages Inventory",
  description:
    "Compare surface temperature with dew point, map the damage, and treat air circulation as one control among the moisture sources you still have to address.",
  path: "/inventory-moisture/",
});

export default function InventoryPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-10 px-5 py-12 md:px-8">
      <Crumb current="Inventory and moisture" />
      <header>
        <h1 className="font-serif text-4xl text-navy md:text-5xl">How warehouse condensation damages inventory</h1>
        <Answer>
          Condensation forms when humid air touches a surface colder than its dew point. Compare surface temperature and dew point at docks, racks, and cold surfaces, then map actual damage and write-offs. Air circulation can support drying in suitable conditions and warming of concrete slabs and product surfaces. Address moisture entering the building and maintain all product-specific temperature, humidity, and cold-chain controls.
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
      <Qa q="Does air circulation help with warehouse condensation?">
        <p>
          It can, when it helps dry suitable surfaces or warm slabs and product that would otherwise stay colder than the dew point. Condensation still forms when humid air meets a colder surface, so measure both temperatures and keep addressing moisture that enters the building.
        </p>
      </Qa>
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
