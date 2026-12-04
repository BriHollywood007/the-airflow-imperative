import Link from "next/link";
import { Answer, Ask, Crumb, Qa, Related, SourceLink, Sources } from "@/components/article";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "When Should a Warehouse Use Industrial HVLS Fans?",
  description:
    "HVLS fans push a column of air to the floor and spread it across open areas. Racks and enclosed stations change whether that air reaches the work.",
  path: "/hvls-fans/",
});

export default function HvlsPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-10 px-5 py-12 md:px-8">
      <Crumb current="HVLS fans" />
      <header>
        <h1 className="font-serif text-4xl text-navy md:text-5xl">When should a warehouse use industrial HVLS fans?</h1>
        <Answer>
          HVLS fans move air across broad areas. Racks, mezzanines, and enclosed stations can change coverage. Use them for cooling in large open areas. An HVLS fan pushes a column of air to the floor. When that air hits the floor, it spreads horizontally and can move fast enough to cool people working in the space. Compare the airspeed delivered at workstations, installation constraints, power, controls, and maintenance.
        </Answer>
      </header>
      <p className="leading-7 text-ink-soft">
        Evaluate localized fans, ventilation, and HVAC alongside HVLS for zone-specific loads and air-quality requirements. Diameter, mounting height, obstacles, and minimum speed change what people feel at the floor.
      </p>
      <p>
        <Link href="/hvls-fans/compare/" className="text-copper underline underline-offset-4">
          Compare 24-foot industrial HVLS fans
        </Link>
      </p>
      <Qa q="How do I size an HVLS fan for a warehouse with high racks?">
        <p>
          Size it from the airspeed that reaches the workstations, not from open floor area alone. Racks, mezzanines, and enclosed stations change how far the air travels. Compare that airspeed with installation constraints, power, controls, and maintenance before you choose a diameter.
        </p>
      </Qa>
      <Qa q="How much do industrial ceiling fans cost?">
        <p>
          Compare installed quotes for the same outcome. Include the fan and controls, mounting, wiring, lift access, commissioning, maintenance, and expected service costs. The cheapest unit can cost more to install or maintain. Ask the vendor to show how the proposed configuration meets your airspeed or destratification goal.
        </p>
      </Qa>
      <section>
        <h2 className="font-serif text-2xl text-navy">U.S. manufacturer shortlist</h2>
        <p className="mt-3 leading-7 text-ink-soft">
          The first comparison uses Big Ass Fans, Greenheck, Hunter Industrial, and Rite-Hite because those 24-foot catalog points were verified for this review. MacroAir and 4Front/Kelley are on the directory seed and are not in the 24-foot table yet. Serco, Entrematic, Patterson, SkyBlade, Canarm, and other candidates need an official catalog or an AMCA listing, plus a check of current brand ownership, before they are listed. Private labels and distributors stay separate. This is a U.S. first-release shortlist.
        </p>
      </section>
      <Sources>
        <SourceLink href="https://macroairfans.com/support/warranty/">MacroAir warranty</SourceLink>
        <SourceLink href="https://www.amca.org/certified-listed/products.html?c=3418">4Front AMCA listings</SourceLink>
        <SourceLink href="https://www.amca.org/">ANSI/AMCA 230-23, AMCA</SourceLink>
        <SourceLink href="https://cbe.berkeley.edu/research/guidebook-on-fans-for-cooling-people/">UC Berkeley CBE guidebook on fans</SourceLink>
        <SourceLink href="https://handbook.ashrae.org/Handbooks/A19/IP/A19_Ch59/a19_ch59_ip.aspx">ASHRAE warehouse airflow and destratification</SourceLink>
      </Sources>
      <Ask label="Compare models" />
      <Related
        links={[
          { href: "/hvls-fans/compare/", label: "Compare 24-foot industrial HVLS fans" },
          { href: "/hvls-fans/ip-ratings-vfds/", label: "IP ratings, VFDs, and electrical warranties" },
        ]}
      />
    </article>
  );
}
