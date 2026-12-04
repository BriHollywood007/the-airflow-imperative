import Link from "next/link";
import { Mark } from "@/components/mark";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 md:grid-cols-[16rem_1fr] md:px-8">
        <div>
          <Link href="https://maxgrowthadvice.com/" className="inline-flex items-center gap-3">
            <Mark />
            <span className="text-sm font-semibold leading-tight text-navy">
              Maximilian Growth
              <br />
              Advisors
            </span>
          </Link>
          <p className="mt-3 max-w-[14rem] text-sm leading-6 text-ink-soft">the authority in industrial airflow</p>
          <p className="mt-4 text-sm leading-6 text-ink-soft">Copyright © 2027 Maximilian Growth Advisors, LLC</p>
        </div>
        <div>
          <nav className="flex flex-wrap gap-x-5 gap-y-2 text-sm" aria-label="Footer">
            <Link href="/about/" className="text-navy underline decoration-line underline-offset-4">
              About
            </Link>
            <Link href="/editorial-policy/" className="text-navy underline decoration-line underline-offset-4">
              Editorial Policy
            </Link>
            <Link href="/contact/" className="text-navy underline decoration-line underline-offset-4">
              Contact
            </Link>
            <Link href="/research/" className="text-navy underline decoration-line underline-offset-4">
              Research
            </Link>
          </nav>
          <p className="mt-4 max-w-xl text-sm leading-6 text-ink-soft">
            A research-led publication on airflow in warehouses, manufacturing plants, and distribution centers. Figures describe the studies cited. They are not a forecast for your building.
          </p>
        </div>
      </div>
    </footer>
  );
}
