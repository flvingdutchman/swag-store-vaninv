import Link from "next/link";

const footerLinks = [
  { href: "/products", label: "Browse catalog" },
  { href: "/checkout", label: "Order intent" },
  { href: "/api/cors-demo", label: "CORS demo" },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-stone-200/80 bg-[#f3ede3] text-stone-600">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-6 py-10 md:grid-cols-[1.4fr_1fr]">
        <div className="space-y-3">
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-amber-700">
            Built for certification
          </p>
          <h2 className="text-2xl font-semibold tracking-tight text-stone-900">
            Static shell, server-first catalog, dynamic cart flow.
          </h2>
          <p className="max-w-2xl text-sm leading-7 text-stone-500">
            This storefront is being shaped to demonstrate React Server Components, caching,
            streaming, server actions, and web security in one coherent app.
          </p>
        </div>

        <nav aria-label="Footer" className="grid gap-3 text-sm">
          {footerLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-xl border border-stone-200 bg-white/80 px-4 py-3 transition hover:border-amber-500/40 hover:text-stone-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
