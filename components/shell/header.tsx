import Link from "next/link";
import { CartStatus } from "@/components/cart/cart-status";

const navigation = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/checkout", label: "Checkout" },
] as const;

export function Header() {
  return (
    <header className="border-b border-white/10 bg-stone-950/95 text-stone-50 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-6 px-6 py-5">
        <div className="flex items-center gap-8">
          <Link href="/" className="space-y-1">
            <p className="text-xs font-medium uppercase tracking-[0.35em] text-amber-300/80">
              Vercel Swag Store
            </p>
            <p className="text-lg font-semibold tracking-tight">Certification storefront lab</p>
          </Link>

          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-2">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="rounded-full px-4 py-2 text-sm text-stone-300 transition hover:bg-white/5 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <CartStatus />
      </div>
    </header>
  );
}
