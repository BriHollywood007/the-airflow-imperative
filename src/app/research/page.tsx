import Link from "next/link";
import { studies } from "@/content/studies";
import { reviewed } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Industrial Airflow Research Library",
  description:
    "Peer-reviewed studies, government guidance, manufacturer data, and vendor case studies used on The Airflow Imperative™, with limitations labeled.",
  path: "/research/",
});

const topics = [...new Set(studies.map((study) => study.topic))];

export default function ResearchPage() {
  return (
    <article className="mx-auto max-w-6xl px-5 py-12 md:px-8">
      <h1 className="max-w-3xl font-serif text-4xl text-navy md:text-5xl">Industrial airflow research library</h1>
      <p className="mt-4 max-w-3xl text-lg leading-8 text-ink">
        Each row names the study type, the facility or population, the exposure, the outcome, the key number, the limitation, and any documented vendor role. Last review: {reviewed}. A correction goes to Contact.
      </p>
      <div className="mt-8 space-y-10">
        {topics.map((topic) => (
          <section key={topic} id={topic.toLowerCase().replace(/[^a-z0-9]+/g, "-")}>
            <h2 className="font-serif text-2xl text-navy">{topic}</h2>
            <div className="mt-4 space-y-4">
              {studies
                .filter((study) => study.topic === topic)
                .map((study) => (
                  <article key={study.id} className="border border-line bg-white p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-copper">{study.type}</p>
                    <h3 className="mt-2 font-serif text-xl text-navy">{study.name}</h3>
                    <dl className="mt-3 grid gap-3 text-sm leading-6 text-ink-soft md:grid-cols-2">
                      <div>
                        <dt className="font-semibold text-ink">Facility</dt>
                        <dd>{study.facility}</dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-ink">Exposure</dt>
                        <dd>{study.exposure}</dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-ink">Outcome</dt>
                        <dd>{study.outcome}</dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-ink">Key number</dt>
                        <dd>{study.number}</dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-ink">Limitation</dt>
                        <dd>{study.limitation}</dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-ink">Funding or vendor role</dt>
                        <dd>{study.funding}</dd>
                      </div>
                    </dl>
                    <p className="mt-3 text-sm text-ink-soft">Last review {reviewed}.</p>
                    <div className="mt-3 flex flex-col gap-2 text-sm">
                      <a href={study.href} className="text-copper underline underline-offset-4">
                        {study.linkLabel}
                      </a>
                      {study.page ? (
                        <Link href={study.page} className="text-copper underline underline-offset-4">
                          Read the study summary on this site
                        </Link>
                      ) : null}
                    </div>
                  </article>
                ))}
            </div>
          </section>
        ))}
      </div>
      <p className="mt-10">
        <Link href="/contact/" className="text-copper underline underline-offset-4">
          Send a correction
        </Link>
      </p>
    </article>
  );
}
