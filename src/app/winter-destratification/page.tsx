import { Answer, Ask, Crumb, Related, SourceLink, Sources } from "@/components/article";
import { NoFanDiagram } from "@/components/stratification";
import { studies } from "@/content/studies";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "How Warehouse Destratification Can Reduce Heating Costs",
  description:
    "Test manufacturer-approved fan speeds and directions, then measure roof and floor temperatures, workstation airspeed, heating use, and fan electricity.",
  path: "/winter-destratification/",
});

const assetBase = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const diagrams = [
  {
    src: `${assetBase}/diagrams/home-ceiling-fan-reverse.png`,
    alt: "A home ceiling fan in reverse. Air moves up at the fan, across the ceiling, down the nearby walls, and back across the occupied zone.",
    caption: "Nearby walls guide warmer air down toward the occupied zone.",
  },
  {
    src: `${assetBase}/diagrams/warehouse-fan-forward.png`,
    alt: "A warehouse fan in slow forward mode. The fan directs warmer air down and spreads it across the occupied zone.",
    caption: "The fan directs warmer air down and spreads it across the occupied zone.",
  },
  {
    src: `${assetBase}/diagrams/warehouse-fan-reverse.png`,
    alt: "A warehouse fan in reverse. Warm air travels along the ceiling and down the far walls, while a cooler return flow moves across the floor. In open warehouses, high ceilings and wide bays can keep warm air from reaching the floor as it mixes and cools.",
    caption: "In open warehouses, high ceilings and wide bays can keep warm air from reaching the floor as it mixes and cools.",
  },
];

const winterStudies = studies.filter((study) => study.topic === "Winter heating and destratification");

export default function WinterPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-10 px-5 py-12 md:px-8">
      <Crumb current="Winter destratification" />
      <header>
        <h1 className="font-serif text-4xl text-navy md:text-5xl">How warehouse destratification can reduce heating costs</h1>
        <Answer>
          Warm air can collect near the roof while the occupied zone still calls for heat. That is inefficient for the heater and the building: heat stays trapped at the ceiling and can leave through the roof. Test manufacturer-approved fan speeds and directions. Measure roof and floor temperatures, airspeed at workstations, heating use, and fan electricity.
        </Answer>
      </header>
      <p className="leading-7 text-ink-soft">
        In a small room, reverse operation can pull air upward and return it along nearby walls. In a wide high-bay facility, slow forward flow can deliver mixing directly below the fan while limiting drafts if the fan has a low enough minimum speed. Reverse can work where return paths and geometry support it. Air can mix and lose momentum along a long return path. The diagrams use forward and downward, and reverse and upward, so the direction stays clear regardless of viewpoint. The paths are conceptual.
      </p>
      <NoFanDiagram />
      <section id="field-evidence">
        <h2 className="font-serif text-2xl text-navy">What field studies measured when fans moved heat down</h2>
        <p className="mt-3 leading-7 text-ink-soft">
          In a heated warehouse or hangar, air near the roof can be substantially warmer than air where people work. Destratification fans mix those layers. The business opportunity is to maintain the temperature needed in the occupied zone while using less fuel to heat the building. These studies show what happened in different facilities and how the researchers measured it. Measured temperatures, reported fuel changes, and projected annual savings are labeled separately.
        </p>
        <div className="mt-6 space-y-4">
          {winterStudies.map((study) => (
            <article key={study.id} id={study.id} className="border border-line bg-white p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-copper">{study.type}</p>
              <h3 className="mt-2 font-serif text-xl text-navy">{study.name}</h3>
              <p className="mt-2 text-sm leading-6 text-ink-soft">{study.facility}</p>
              <p className="mt-2 leading-7 text-ink-soft">{study.number}</p>
              <p className="mt-2 text-sm leading-6 text-ink-soft">{study.limitation}</p>
              <a href={study.href} className="mt-3 inline-block text-sm text-copper underline underline-offset-4">
                {study.linkLabel}
              </a>
            </article>
          ))}
        </div>
      </section>
      <section>
        <h2 className="font-serif text-2xl text-navy">Fan-direction diagrams</h2>
        <div className="mt-4 space-y-6">
          {diagrams.map((diagram) => (
            <figure key={diagram.src} className="border border-line bg-white p-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={diagram.src} alt={diagram.alt} className="h-auto w-full" />
              <figcaption className="mt-2 text-sm leading-6 text-ink-soft">{diagram.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>
      <section>
        <h2 className="font-serif text-2xl text-navy">What to log in a site test</h2>
        <p className="mt-3 leading-7 text-ink-soft">
          Log indoor temperatures at consistent roof and occupied-zone points, plus outdoor temperature, heater runtime, fan speed, and input power. Compare baseline and operating modes across similar schedules and outdoor conditions. Report the measured gap at each height and any draft complaints. As a calculation example, a roof sensor at 75°F and an occupied-zone sensor at 61°F indicate a 14°F vertical difference, regardless of the thermostat reading. Those two values are illustrative.
        </p>
      </section>
      <Sources>
        <SourceLink href="https://handbook.ashrae.org/Handbooks/A19/IP/A19_Ch59/a19_ch59_ip.aspx">ASHRAE warehouse airflow and destratification</SourceLink>
        {winterStudies.map((study) => (
          <SourceLink key={study.id} href={study.href}>
            {study.name}
          </SourceLink>
        ))}
      </Sources>
      <Ask label="Discuss your facility" />
      <Related
        links={[
          { href: "/energy/", label: "Heating and cooling energy" },
          { href: "/research/", label: "Research library" },
        ]}
      />
    </article>
  );
}
