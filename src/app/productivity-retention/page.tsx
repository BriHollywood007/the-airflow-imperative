import { Answer, Ask, Crumb, Qa, Related, SourceLink, Sources } from "@/components/article";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Heat, Cold and Warehouse Productivity | The Airflow Imperative™",
  description:
    "See published heat and cold productivity data by temperature, from modeled work time lost to measured factory output, and learn what to track in your warehouse.",
  path: "/productivity-retention/",
});

const workTime = [
  ["5°C", "41°F", "17.8%", "85 min"],
  ["10°C", "50°F", "6.4%", "31 min"],
  ["15°C", "59°F", "0.8%", "4 min"],
  ["17.8°C", "64°F", "0.0% (fitted minimum)", "0 min"],
  ["20°C", "68°F", "0.5%", "2 min"],
  ["25°C", "77°F", "5.1%", "25 min"],
  ["30°C", "86°F", "14.2%", "68 min"],
  ["35°C", "95°F", "27.5%", "132 min"],
  ["40°C", "104°F", "44.5%", "214 min"],
];

const lineEfficiency = [
  ["Cooler days up to 33°C (91.4°F)", "Reference", "—"],
  ["Above 33°C through 35°C (about 91–95°F)", "−0.129 (0.042)", "−12.1%"],
  ["Above 35°C (95°F)", "−0.154 (0.041)", "−14.3%"],
];

const annualOutput = [
  ["25°C (77°F)", "−0.14%"],
  ["30°C (86°F)", "−0.16%"],
  ["35°C (95°F)", "−0.18%"],
  ["45°C (113°F)", "−0.22%"],
];

const coldStudies = [
  [
    "Chang (1985), controlled assembly dissertation",
    "12 participants, one-hour trials at 35, 40, 45, 50, 55, and 60°F (1.7–15.6°C)",
    "The analysis reported worse manual dexterity as temperatures fell. Simple reaction time was unaffected within the tested exposure. The public abstract gives no temperature-by-temperature percentage losses.",
  ],
  [
    "Orysiak et al. (2024), controlled cold chamber",
    "10 male participants, one hour at 30, 41, and 68°F (−1, 5, and 20°C), with different glove conditions",
    "Hand cooling differed across conditions. Changes in pegboard dexterity and grip did not differ significantly across variants. Gloves and the task matter.",
  ],
  [
    "Oksa et al. (2006), simulated packing",
    "Two hours at 39 vs 66°F (4 vs 19°C)",
    "Cold changed neuromuscular measures during repetitive work. The study does not report a percentage drop in packages per hour.",
  ],
  [
    "Seppänen et al. (2006) and Porras-Salazar et al. (2021), office studies",
    "Seppänen reported 8.9% below modeled peak at 86°F (30°C). The later review included 35 office studies.",
    "The later review found poor predictive accuracy for the earlier model and could not establish a reliable temperature-only relationship. Office curves should not anchor warehouse projections.",
  ],
];

