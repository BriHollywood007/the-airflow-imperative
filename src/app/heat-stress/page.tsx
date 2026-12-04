import { Answer, Ask, Crumb, Qa, Related, SourceLink, Sources } from "@/components/article";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "How to Cool Warehouse Employees and Manage Heat Exposure",
  description:
    "Measure docks, packing lines, and fixed stations, then compare broad HVLS airflow with targeted fans without dropping the heat-safety plan.",
  path: "/heat-stress/",
});

export default function HeatStressPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-10 px-5 py-12 md:px-8">
      <Crumb current="Heat stress" />
      <header>
        <h1 className="font-serif text-4xl text-navy md:text-5xl">How to cool warehouse employees and manage heat exposure</h1>
        <Answer>
          Measure conditions at docks, packing lines, and fixed automation stations. Where conditions support fan use, compare broad airflow from industrial HVLS fans with targeted air movement at individual stations. A recirculating fan generally leaves room air temperature unchanged. Use the site’s heat assessment to choose appropriate controls and provide water, breaks, and cool recovery areas.
        </Answer>
      </header>
      <section id="evidence">
        <h2 className="font-serif text-2xl text-navy">What does the evidence say about workplace heat?</h2>
        <div className="mt-4 space-y-4 leading-7 text-ink-soft">
          <p>
            A 2018 meta-analysis found a pooled 35% of workers in the included heat-stress conditions experienced occupational heat strain during or at the end of a shift. In a separate pooled analysis, 30% showed productivity loss. These percentages describe proportions of workers in the underlying studies, with substantial variation across settings.
          </p>
          <p>
            A California workers’ compensation analysis found excess injuries on hotter days, including industries that often work indoors.
          </p>
        </div>
      </section>
      <Qa q="When are fans useful for heat stress?">
        <p>
          Air movement may support cooling under suitable conditions. OSHA’s guidance describes limits when ambient temperature approaches typical skin temperature of around 95°F. Treat that figure as context. The assessment still depends on heat, humidity, radiant load, work intensity, clothing, and worker exposure.
        </p>
        <p>
          Assess conditions through the site safety program. Use the appropriate mix of engineering controls, acclimatization, hydration, recovery breaks, training, and emergency response. Review applicable federal and state requirements separately.
        </p>
      </Qa>
      <section>
        <h2 className="font-serif text-2xl text-navy">Measurement checklist</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-7 text-ink-soft">
          <li>Air temperature, humidity, radiant heat, and airspeed in the occupied zone.</li>
          <li>Task workload, clothing, and how long people stay in the zone.</li>
          <li>Heat incidents and worker feedback by shift.</li>
        </ul>
      </section>
      <Qa q="How do I cool warehouse employees without air conditioning?">
        <p>
          Where conditions support fan use, compare broad airflow from industrial HVLS fans with targeted air movement at the stations where people work. A recirculating fan generally leaves the room’s air temperature unchanged, so keep water, breaks, and a cool recovery area in the heat plan.
        </p>
      </Qa>
      <Qa q="What is the best way to cool a packing station or loading dock?">
        <p>
          Measure the station first, then match the airflow to where people stand. A packing line or dock may need targeted air movement even when an HVLS fan covers the open floor. Confirm the conditions support fan use, and keep the site’s heat controls in place.
        </p>
      </Qa>
      <Sources>
        <SourceLink href="https://pubmed.ncbi.nlm.nih.gov/30526938/">Flouris et al., Lancet Planetary Health</SourceLink>
        <SourceLink href="https://www.iza.org/">Park, Pankratz and Behrer, IZA</SourceLink>
        <SourceLink href="https://www.osha.gov/emergency-preparedness/guides/heat-stress">OSHA heat stress guide</SourceLink>
        <SourceLink href="https://www.cdc.gov/niosh/heat-stress/recommendations/index.html">NIOSH heat recommendations</SourceLink>
      </Sources>
      <Ask label="Discuss your facility" />
      <Related
        links={[
          { href: "/productivity-retention/", label: "Heat, productivity, and employee comfort" },
          { href: "/industrial-airflow/", label: "Why industrial airflow matters" },
        ]}
      />
    </article>
  );
}
