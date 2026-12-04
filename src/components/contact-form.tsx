"use client";

import { useSearchParams } from "next/navigation";
import { inbox, siteUrl } from "@/content/site";

export function ContactForm() {
  const sent = useSearchParams().get("sent") === "1";

  if (sent) {
    return (
      <p className="border border-line bg-white p-6 text-ink" role="status">
        Thank you. Your question was sent to {inbox}.
      </p>
    );
  }

  return (
    <form action={`https://formsubmit.co/${inbox}`} method="POST" className="grid gap-5">
      <input type="hidden" name="_subject" value="Airflow question for The Airflow Imperative™" />
      <input type="hidden" name="_template" value="table" />
      <input type="hidden" name="_captcha" value="false" />
      <input type="hidden" name="_next" value={`${siteUrl}/contact/?sent=1`} />
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label htmlFor="company-website">Company website</label>
        <input id="company-website" name="_honey" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <Field id="name" label="Name" name="name" type="text" required autoComplete="name" />
      <Field id="email" label="Work email" name="email" type="email" required autoComplete="email" />
      <Field id="company" label="Company (optional)" name="company" type="text" autoComplete="organization" />
      <div>
        <label htmlFor="facility" className="block text-sm font-semibold text-ink">
          Facility type (optional)
        </label>
        <select id="facility" name="facility type" className="mt-2 w-full border border-line bg-white px-3 py-3 text-ink">
          <option value="">Select a facility type</option>
          <option>Warehouse</option>
          <option>Manufacturing plant</option>
          <option>Distribution center</option>
          <option>Hangar</option>
          <option>Other</option>
        </select>
      </div>
      <div>
        <label htmlFor="question" className="block text-sm font-semibold text-ink">
          What airflow question are you trying to answer?
        </label>
        <textarea id="question" name="question" required rows={5} className="mt-2 w-full border border-line bg-white px-3 py-3 text-ink" />
      </div>
      <button type="submit" className="w-fit bg-navy px-5 py-3 text-sm text-white hover:bg-emerald-deep">
        Ask an airflow question
      </button>
      <p className="text-sm leading-6 text-ink-soft">
        Messages go to{" "}
        <a href={`mailto:${inbox}`} className="text-copper underline underline-offset-4">
          {inbox}
        </a>
        . The form is handled by FormSubmit.
      </p>
    </form>
  );
}

function Field({
  id,
  label,
  name,
  type,
  required,
  autoComplete,
}: {
  id: string;
  label: string;
  name: string;
  type: string;
  required?: boolean;
  autoComplete?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-ink">
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        className="mt-2 w-full border border-line bg-white px-3 py-3 text-ink"
      />
    </div>
  );
}
