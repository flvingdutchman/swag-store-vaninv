import { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { CartItemControls } from "@/components/cart/cart-item-controls";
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
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="h-32 rounded-[1.5rem] border border-stone-200 bg-stone-50/80" />
        <div className="h-32 rounded-[1.5rem] border border-stone-200 bg-stone-50/80" />
        <div className="h-32 rounded-[1.5rem] border border-stone-200 bg-stone-50/80" />
      </div>
      <div className="h-48 rounded-[1.5rem] border border-stone-200 bg-stone-50/80" />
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

      <section className="rounded-[1.5rem] border border-stone-200 bg-white p-5">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-stone-950">Cart contents</h2>
            <p className="mt-1 text-sm text-stone-600">
              Review your items, update quantities, or remove products from this session.
            </p>
          </div>
          <p className="text-sm font-semibold text-stone-700">
            Subtotal: {formatPrice(cart.subtotal, cart.currency)}
          </p>
        </div>

        {cart.items.length === 0 ? (
          <div className="mt-6 rounded-[1.25rem] border border-dashed border-stone-300 bg-stone-50 p-6 text-sm text-stone-600">
            Your cart is empty right now.
          </div>
        ) : (
          <div className="mt-6 space-y-4">
            {cart.items.map((item) => (
              <article
                key={item.productId}
                className="grid gap-5 rounded-[1.25rem] border border-stone-200 bg-stone-50/60 p-5 lg:grid-cols-[140px_1fr_auto]"
              >
                <div className="relative overflow-hidden rounded-[1.25rem] border border-stone-200 bg-white">
                  <div className="relative aspect-square">
                    {item.product.images[0] ? (
                      <Image
                        src={item.product.images[0]}
                        alt={item.product.name}
                        fill
                        sizes="140px"
                        className="object-contain p-4"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center p-4 text-xs text-stone-400">
                        No image
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="space-y-1">
                    <h3 className="text-lg font-semibold tracking-tight text-stone-950">
                      {item.product.name}
                    </h3>
                    <p className="text-sm text-stone-600">
                      Unit price: {formatPrice(item.product.price, item.product.currency)}
                    </p>
                    <p className="text-sm font-semibold text-stone-700">
                      Line total: {formatPrice(item.lineTotal, item.product.currency)}
                    </p>
                  </div>
                  <CartItemControls itemId={item.productId} quantity={item.quantity} />
                </div>

                <div className="text-right">
                  <p className="text-sm text-stone-500">Qty {item.quantity}</p>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </>
  );
}

export default function CartPage() {
  return (
    <main className="flex flex-1 px-6 py-16">
      <section className="mx-auto flex w-full max-w-4xl flex-col gap-6 rounded-[2rem] border border-stone-200/80 bg-white/90 p-8 shadow-[0_24px_60px_rgba(148,163,184,0.12)]">
        <header className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-stone-500">
            Cart
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-stone-950">Your shopping cart</h1>
          <p className="max-w-2xl text-base leading-8 text-stone-600">
            This view is backed by the anonymous cart session, so updates survive refreshes and
            navigation in the same browser.
          </p>
        </header>

        <Suspense fallback={<CartSessionSkeleton />}>
          <CartSessionSection />
        </Suspense>

        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href="/products"
            className="inline-flex items-center justify-center rounded-full bg-stone-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-stone-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-950"
          >
            Continue shopping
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
