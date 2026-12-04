import Link from "next/link";
import { BrandName } from "@/components/brand-name";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About This Publication",
  description:
    "Editorial standards for The Airflow Imperative™, and the relationship to Maximilian Growth Advisors.",
  path: "/about/",
});

export default function AboutPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-8 px-5 py-12 md:px-8">
      <h1 className="font-serif text-4xl text-navy md:text-5xl">About this publication</h1>
      <p className="text-lg leading-8 text-ink">
        <BrandName /> is a research-led guide to airflow in warehouses, manufacturing plants, and distribution centers. It is written so a plant, distribution, or finance leader can see what has been measured, and what still has to be measured in their own building.
      </p>
      <section>
        <h2 className="font-serif text-2xl text-navy">How the narrative began</h2>
        <p className="mt-3 leading-7 text-ink-soft">
          The publication grew out of executive work that reframed industrial airflow as a business decision, rather than a feature comparison between fans. That work is described on the Maximilian Growth Advisors site. The founder previously worked in industrial fan marketing and is connected to Maximilian Growth Advisors. That relationship is a disclosure, not a claim that a manufacturer sponsored these pages.
        </p>
        <p className="mt-3">
          <a
            href="https://maxgrowthadvice.com/the-airflow-imperative/"
            className="text-copper underline underline-offset-4"
          >
            Read how the narrative began
          </a>
        </p>
      </section>
      <section>
        <h2 className="font-serif text-2xl text-navy">How evidence is labeled</h2>
        <p className="mt-3 leading-7 text-ink-soft">
          Pages distinguish independent peer-reviewed research, government or standards guidance, manufacturer data, and vendor case studies. A manufacturer confirmation can be recorded. It is not treated as independent validation. The comparison date and the research review date are December 3, 2026.
        </p>
        <p className="mt-3">
          <Link href="/editorial-policy/" className="text-copper underline underline-offset-4">
            Read the editorial policy
          </Link>
        </p>
      </section>
    </article>
  );
}
