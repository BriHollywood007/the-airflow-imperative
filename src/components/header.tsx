"use client";

import Link from "next/link";
import { useState } from "react";
import { BrandName } from "@/components/brand-name";
import { nav } from "@/content/site";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-20 border-b border-gold/40 bg-ivory/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 md:px-8">
        <Link href="/" className="font-serif text-lg leading-tight text-emerald-deep">
          <BrandName />
        </Link>
        <button
          type="button"
          className="border border-line px-3 py-2 text-sm text-navy md:hidden"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <nav className="hidden items-center gap-5 md:flex" aria-label="Primary">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm text-ink hover:text-copper">
              {item.label}
            </Link>
          ))}
          <Link href="/contact/" className="bg-navy px-3 py-2 text-sm text-white hover:bg-emerald-deep">
            Contact
          </Link>
        </nav>
      </div>
      {open ? (
        <nav className="border-t border-line bg-white px-5 py-4 md:hidden" aria-label="Mobile">
          <ul className="space-y-4">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="font-semibold text-navy" onClick={() => setOpen(false)}>
                  {item.label}
                </Link>
                {"children" in item ? (
                  <ul className="mt-2 space-y-2 pl-3">
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <Link href={child.href} className="text-sm text-ink-soft" onClick={() => setOpen(false)}>
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
            <li>
              <Link href="/contact/" className="inline-block bg-navy px-3 py-2 text-sm text-white" onClick={() => setOpen(false)}>
                Contact
              </Link>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
