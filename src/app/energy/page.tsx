import Link from "next/link";
import { Answer, Ask, Crumb, Qa, Related, SourceLink, Sources } from "@/components/article";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Can HVLS Fans Lower Warehouse Energy Costs?",
  description:
    "Compare weather-normalized HVAC use before and after the change, then subtract fan electricity at your actual utility rates.",
  path: "/energy/",
});

export default function EnergyPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-10 px-5 py-12 md:px-8">
      <Crumb current="Energy" />
      <header>
        <h1 className="font-serif text-4xl text-navy md:text-5xl">Can HVLS fans lower warehouse energy costs?</h1>
        <Answer>
          Compare weather-normalized HVAC use before and after the change. In conditioned facilities, test whether a higher summer cooling setpoint can maintain required work and storage conditions. In winter, test how much energy you save by mixing and circulating hot air to destratify the space. Subtract fan electricity and use actual utility rates to estimate net savings.
        </Answer>
      </header>
      <Qa q="Can fans let you raise the thermostat?">
        <p>
          In a California Energy Commission and UC Berkeley CBE study, four affordable multifamily sites used connected ceiling fans and thermostats. The project reported 39% aggregate, building-size-normalized cooling-season compressor energy savings. Big Ass Fans contributed in-kind support. Describe that finding with its setting. It is not a warehouse result.
        </p>
        <p>
          In a separate Singapore zero-energy office study, researchers evaluated thermal comfort and energy with fans. Treat both as design evidence and validate at the facility before forecasting.
        </p>
      </Qa>
      <section>
        <h2 className="font-serif text-2xl text-navy">Winter heating savings on the P&amp;L</h2>
        <div className="mt-3 space-y-3 leading-7 text-ink-soft">
          <p>
            A warehouse can spend money heating air that collects near the roof while the floor remains cool. Moving some of that heat back into the occupied zone can reduce the natural gas needed to maintain the working temperature. In one Toronto-area warehouse test, researchers reported 19.3% lower gas use. In a separate Kentucky hangar test, weather-normalized gas use fell about 29% between the fan-off and fan-on periods. Treat those figures as evidence of an opportunity to measure at your facility.
          </p>
          <p>
            <Link href="/winter-destratification/#field-evidence" className="text-copper underline underline-offset-4">
              See the winter field studies
            </Link>
          </p>
        </div>
      </section>
      <section>
        <h2 className="font-serif text-2xl text-navy">How to estimate the opportunity for your facility</h2>
        <ol className="mt-3 list-decimal space-y-3 pl-5 leading-7 text-ink-soft">
          <li>Establish the baseline. Record temperatures near the roof and at working height. Collect heating gas use, outdoor temperatures, thermostat settings, and operating schedules. Separate heating gas from process gas where possible.</li>
          <li>Compare similar operating periods. Log the same temperatures and gas use with fans operating. Normalize for weather and account for changes in occupancy, schedules, and thermostat settings.</li>
          <li>Translate the change into dollars. Multiply avoided therms by the avoidable gas rate. Subtract the added fan electricity and any incremental maintenance. Use the resulting net annual operating savings when evaluating payback on equipment and installation.</li>
        </ol>
        <p className="mt-4 border border-line bg-white p-4 text-sm leading-6 text-ink-soft">
          Illustrative calculation, not a site result: a site that avoids 4,000 therms at $1.00 per therm saves $4,000 in gas charges. If the fans add 2,000 kWh at $0.12 per kWh, that is $240 in additional electricity. Net energy savings are $3,760 per year before maintenance and installation costs.
        </p>
      </section>
      <Qa q="What did TJX report?">
        <p>
          TJX publicly reports using HVLS fans in some distribution centers and stores. That is an adoption statement. No public site-level study was found that independently documents a thermostat and energy result. Ask TJX or the original project team for a releasable report, metering period, controls, and measurement method before posting a savings figure.
        </p>
      </Qa>
      <Qa q="How do I estimate net savings and carbon?">
        <p>
          Meter or model HVAC electricity avoided, subtract added fan kWh, and price the net electricity at the applicable tariff. Calculate gas savings separately using weather-normalized consumption, production schedules, and utility rates. Include installation, commissioning, and maintenance in the payback calculation.
        </p>
        <p>
          Illustration only: 20,000 kWh of verified HVAC electricity avoided minus 3,000 kWh of added fan use gives 17,000 net kWh. At $0.12 per kWh that is $2,040 per year in energy charges, before demand charges. At an assumed 0.35 kg CO₂e per kWh that is about 6 metric tons CO₂e. Replace every assumption with site values. Use the appropriate regional inventory factor for reporting, or a separately documented marginal factor for avoided emissions. Keep gas emissions separate.
        </p>
      </Qa>
      <Sources>
        <SourceLink href="https://cbe.berkeley.edu/research/guidebook-on-fans-for-cooling-people/">UC Berkeley CBE guidebook on fans</SourceLink>
        <SourceLink href="https://www.energy.ca.gov/">California Energy Commission</SourceLink>
        <SourceLink href="https://www.sciencedirect.com/">Singapore office study, ScienceDirect</SourceLink>
        <SourceLink href="https://www.tjx.com/">TJX corporate responsibility reporting</SourceLink>
        <SourceLink href="https://www.epa.gov/egrid">EPA eGRID</SourceLink>
        <SourceLink href="https://iifiir.org/en/fridoc/cold-weather-destratification-energy-savings-of-a-warehousing-facility-26667">Toronto warehouse abstract</SourceLink>
      </Sources>
      <Ask label="Estimate energy impact" />
      <Related
        links={[
          { href: "/winter-destratification/", label: "Winter destratification" },
          { href: "/hvls-fans/compare/", label: "Compare 24-foot fans" },
        ]}
      />
    </article>
  );
}
