import { Suspense } from "react";
import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getCart } from "@/lib/api/cart";
import { CART_COOKIE_NAME } from "@/lib/cart/session";

function formatPrice(price: number, currency: string) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
  }).format(price / 100);
}

function CartSessionSkeleton() {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      <div className="h-32 rounded-[1.5rem] border border-stone-200 bg-stone-50/80" />
      <div className="h-32 rounded-[1.5rem] border border-stone-200 bg-stone-50/80" />
      <div className="h-32 rounded-[1.5rem] border border-stone-200 bg-stone-50/80" />
    </div>
  );
}

async function CartSessionSection() {
  const cookieStore = await cookies();
  const cartToken = cookieStore.get(CART_COOKIE_NAME)?.value;

  if (!cartToken) {
    redirect("/api/cart/session?returnTo=/cart");
  }

  const cart = await getCart(cartToken);

  if (!cart) {
    redirect("/api/cart/session?returnTo=/cart&reset=1");
  }

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-3">
        <article className="rounded-[1.5rem] border border-stone-200 bg-stone-50/80 p-5">
          <p className="text-sm font-medium text-stone-500">Session token</p>
          <p className="mt-2 break-all text-sm text-stone-700">{cart.token}</p>
        </article>
        <article className="rounded-[1.5rem] border border-stone-200 bg-stone-50/80 p-5">
          <p className="text-sm font-medium text-stone-500">Items in cart</p>
          <p className="mt-2 text-3xl font-semibold tracking-tight text-stone-950">{cart.totalItems}</p>
        </article>
        <article className="rounded-[1.5rem] border border-stone-200 bg-stone-50/80 p-5">
          <p className="text-sm font-medium text-stone-500">Subtotal</p>
          <p className="mt-2 text-3xl font-semibold tracking-tight text-stone-950">
            {formatPrice(cart.subtotal, cart.currency)}
          </p>
        </article>
      </div>
    </>
  );
}

export default function CartPage() {
  return (
    <main className="flex flex-1 px-6 py-16">
      <section className="mx-auto flex w-full max-w-4xl flex-col gap-6 rounded-[2rem] border border-stone-200/80 bg-white/90 p-8 shadow-[0_24px_60px_rgba(148,163,184,0.12)]">
        <header className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-stone-500">
            Cart foundation
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-stone-950">Your cart session is ready</h1>
          <p className="max-w-2xl text-base leading-8 text-stone-600">
            This phase establishes the anonymous cart session and browser persistence foundation.
            The full cart interactions will build on this token-backed session next.
          </p>
        </header>

        <Suspense fallback={<CartSessionSkeleton />}>
          <CartSessionSection />
        </Suspense>

        <div className="rounded-[1.5rem] border border-stone-200 bg-white p-5">
          <h2 className="text-lg font-semibold text-stone-950">What this proves</h2>
          <ul className="mt-4 space-y-3 text-sm leading-7 text-stone-600">
            <li>The browser now holds an anonymous cart token in a secure server-managed cookie.</li>
            <li>The session survives refreshes and navigation within the same browser session.</li>
            <li>The app can read the token on the server and fetch live cart data without client secrets.</li>
          </ul>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href="/products/black-crewneck-t-shirt"
            className="inline-flex items-center justify-center rounded-full bg-stone-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-stone-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-950"
          >
            Go to product detail
          </Link>
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-full border border-stone-300 bg-white px-6 py-3 text-sm font-semibold text-stone-700 transition hover:border-stone-400 hover:bg-stone-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-950"
          >
            Return home
          </Link>
        </div>
      </section>
    </main>
  );
}
