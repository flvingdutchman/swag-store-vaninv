import Link from "next/link";
import { ProductCard } from "@/components/products/product-card";
import { getFeaturedProducts } from "@/lib/api/products";

function formatPrice(price: number, currency: string) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
  }).format(price / 100);
}

export async function FeaturedProducts() {
  const products = await getFeaturedProducts();

  if (products.length === 0) {
    return (
      <section
        aria-labelledby="featured-products-heading"
        className="rounded-4xl border border-stone-200/80 bg-white/85 px-6 py-10 shadow-[0_24px_60px_rgba(148,163,184,0.1)]"
      >
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-stone-500">
            Featured products
          </p>
          <h2
            id="featured-products-heading"
            className="text-3xl font-semibold tracking-tight text-stone-950"
          >
            Picks from the current drop
          </h2>
          <p className="max-w-2xl text-sm leading-7 text-stone-600">
            Featured products are temporarily unavailable. The storefront shell
            stays intact while catalog data recovers.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      aria-labelledby="featured-products-heading"
      className="rounded-4xl border border-stone-200/80 bg-white/85 px-6 py-8 shadow-[0_24px_60px_rgba(148,163,184,0.1)] sm:px-8 sm:py-10"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-stone-500">
            Featured products
          </p>
          <h2
            id="featured-products-heading"
            className="text-3xl font-semibold tracking-tight text-stone-950"
          >
            Picks from the current drop
          </h2>
          <p className="max-w-2xl text-sm leading-7 text-stone-600">
            A curated set of developer essentials pulled from the featured
            catalog collection.
          </p>
        </div>

        <Link
          href="/search"
          className="inline-flex items-center text-sm font-semibold text-stone-700 transition hover:text-stone-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-950"
        >
          View all products
        </Link>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            href={`/products/${product.slug}`}
            image={product.images[0]}
            name={product.name}
            price={formatPrice(product.price, product.currency)}
            category={product.category}
          />
        ))}
      </div>
    </section>
  );
}
