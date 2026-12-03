import Link from "next/link";
import { Answer, Ask, Crumb, Qa, Related, SourceLink, Sources } from "@/components/article";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "HVLS Fan IP Ratings, VFDs and Electrical Warranties",
  description:
    "What IP55, IP56, IP65, and IP66 describe, what a VFD does, and why a shorter electrical warranty is a cost question rather than a failure-rate claim.",
  path: "/hvls-fans/ip-ratings-vfds/",
});

export default function IpPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-10 px-5 py-12 md:px-8">
      <Crumb current="IP ratings and VFDs" />
      <header>
        <h1 className="font-serif text-4xl text-navy md:text-5xl">HVLS fan IP ratings, VFDs, and electrical warranties</h1>
        <Answer>
          An ingress protection rating describes protection provided by a specified enclosure under standardized tests. Confirm which assembly carries the rating before you treat it as a washdown or dust specification for the installed fan.
        </Answer>
      </header>
      <Qa q="What does the IP rating on an industrial fan mean?">
        <p>
          Under IEC 60529, the first digit describes access and solid-particle protection, and the second describes water protection. A first digit of 5 describes dust protection with limited permitted ingress. A 6 describes dust-tight protection. A second digit of 5 describes water jets, and a 6 describes powerful water jets. IP55, IP56, IP65, and IP66 describe different combinations.
        </p>
        <p>
          Confirm which assembly carries the rating: motor, external drive enclosure, controller, cable entry, or another component.
        </p>
      </Qa>
      <Qa q="What is a VFD and what can cause it to fail?">
        <p>
          A variable frequency drive controls the speed of a compatible AC motor by varying the frequency and voltage supplied to it. Some fan designs use a different integrated electronic drive or controller. Drive electronics have operating limits for temperature, humidity, and environmental exposure. Heat buildup, contamination, condensation, and electrical disturbances can contribute to faults or failures. A drive failure can stop the fan.
        </p>
        <p>
          Check the approved enclosure configuration, heat rejection, ambient limits, cable entries, service access, part availability, and qualified electrical support. IP alone does not establish suitability for condensation, corrosion, hazardous locations, cleaning chemicals, or every washdown method.
        </p>
      </Qa>
      <Qa q="Does a short electrical warranty mean the drive is likely to fail?">
        <p>
          Warranty duration describes contractual coverage. A shorter electrical term can transfer replacement expense to the buyer sooner. It does not establish a failure rate. Ask for component-level warranty terms, documented environmental limits, service response, parts availability, and maintenance instructions. Price the likely repair, including access, labor, and downtime. Verify that a quoted IP rating applies to the equipment as installed.
        </p>
      </Qa>
      <section>
        <h2 className="font-serif text-2xl text-navy">Buying checklist</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-7 text-ink-soft">
          <li>Which assembly is rated, and to which IP code.</li>
          <li>Drive or controller type, ambient limits, and how heat leaves the enclosure.</li>
          <li>Electrical warranty term, labor, and what installation qualifies.</li>
          <li>Parts lead time, lift access, and who is qualified to service the drive.</li>
        </ul>
      </section>
      <Sources>
        <SourceLink href="https://webstore.iec.ch/en/publication/2447">IEC 60529</SourceLink>
        <SourceLink href="https://www.se.com/us/en/faqs/FA226365/">Schneider Electric humidity guidance</SourceLink>
        <SourceLink href="https://new.abb.com/">ABB drive enclosure and condensation guidance</SourceLink>
      </Sources>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Link href="/hvls-fans/compare/" className="bg-navy px-5 py-3 text-center text-sm text-white">
          Compare component coverage
        </Link>
        <Ask />
      </div>
      <Related links={[{ href: "/hvls-fans/", label: "What is an HVLS fan" }]} />
    </article>
  );
}
