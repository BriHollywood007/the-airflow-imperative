import type { Metadata } from "next";
import { Source_Sans_3, Source_Serif_4 } from "next/font/google";
import { SiteFooter } from "@/components/footer";
import { SiteHeader } from "@/components/header";
import { siteUrl, staging } from "@/content/site";
import "./globals.css";

const sans = Source_Sans_3({ subsets: ["latin"], variable: "--font-source" });
const serif = Source_Serif_4({ subsets: ["latin"], variable: "--font-serif" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Industrial Airflow and HVLS Fan Research",
    template: "%s",
  },
  description:
    "A practical guide to airflow in warehouses, manufacturing plants and distribution centers.",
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
