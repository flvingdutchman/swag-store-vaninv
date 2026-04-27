import Link from "next/link";
import { cookies } from "next/headers";
import { getCart } from "@/lib/api/cart";
import { CART_COOKIE_NAME } from "@/lib/cart/session";

export function CartStatusSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="inline-flex items-center gap-3 rounded-full border border-stone-300/80 bg-white/90 px-4 py-2 shadow-sm"
    >
      <div className="h-4 w-8 rounded-full bg-stone-200" />
      <div className="h-6 w-7 rounded-full bg-stone-200" />
    </div>
  );
}

export async function CartStatus() {
  const cookieStore = await cookies();
  const cartToken = cookieStore.get(CART_COOKIE_NAME)?.value;
  const cart = cartToken ? await getCart(cartToken) : null;
  const count = cart?.items.length ?? 0;

  return (
    <Link
      href="/cart"
      className="inline-flex items-center gap-3 rounded-full border border-stone-300/80 bg-white/90 px-4 py-2 text-sm font-medium text-stone-700 shadow-sm transition hover:border-amber-500/50 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
      aria-label={`Cart with ${count} unique item${count === 1 ? "" : "s"}`}
    >
      <span>Cart</span>
      <span className="inline-flex min-w-7 items-center justify-center rounded-full bg-amber-500 px-2 py-1 text-xs font-semibold text-white">
        {count}
      </span>
    </Link>
  );
}