function DataTable({
  caption,
  headers,
  rows,
  wide = false,
}: {
  caption: string;
  headers: string[];
  rows: string[][];
  wide?: boolean;
}) {
  return (
    <div className="overflow-x-auto border border-line">
      <table className={`w-full border-collapse text-left text-sm ${wide ? "min-w-[46rem]" : "min-w-[36rem]"}`}>
        <caption className="border-b border-line bg-paper-deep px-4 py-3 text-left font-serif text-xl text-navy">{caption}</caption>
        <thead>
          <tr className="bg-navy text-left text-white">
            {headers.map((header) => (
              <th key={header} scope="col" className="px-3 py-2 font-semibold">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={row[0]} className={`border-t border-line align-top ${index % 2 ? "bg-paper" : "bg-white"}`}>
              {row.map((cell, cellIndex) => (
                <td key={cellIndex} className={`px-3 py-3 leading-6 ${cellIndex === 0 ? "font-semibold text-ink" : "text-ink-soft"}`}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function ProductivityPage() {
  return (
    <article className="mx-auto max-w-4xl space-y-10 px-5 py-12 md:px-8">
      <Crumb current="Productivity and comfort" />
      <header>
        <h1 className="font-serif text-4xl text-navy md:text-5xl">How warehouse heat affects output and labor costs</h1>
        <Answer>
          Identify which station sets the pace for the shift. Measure airspeed and thermal conditions at operator height alongside good units per paid hour, errors, and overtime. Compare comparable shifts and check uptime, staffing, replenishment, and order mix. Track voluntary exits, missed shifts, and replacement costs over a longer period, accounting for pay, schedules, and supervision.
        </Answer>
      </header>
      <section id="temperature" className="scroll-mt-24 space-y-4">
        <h2 className="font-serif text-2xl text-navy md:text-3xl">At what temperature does warehouse productivity start to drop?</h2>
        <p className="leading-7 text-ink-soft">
          Check the temperature at the station that sets the pace for your shift. A 603-shift field study estimated roughly 31 additional minutes of non-work activity per eight-hour shift at 50°F and 68 minutes at 86°F, compared with its lowest-loss point near 64°F. That study covered agriculture, construction, and tourism. A separate factory study found lower efficiency in some uncooled garment lines on days with outdoor highs above about 91°F. Use these findings to decide what to measure in your own warehouse. Log air temperature, humidity, and airspeed where people work, then compare good picks, packs, or units per paid hour across similar shifts. Account for workload, staffing, order mix, equipment uptime, and other thermal conditions.
        </p>
      </section>

      <DataTable
        caption="Temperatures these studies highlight"
        headers={["Setting", "Temperature", "What was measured"]}
        wide
        rows={[
          [
            "10 uncooled garment sewing lines near Delhi",
            "Outdoor highs of 91–95°F, and highs above 95°F",
            "Daily line efficiency about 12.1% lower, and 14.3% lower, than the study’s pooled cooler days",
          ],
          [
            "603 shifts in agriculture, construction, and tourism",
            "50°F, 86°F, and 95°F, versus the lowest-loss point near 64°F",
            "6.4%, 14.2%, and 27.5% additional modeled work time lost. These are comparison points, not warehouse loss rates.",
          ],
          [
            "Controlled cold studies of manual work",
            "No warehouse-wide cold threshold in the reviewed studies",
            "Results depend on the task, the exposure, and the clothing. They do not establish a standard percentage drop in units shipped.",
          ],
        ]}
      />

      <section className="space-y-4">
        <h2 className="font-serif text-2xl text-navy">Heat and cold by ambient temperature</h2>
        <p className="leading-7 text-ink-soft">
          Ioannou et al. (2025), Journal of Occupational and Environmental Medicine, Figure 2 and Equation 1b. Researchers video-coded 603 shifts in agriculture, construction, and tourism. The model estimates how much more of a shift went to unplanned non-work activity relative to the fitted minimum. Planned lunch breaks were excluded.
        </p>
        <DataTable
          caption="Additional modeled work time lost"
          headers={["Air temperature", "Fahrenheit", "Additional work time lost", "Per 8-hour shift"]}
          rows={workTime}
        />
        <p className="text-sm leading-6 text-ink-soft">
          The minutes apply Equation 1b, then multiply the percentage by 4.8 for an illustrative 480-minute shift. The 64°F row is the fitted minimum. Zero there means no additional temperature-related loss above that minimum, which already includes about 7.1% total modeled non-work time. The paper’s rounded hour examples differ slightly from these equation-derived values. The mean fit was statistically significant (p &lt; 0.0001, R² = 0.82), with a reported mean absolute error of 5.3 percentage points. Individual rows are model estimates. Treat the small differences near 64°F cautiously, and treat 104°F as an extreme comparison point. This table uses air temperature. The paper’s wet-bulb globe temperature curve stays on its own scale.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="font-serif text-2xl text-navy">Measured factory performance on hot days</h2>
        <p className="leading-7 text-ink-soft">
          Somanathan, Somanathan, Sudarshan, and Tewari (2021), Journal of Political Economy, Table 2, column 4. Daily maximum outdoor temperature stands in for exposure. The outcome is daily sewing-line efficiency, based on completed operations per hour, for 10 lines without climate control in India’s National Capital Region.
        </p>
        <DataTable
          caption="Uncooled garment lines near Delhi"
          headers={["Outdoor daily high", "Log coefficient (standard error)", "Approximate relative change"]}
          rows={lineEfficiency}
        />
        <p className="text-sm leading-6 text-ink-soft">
          Relative changes use 100 × (exp(coefficient) − 1). Both hot-day coefficients are more than three reported standard errors below zero. A weekly specification in the same paper reports up to an 8% reduction in average daily efficiency when one day in the week moves from the coolest to the hottest bin. The daily estimates for uncooled lines in south and central India were imprecise. The authors did not find comparable negative same-day output effects in the climate-controlled settings they studied.
        </p>
        <h3 className="font-serif text-xl text-navy">Annual production value by outdoor temperature</h3>
        <p className="leading-7 text-ink-soft">
          In the preferred national manufacturing model (Table 4, column 1), moving a single day from a 68°F outdoor maximum to one of the temperatures below was associated with this estimated change in annual plant output value. All four estimates were reported at p &lt; .01 in that specification. Estimates vary across model specifications, especially at 113°F.
        </p>
        <DataTable
          caption="One hotter day and estimated annual output value"
          headers={["Outdoor maximum for the one changed day", "Estimated change in annual output value"]}
          rows={annualOutput}
        />
      </section>

      <section className="space-y-4">
        <h2 className="font-serif text-2xl text-navy">Cold work and supporting studies</h2>
        <DataTable
          caption="What the cold and office studies support"
          headers={["Study", "Conditions", "What the evidence supports"]}
          wide
          rows={coldStudies}
        />
      </section>

      <section className="space-y-3">
        <h2 className="font-serif text-2xl text-navy">Connecting the evidence to the P&L</h2>
        <p className="leading-7 text-ink-soft">
          Use your own good units per paid hour at a staffed bottleneck to estimate recoverable units. If extra units can ship against unmet demand, use incremental contribution margin. If volume stays the same, measure documented overtime or expedite costs avoided. The published temperature figures are research comparisons. They do not establish a warehouse thermostat target, a worker safety limit, or expected savings from an HVLS fan. Use the site’s heat-safety plan to guide exposure controls and preserve appropriate recovery breaks.
        </p>
      </section>

      <Qa q="How does heat affect industrial productivity?">
        <p>
          The tables above separate two results. Uncooled garment lines near Delhi recorded lower daily efficiency on hot days. A national manufacturing model associated a single hotter day with a small change in annual plant output value. Climate-controlled settings in that paper did not show the same same-day output effect.
        </p>
        <p>
          Garment factory research in Bangladesh adds a field-based example of localized thermal conditions and preferences. The 603-shift study estimates work time lost in agriculture, construction, and tourism. These studies cover distinct outcomes and stay separate here.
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
          <li>Quality, rework, on-time shipping, expedite costs, attendance, and temporary staffing.</li>
        </ul>
      </section>
      <Qa q="Why am I not getting the productivity gains I expected from warehouse automation?">
        <p>
          Warehouse automation can reduce travel while concentrating people at fixed workstations. In goods-to-person picking, inventory moves to the operator, who may spend more of the shift in a zone with low air movement. If that station runs hot and sets the pace for fulfillment, heat can limit the throughput gain you expected.
        </p>
        <p>
          Compare picks or packs per paid hour and airspeed at operator height across similar shifts. Check equipment uptime, replenishment, and downstream queues. If hot, still air is part of the bottleneck, evaluate targeted industrial fans or HVLS fans based on where employees work and whether airflow reaches them.
        </p>
      </Qa>
      <Qa q="How do I recover factory or warehouse output lost in the summer?">
        <p>
          Start with the process where output drops during hot shifts. Compare good units per paid hour, errors, and overtime across similar shifts, then assess temperature, humidity, radiant heat, and airspeed at the workstation.
        </p>
        <p>
          Where conditions support fan use, properly placed industrial fans can help workers feel cooler. Heat controls may also require ventilation, air conditioning, or other measures. Keep hydration, acclimatization, and appropriate rest breaks in your heat-safety plan. Judge recovery by sustained output and quality under safer working conditions.
        </p>
      </Qa>
      <Qa q="Why does warehouse productivity drop on hot days?">
        <p>
          Heat can slow the station that sets the pace for the shift, so fewer orders or finished units move out the door. Compare good units per paid hour, errors, and overtime on hot shifts with similar cooler shifts, and measure airspeed and thermal conditions at operator height before attributing the drop to the fan, the automation, or the order mix.
        </p>
      </Qa>
      <Qa q="How do I measure picks per labor hour after warehouse automation?">
        <p>
          Compare picks or packs per paid hour and airspeed at operator height across similar shifts. Check equipment uptime, replenishment, and downstream queues so a hot, still workstation is not mistaken for an automation result.
        </p>
      </Qa>
      <Qa q="Why are packing stations still a bottleneck after automation?">
        <p>
          Automation can cut travel and leave people standing longer at a fixed station with little air movement. If that station is hot and sets the pace, the expected throughput gain stops there. Measure airspeed at the station and compare output across similar shifts.
        </p>
      </Qa>
      <Qa q="Can better warehouse cooling reduce employee turnover?">
        <p>
          It can be worth measuring, and it is not a result you should claim before you measure it. Hot workstations can contribute to discomfort. Track whether conditions show up in employee feedback, absences, and exit interviews, then count the recruiting, onboarding, training, and coverage costs you actually avoid if turnover improves.
        </p>
      </Qa>
      <Sources>
        <SourceLink href="https://academicweb.nd.edu/~nmark/Climate/Temp_Indian_LaborSupply_JPE.pdf">Somanathan et al., full paper</SourceLink>
        <SourceLink href="https://doi.org/10.1086/713733">Somanathan et al., journal DOI</SourceLink>
        <SourceLink href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12105968/">Ioannou et al., 603-shift study</SourceLink>
        <SourceLink href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12105968/pdf/#page=4">Ioannou et al., Figure 2 and equation</SourceLink>
        <SourceLink href="https://shura.shu.ac.uk/26116/">Garment factory thermal comfort field research</SourceLink>
        <SourceLink href="https://digitalcommons.unl.edu/dissertations/AAI8602927/">Chang, cold assembly dissertation</SourceLink>
        <SourceLink href="https://doi.org/10.1080/10803548.2023.2293387">Orysiak et al., cold chamber</SourceLink>
        <SourceLink href="https://doi.org/10.5271/sjweh.1014">Oksa et al., simulated packing</SourceLink>
        <SourceLink href="https://eta.lbl.gov/publications/room-temperature-and-productivity">Seppänen et al., office temperature</SourceLink>
        <SourceLink href="https://doi.org/10.1016/j.buildenv.2021.108037">Porras-Salazar et al., office review</SourceLink>
        <SourceLink href="https://www.cdc.gov/niosh/heat-stress/recommendations/index.html">NIOSH heat recommendations</SourceLink>
        <SourceLink href="https://www.themanufacturinginstitute.org/">Manufacturing Engagement and Retention Study</SourceLink>
        <SourceLink href="https://pubmed.ncbi.nlm.nih.gov/30526938/">Occupational heat and productivity systematic review</SourceLink>
        <SourceLink href="https://www.dematic.com/en-us/solutions/case-and-piece-picking/">Goods-to-person picking workflow</SourceLink>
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
