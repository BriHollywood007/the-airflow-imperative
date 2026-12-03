import { Answer, Ask, Crumb, Qa, Related, SourceLink, Sources } from "@/components/article";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "What Is an HVLS Fan?",
  description:
    "What a high-volume, low-speed fan does in a large building, and how to compare installed cost instead of the unit price alone.",
  path: "/hvls-fans/",
});

export default function HvlsPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-10 px-5 py-12 md:px-8">
      <Crumb current="HVLS fans" />
      <header>
        <h1 className="font-serif text-4xl text-navy md:text-5xl">What is an HVLS fan?</h1>
        <Answer>
          An HVLS fan is a large-diameter air circulator used to move air through large spaces at relatively low rotational speeds. Use it where the measured airflow pattern fits the task, such as improving comfort across an occupied zone or mixing warmer ceiling air in winter.
        </Answer>
      </header>
      <p className="leading-7 text-ink-soft">
        Evaluate localized fans, ventilation, and HVAC alongside HVLS for zone-specific loads and air-quality requirements. Diameter, mounting height, obstacles, and minimum speed change what people feel at the floor.
      </p>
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
