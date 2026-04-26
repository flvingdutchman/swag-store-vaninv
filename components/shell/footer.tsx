import Link from "next/link";

const footerLinks = [
  { href: "/products", label: "Browse catalog" },
  { href: "/checkout", label: "Order intent" },
  { href: "/api/cors-demo", label: "CORS demo" },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-stone-950 text-stone-300">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-6 py-10 md:grid-cols-[1.4fr_1fr]">
        <div className="space-y-3">
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-amber-300/80">
            Built for certification
          </p>
          <h2 className="text-2xl font-semibold tracking-tight text-stone-50">
            Static shell, server-first catalog, dynamic cart flow.
          </h2>
          <p className="max-w-2xl text-sm leading-7 text-stone-400">
            This storefront is being shaped to demonstrate React Server Components, caching,
            streaming, server actions, and web security in one coherent app.
          </p>
        </div>

        <nav aria-label="Footer" className="grid gap-3 text-sm">
          {footerLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 transition hover:border-amber-300/40 hover:text-stone-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
