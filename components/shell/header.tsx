import { Suspense } from "react";
import Link from "next/link";
import { CartStatus, CartStatusSkeleton } from "@/components/cart/cart-status";

const navigation = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/checkout", label: "Checkout" },
] as const;

export function Header() {
  return (
    <header className="border-b border-stone-200/80 bg-white/85 text-stone-900 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-6 px-6 py-5">
        <div className="flex items-center gap-8">
          <Link href="/" className="space-y-1">
            <p className="text-xs font-medium uppercase tracking-[0.35em] text-amber-700">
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
                    className="rounded-full px-4 py-2 text-sm text-stone-600 transition hover:bg-stone-100 hover:text-stone-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <Suspense fallback={<CartStatusSkeleton />}>
            <CartStatus />
          </Suspense>
        </div>
      </div>
    </header>
  );
}
