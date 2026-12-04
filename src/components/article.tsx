import Link from "next/link";

export function Crumb({ current }: { current: string }) {
  return (
    <nav className="text-sm text-ink-soft" aria-label="Breadcrumb">
      <ol className="flex flex-wrap gap-2">
        <li>
          <Link href="/" className="underline decoration-line underline-offset-4">
            Home
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li>{current}</li>
      </ol>
    </nav>
  );
}

export function Answer({ children }: { children: React.ReactNode }) {
  return <p className="mt-4 text-lg leading-8 text-ink">{children}</p>;
}

export function Sources({ children }: { children: React.ReactNode }) {
  return (
    <section className="border-t border-line pt-6">
      <h2 className="font-serif text-2xl text-navy">Source notes</h2>
      <ul className="mt-3 space-y-2 text-sm leading-6">{children}</ul>
    </section>
  );
}

export function SourceLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <a href={href} className="text-copper underline underline-offset-4" rel="noopener noreferrer">
        {children}
      </a>
    </li>
  );
}

export function Related({ links }: { links: { href: string; label: string }[] }) {
  return (
    <section>
      <h2 className="font-serif text-2xl text-navy">Related guides</h2>
      <ul className="mt-3 space-y-2">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="text-copper underline underline-offset-4">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Ask({ label = "Ask an airflow question" }: { label?: string }) {
  return (
    <Link href="/contact/" className="inline-block bg-navy px-5 py-3 text-sm text-white hover:bg-emerald-deep">
      {label}
    </Link>
  );
}

export function Qa({ q, children }: { q: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="font-serif text-2xl text-navy">{q}</h2>
      <div className="mt-3 space-y-3 leading-7 text-ink-soft">{children}</div>
    </section>
  );
}
