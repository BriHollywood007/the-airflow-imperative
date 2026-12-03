import { Answer, Ask, Crumb, Qa, Related, SourceLink, Sources } from "@/components/article";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Warehouse Heat Stress and Worker Safety",
  description:
    "What occupational heat research measured, and when air movement may support cooling without replacing a heat-safety program.",
  path: "/heat-stress/",
});

export default function HeatStressPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-10 px-5 py-12 md:px-8">
      <Crumb current="Heat stress" />
      <header>
        <h1 className="font-serif text-4xl text-navy md:text-5xl">Warehouse heat stress and worker safety</h1>
        <Answer>
          Heat affects health, work capacity, and injury risk. The studies below describe workers in hot conditions. Neither one measures the injury reduction from installing an industrial fan.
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
      <Sources>
        <SourceLink href="https://pubmed.ncbi.nlm.nih.gov/30526938/">Flouris et al., Lancet Planetary Health</SourceLink>
        <SourceLink href="https://www.iza.org/">Park, Pankratz and Behrer, IZA</SourceLink>
        <SourceLink href="https://www.osha.gov/emergency-preparedness/guides/heat-stress">OSHA heat stress guide</SourceLink>
        <SourceLink href="https://www.cdc.gov/niosh/">NIOSH workplace recommendations</SourceLink>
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
