import Link from "next/link";
import { Answer, Ask, Crumb, Qa, Related, SourceLink, Sources } from "@/components/article";
import { articleJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "How to Build a Business Case for Industrial Airflow",
  description:
    "Start with the cost you can see, link it to a dollar measure, and test one airflow change in a representative zone.",
  path: "/industrial-airflow/",
});

const rows = [
  ["Can heat disrupt output?", "Good units per paid hour, errors, downtime and overtime by zone and shift", "Throughput, production cost, and potential revenue if demand and capacity support it"],
  ["Are people comfortable and protected?", "Air temperature, humidity, radiant heat, airspeed, task workload, heat incidents, and worker feedback", "Working conditions, safety, and possible absence or replacement costs"],
  ["Can we protect inventory?", "Dew point, surface temperature, humidity excursions, write-offs, and packaging damage by location", "Product loss and inventory cost, with Finance classifying the cost"],
  ["Can we use less energy?", "Weather-normalized gas and electricity, fan kWh, HVAC runtime, and occupied-zone comfort", "Heating and cooling expense and emissions"],
];

export default function IndustrialAirflowPage() {
  const jsonLd = articleJsonLd({
    title: "How to Build a Business Case for Industrial Airflow",
    description: metadata.description as string,
    path: "/industrial-airflow/",
  });
  return (
    <article className="mx-auto max-w-3xl space-y-10 px-5 py-12 md:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Crumb current="Industrial airflow" />
      <header>
        <h1 className="font-serif text-4xl text-navy md:text-5xl">How to build a business case for industrial airflow</h1>
        <Answer>
          Start with the cost you can see. Are hot shifts missing shipment targets? Is the roof zone warm while employees at floor level still need heat? Link the problem to a dollar measure and test one change in a representative zone. Value additional sales at incremental contribution margin. Value delivering the same volume with less overtime at avoided overtime cost. Count each benefit once.
        </Answer>
      </header>
      <p className="leading-7 text-ink-soft">
        Air circulators move air already inside the building. Ventilation brings in or exhausts air. Air conditioning removes heat and often moisture. Air movement can help people feel cooler and can mix air across a space. Its value depends on where the air moves, the conditions people work in, and how the building is operated.
      </p>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
          <caption className="mb-3 text-left font-serif text-2xl text-navy">Business question, measurement, and financial case</caption>
          <thead>
            <tr className="border-b border-navy text-navy">
              <th className="py-2 pr-3">Business question</th>
              <th className="py-2 pr-3">What to measure</th>
              <th className="py-2">Where it can affect the financial case</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row[0]} className="border-b border-line align-top">
                {row.map((cell) => (
                  <td key={cell} className="py-3 pr-3 leading-6 text-ink-soft">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Qa q="Can a fan cool a warehouse without air conditioning?">
        <p>
          Moving air can improve how workers feel by increasing heat exchange and sweat evaporation under suitable conditions. A circulation fan generally does not reduce the building’s dry-bulb temperature. Evaluate humidity, radiant heat, and the actual occupied zone. Use the site heat plan to decide which controls are appropriate.
        </p>
      </Qa>
      <section>
        <h2 className="font-serif text-2xl text-navy">What to measure first</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-7 text-ink-soft">
          <li>Name the outcome: heat, winter evenness, cooling demand, or inventory conditions.</li>
          <li>Record temperature, humidity, and airspeed in the occupied zone, not only at the thermostat.</li>
          <li>Separate circulation from ventilation and from air conditioning.</li>
          <li>Quality and rework, on-time shipping, and expedite costs.</li>
          <li>Attendance and temporary staffing costs.</li>
          <li>Heat incidents, tracked as a worker-protection outcome.</li>
        </ul>
      </section>
      <Qa q="How do I calculate industrial fan ROI?">
        <p>
          Start with the cost you can see, link it to a dollar measure, and test one change in a representative zone. Value additional sales at incremental contribution margin. Value delivering the same volume with less overtime at the overtime cost you avoid. Subtract fan electricity, and count each benefit once.
        </p>
      </Qa>
      <Sources>
        <SourceLink href="https://www.osha.gov/emergency-preparedness/guides/heat-stress">OSHA heat stress guide</SourceLink>
        <SourceLink href="https://www.cdc.gov/niosh/heat-stress/recommendations/index.html">NIOSH heat recommendations</SourceLink>
      </Sources>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Ask label="Assess your facility" />
        <Link href="/hvls-fans/compare/" className="inline-block border border-navy px-5 py-3 text-center text-sm text-navy">
          Compare industrial fans
        </Link>
      </div>
      <Related
        links={[
          { href: "/heat-stress/", label: "Warehouse heat stress and worker safety" },
          { href: "/energy/", label: "Heating and cooling energy" },
          { href: "/winter-destratification/", label: "Winter destratification" },
        ]}
      />
    </article>
  );
}
