import Link from "next/link";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Editorial Policy",
  description: "How The Airflow Imperative™ labels evidence, records limitations, and handles corrections.",
  path: "/editorial-policy/",
});

export default function EditorialPolicyPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-6 px-5 py-12 leading-7 text-ink-soft md:px-8">
      <h1 className="font-serif text-4xl text-navy md:text-5xl">Editorial policy</h1>
      <p>
        Each claim is labeled as independent peer-reviewed research, government or standards guidance, manufacturer data, or a vendor case study. Where the record includes it, the page notes geography, building, system, sample, measured endpoint, timeframe, sponsorship, and limitations.
      </p>
      <p>
        Prior executive work for a fan manufacturer, and the connection to Maximilian Growth Advisors, are disclosed on the About page. Reviews and corrections are dated. A field is kept for manufacturer confirmation. A response is not treated as independent validation. The same protocol applies to every manufacturer.
      </p>
      <p>
        This publication does not promise a search ranking, a model answer, or a citation. Unavailable specifications stay visible as gaps. Quote confirmation needed means the installed assembly has not been verified from the quote.
      </p>
      <p>
        <Link href="/contact/" className="text-copper underline underline-offset-4">
          Send a correction
        </Link>
      </p>
    </article>
  );
}
