import type { Metadata } from "next";
import { siteUrl, staging } from "@/content/site";

export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    robots: staging ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: {
      title,
      description,
      url: path,
      siteName: "The Airflow Imperative™",
      type: "article",
      locale: "en_US",
    },
  };
}

export function articleJsonLd({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    mainEntityOfPage: new URL(path, siteUrl).toString(),
    publisher: {
      "@type": "Organization",
      name: "The Airflow Imperative™",
    },
  };
}
