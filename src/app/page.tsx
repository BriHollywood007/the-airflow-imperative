import Link from "next/link";
import { fans } from "@/content/fans";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Warehouse Airflow and HVLS Fan ROI | The Airflow Imperative™",
  description:
    "Measure how warehouse airflow affects throughput, inventory loss, labor costs, and energy use. Build the business case for industrial HVLS fans.",
  path: "/",
});

const cards = [
  {
    title: "Throughput and revenue",
    href: "/productivity-retention/",
    body: "If heat slows the process that sets the pace, fewer orders may ship on time. When demand is waiting, recovering output can protect revenue. When the same orders ship later, look for overtime or expediting costs.",
  },
  {
    title: "Inventory and cost of goods",
    href: "/inventory-moisture/",
    body: "Condensation can damage cartons, labels, and products. Temperature and humidity excursions can spoil sensitive inventory. Track write-offs and repack costs and confirm where Finance records the losses.",
  },
  {
    title: "Employee retention and labor cost",
    href: "/productivity-retention/",
    body: "Hot workstations can contribute to discomfort. Track whether conditions show up in employee feedback, absences, and exit interviews. If turnover improves, measure the recruiting, onboarding, training, and coverage costs actually avoided.",
  },
  {
    title: "Energy and operating expense",
    href: "/energy/",
    body: "Mix warm air down in a heated high-bay building or test a higher cooling setpoint in a suitable air-conditioned space. Subtract added fan electricity from HVAC savings.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-6xl px-5 py-12 md:px-8 md:py-16">
          <h1 className="max-w-3xl font-serif text-4xl leading-tight md:text-6xl">How warehouse airflow affects your P&L</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-white/90">
            When warehouse and factory teams slow down in the heat or cold, fewer orders or finished units move out the door. Condensation can damage inventory and packaging. Turnover adds recruiting, training, and coverage costs. Heat that collects near the roof can drive up heating costs at floor level.
          </p>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-white/90">
            Measure where those costs show up, then decide where high-volume, low-speed (HVLS) fans, targeted industrial fans, or changes to HVAC and humidity control could pay off.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/industrial-airflow/" className="bg-white px-5 py-3 text-center text-sm font-semibold text-navy">
              Build the airflow business case
            </Link>
            <Link href="/hvls-fans/compare/" className="border border-white/50 px-5 py-3 text-center text-sm text-white">
              Compare industrial HVLS fans
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-12 md:px-8">
        <h2 className="font-serif text-3xl text-navy">Where airflow can affect the P&L</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
        {cards.map((card) => (
          <Link key={card.title} href={card.href} className="border border-line bg-white p-6 hover:border-navy">
            <h2 className="font-serif text-2xl text-navy">{card.title}</h2>
            <p className="mt-2 leading-7 text-ink-soft">{card.body}</p>
          </Link>
        ))}
        </div>
        <div className="mt-6 border border-line bg-white p-6">
          <h2 className="font-serif text-2xl text-navy">Heat and cold can cost productive time</h2>
          <p className="mt-3 max-w-3xl leading-7 text-ink-soft">
            One field study of 603 shifts found more time lost to unplanned non-work activity on both sides of its lowest-loss point, about 64°F. In a separate manufacturing study, uncooled garment lines near Delhi recorded about 12–14% lower daily efficiency on days when outdoor highs reached about 91°F or higher. See what the studies measured and how to check for similar losses in your facility.
          </p>
          <Link href="/productivity-retention/#temperature" className="mt-4 inline-block text-sm text-copper underline underline-offset-4">
            See how temperature affects productivity
          </Link>
        </div>
      </section>

      <section className="border-y border-line bg-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 md:grid-cols-2 md:px-8">
          <div>
            <h2 className="font-serif text-3xl text-navy">Summer</h2>
            <p className="mt-3 leading-7 text-ink-soft">
              Moving air can help people feel cooler by increasing heat exchange and sweat evaporation under suitable conditions. A circulation fan generally does not reduce the building’s dry-bulb temperature. Humidity, radiant heat, and the occupied zone still have to be assessed.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-3xl text-navy">Winter</h2>
            <p className="mt-3 leading-7 text-ink-soft">
              In a heated high bay, air near the roof can be warmer than air where people work. Mixing can shrink that gap. In a wide building, slow forward flow and reverse flow do not follow the same path. Measure the occupied zone before claiming that warm air arrived there.
            </p>
            <Link href="/winter-destratification/" className="mt-4 inline-block text-sm text-copper underline underline-offset-4">
              See the airflow diagrams
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-12 md:px-8">
        <h2 className="font-serif text-3xl text-navy">Three sourced findings</h2>
        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          <article className="border border-line bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-copper">Occupational studies · peer-reviewed</p>
            <p className="mt-3 leading-7 text-ink-soft">
              A 2018 meta-analysis found a pooled 35% of workers in the included heat-stress conditions experienced occupational heat strain, and 30% showed productivity loss. The percentages vary by setting and do not measure a fan installation.
            </p>
          </article>
          <article className="border border-line bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-copper">Toronto warehouse · field study</p>
            <p className="mt-3 leading-7 text-ink-soft">
              With five large-diameter fans, researchers reported 19.3% lower natural gas use over February–March 2008. The annual savings figure in that paper was an estimate, and fan electricity was counted separately.
            </p>
          </article>
          <article className="border border-line bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-copper">California multifamily · field study</p>
            <p className="mt-3 leading-7 text-ink-soft">
              A CBE and California Energy Commission project reported 39% aggregate cooling-season compressor energy savings at four affordable multifamily sites. Big Ass Fans contributed in-kind support. This is not a warehouse result.
            </p>
          </article>
        </div>
      </section>

      <section className="border-t border-line bg-paper-deep">
        <div className="mx-auto max-w-6xl px-5 py-12 md:px-8">
          <h2 className="font-serif text-3xl text-navy">24-foot fan comparison</h2>
          <p className="mt-3 max-w-3xl leading-7 text-ink-soft">
            Published catalog points for four 24-foot fans. Airflow in CFM is not the airspeed at a workbench. Warranty and enclosure details still need quote confirmation.
          </p>
          <ul className="mt-6 grid gap-3 md:grid-cols-2">
            {fans.map((fan) => (
              <li key={fan.model} className="bg-white p-4">
                <p className="font-semibold text-navy">{fan.model}</p>
                <p className="mt-1 text-sm leading-6 text-ink-soft">
                  {fan.cfmLabel} CFM · {fan.energy}
                </p>
              </li>
            ))}
          </ul>
          <Link href="/hvls-fans/compare/" className="mt-6 inline-block text-sm text-copper underline underline-offset-4">
            View the comparison and its sources
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-14 md:px-8">
        <h2 className="font-serif text-3xl text-navy">Assess your facility</h2>
        <p className="mt-3 leading-7 text-ink-soft">
          Bring the zone, the season, and the cost you can already see. The reply will point you to the evidence and the gaps, not to a single winning fan.
        </p>
        <Link href="/contact/" className="mt-6 inline-block bg-navy px-5 py-3 text-sm text-white hover:bg-emerald-deep">
          Assess your facility
        </Link>
      </section>
    </>
  );
}
