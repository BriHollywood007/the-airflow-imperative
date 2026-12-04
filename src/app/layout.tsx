import type { Metadata } from "next";
import { Fraunces, Source_Sans_3 } from "next/font/google";
import { SiteFooter } from "@/components/footer";
import { SiteHeader } from "@/components/header";
import { siteUrl, staging } from "@/content/site";
import "./globals.css";

const sans = Source_Sans_3({ subsets: ["latin"], variable: "--font-source" });
const serif = Fraunces({ subsets: ["latin"], variable: "--font-fraunces" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Warehouse Airflow and HVLS Fan ROI | The Airflow Imperative™",
    template: "%s",
  },
  description:
    "Measure how warehouse airflow affects throughput, inventory loss, labor costs, and energy use. Build the business case for industrial HVLS fans.",
  robots: staging ? { index: false, follow: false } : { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body className="font-sans text-ink antialiased">
        {staging ? (
          <p className="bg-navy px-5 py-2 text-center text-sm text-white">
            Review copy. theairflowimperative.com is not connected yet.
          </p>
        ) : null}
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
