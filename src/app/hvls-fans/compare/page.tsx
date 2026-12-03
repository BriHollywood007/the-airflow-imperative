import Link from "next/link";
import { Ask, Crumb, SourceLink, Sources } from "@/components/article";
import { comparisonDate, fans } from "@/content/fans";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Compare 24-Foot Industrial HVLS Fans",
  description:
    "Published airflow, power, and component warranty coverage for four 24-foot HVLS fans, with gaps marked where a quote is still required.",
  path: "/hvls-fans/compare/",
});

export default function ComparePage() {
  return (
    <article className="mx-auto max-w-6xl space-y-10 px-5 py-12 md:px-8">
      <div className="max-w-3xl">
        <Crumb current="Compare 24-foot fans" />
        <h1 className="mt-4 font-serif text-4xl text-navy md:text-5xl">Compare 24-foot industrial HVLS fans</h1>
        <p className="mt-4 text-lg leading-8 text-ink">
          Compare published airflow, power, and component warranty coverage for four 24-foot high-volume, low-speed (HVLS) fans. Match the selected configuration to your site and ask for occupied-zone airspeed data before choosing.
        </p>
        <p className="mt-4 text-sm text-ink-soft">Comparison date: {comparisonDate}. Reviewed in the United States.</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a href="#selection" className="bg-navy px-5 py-3 text-center text-sm text-white">
            Review the selection checklist
          </a>
          <Link href="/contact/" className="border border-navy px-5 py-3 text-center text-sm text-navy">
            Ask an airflow question
          </Link>
        </div>
      </div>

      <p className="max-w-3xl text-sm leading-6 text-ink-soft">
        <a href="#selection" className="text-copper underline underline-offset-4">
          How this comparison was built
        </a>
        . The table is alphabetical. Filters by size and published enclosure type will be added when more models are verified to the same standard. Quote confirmation needed is marked on every row that does not have a confirmed enclosure for the installed assembly.
      </p>

      <div className="hidden overflow-x-auto md:block">
        <table className="w-full border-collapse text-left text-sm">
          <caption className="mb-3 text-left font-serif text-2xl text-navy">Published catalog points and warranty terms</caption>
          <thead>
            <tr className="border-b border-navy">
              <th className="py-2 pr-4">24-foot model</th>
              <th className="py-2 pr-4">Published airflow and input power</th>
              <th className="py-2">Electrical warranty and ingress protection</th>
            </tr>
          </thead>
          <tbody>
            {fans.map((fan) => (
              <tr key={fan.model} className="border-b border-line align-top">
                <th className="py-4 pr-4 font-semibold text-navy">{fan.model}</th>
                <td className="py-4 pr-4 leading-6 text-ink-soft">
                  {fan.airflow}
                  <a href={fan.airflowHref} className="mt-2 block text-copper underline underline-offset-4">
                    {fan.airflowSource}
                  </a>
                </td>
                <td className="py-4 leading-6 text-ink-soft">
                  {fan.warranty}
                  <a href={fan.warrantyHref} className="mt-2 block text-copper underline underline-offset-4">
                    {fan.warrantySource}
                  </a>
                  <p className="mt-2 font-semibold text-navy">{fan.confirm}</p>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="space-y-4 md:hidden">
        {fans.map((fan) => (
          <article key={fan.model} className="border border-line bg-white p-4">
            <h2 className="font-serif text-xl text-navy">{fan.model}</h2>
            <h3 className="mt-3 text-sm font-semibold text-ink">Published airflow and input power</h3>
            <p className="mt-1 text-sm leading-6 text-ink-soft">{fan.airflow}</p>
            <a href={fan.airflowHref} className="mt-1 inline-block text-sm text-copper underline underline-offset-4">
              {fan.airflowSource}
            </a>
            <h3 className="mt-3 text-sm font-semibold text-ink">Electrical warranty and ingress protection</h3>
            <p className="mt-1 text-sm leading-6 text-ink-soft">{fan.warranty}</p>
            <a href={fan.warrantyHref} className="mt-1 inline-block text-sm text-copper underline underline-offset-4">
              {fan.warrantySource}
            </a>
            <p className="mt-2 text-sm font-semibold text-navy">{fan.confirm}</p>
          </article>
        ))}
      </div>

      <section id="selection" className="max-w-3xl scroll-mt-24">
        <h2 className="font-serif text-2xl text-navy">How to compare and select</h2>
        <div className="mt-3 space-y-3 leading-7 text-ink-soft">
          <p>
            Treat these values as named catalog test points at free delivery. Use diameter, voltage, phase, RPM, input watts, test method, and catalog edition in each record. Airflow in CFM is volume per minute. It does not tell you the airspeed at a workbench behind pallet racks.
          </p>
          <p>
            Request certified full- and part-speed airflow and efficiency, airspeed maps at the intended mounting heights, occupied-zone noise with a stated measurement method, the lowest supported operating speed, and a coordinated layout. Check local structural, electrical, fire-protection, and installation requirements with qualified professionals.
          </p>
          <p>
            For dust or washdown environments, specify each enclosure and connection based on actual exposure. For winter, prioritize low-speed control and confirm mixing in the installed space. For service, ask about replacement-drive availability, lead times, installer access, lift charges, and downtime.
          </p>
          <p>
            There is no single winner across facilities. A correction or a manufacturer confirmation can be sent through Contact. A manufacturer response is recorded. It is not treated as independent validation.
          </p>
        </div>
      </section>

      <Sources>
        <SourceLink href="https://bigassfans.com/powerfoil-x4-hvls-fan/">Big Ass Fans Powerfoil X4</SourceLink>
        <SourceLink href="https://bigassfans.widen.net/s/hlqmwqdhsp/warranty-baf-overhead">Big Ass Fans overhead warranty</SourceLink>
        <SourceLink href="https://industrialfans.hunterfan.com/pages/warranty-statement">Hunter Industrial warranty hub</SourceLink>
        <SourceLink href="https://www.amca.org/">ANSI/AMCA 230-23</SourceLink>
      </Sources>
      <Ask />
    </article>
  );
}
