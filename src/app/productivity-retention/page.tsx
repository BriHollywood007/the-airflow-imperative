import { Answer, Ask, Crumb, Qa, Related, SourceLink, Sources } from "@/components/article";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Heat, Productivity and Employee Comfort",
  description:
    "How heat studies connect to productivity and attendance, and why retention after a fan installation still has to be measured on site.",
  path: "/productivity-retention/",
});

export default function ProductivityPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-10 px-5 py-12 md:px-8">
      <Crumb current="Productivity and comfort" />
      <header>
        <h1 className="font-serif text-4xl text-navy md:text-5xl">Heat, productivity, and employee comfort</h1>
        <Answer>
          The stronger evidence is about heat strain, productivity, and attendance. Comfort is a plausible reason people stay, but the reviewed evidence does not show retention after a fan installation.
        </Answer>
      </header>
      <Qa q="How does heat affect industrial productivity?">
        <p>
          Research using selected Indian manufacturers found lower productivity and more absenteeism on hot days, with climate control mitigating productivity losses in the studied settings. Its separate national factory panel estimated about 2% lower annual output per additional degree Celsius. Use that result to explain why measuring heat exposure and production together matters.
        </p>
        <p>
          Garment factory research in Bangladesh adds a field-based example of localized thermal conditions and preferences. A multinational industrial field study analyzed 603 full shifts to estimate heat- and cold-related work time loss. These studies cover distinct outcomes and stay separate here.
        </p>
      </Qa>
      <Qa q="Can a more comfortable warehouse improve retention?">
        <p>
          In a Manufacturing Institute and American Psychological Association survey of 578 employees from five manufacturers, 83% cited enjoying the work and 79% cited stability or job security as reasons for staying. Family-oriented culture (69%) and fit with other life demands (68%) also mattered. The sample was voluntary, and the survey did not isolate thermal conditions or track retention after cooling changes.
        </p>
        <p>
          Track recurring comfort complaints, absenteeism, applications, voluntary turnover, and exit-interview themes by building and shift. Compare matched zones or facilities across a similar season. Account for pay, supervision, shift changes, and labor-market conditions. Keep modeled replacement-cost savings out of the base case until your data support them.
        </p>
      </Qa>
      <section id="checklist">
        <h2 className="font-serif text-2xl text-navy">Measurement checklist</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-7 text-ink-soft">
          <li>Good units, errors, downtime, and overtime by zone and shift.</li>
          <li>Absenteeism and voluntary turnover for the same zones.</li>
          <li>Comfort complaints and exit-interview themes, kept separate from the production counts.</li>
        </ul>
      </section>
      <Sources>
        <SourceLink href="https://doi.org/10.1086/713733">Somanathan et al., Journal of Political Economy</SourceLink>
        <SourceLink href="https://shura.shu.ac.uk/26116/">Garment factory thermal comfort field research</SourceLink>
        <SourceLink href="https://pubmed.ncbi.nlm.nih.gov/39965897/">Workplace Environmental Labor Loss study</SourceLink>
        <SourceLink href="https://www.themanufacturinginstitute.org/">Manufacturing Engagement and Retention Study</SourceLink>
      </Sources>
      <Ask label="Discuss your facility" />
      <Related
        links={[
          { href: "/heat-stress/", label: "Warehouse heat stress and worker safety" },
          { href: "/research/", label: "Research library" },
        ]}
      />
    </article>
  );
}
