import { Suspense } from "react";
import { ContactForm } from "@/components/contact-form";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Ask an Airflow Question",
  description: "Send a facility question, a correction, or a request for the measurement checklist.",
  path: "/contact/",
});

export default function ContactPage() {
  return (
    <article className="mx-auto max-w-xl px-5 py-12 md:px-8">
      <h1 className="font-serif text-4xl text-navy">Ask an airflow question</h1>
      <p className="mt-4 leading-7 text-ink-soft">
        Name the building, the season, and the decision you are trying to make. Corrections to a cited study or a comparison row are welcome.
      </p>
      <div className="mt-8">
        <Suspense fallback={<p>Loading the form.</p>}>
          <ContactForm />
        </Suspense>
      </div>
    </article>
  );
}
