import Image from "next/image";
import Link from "next/link";
import { getFeaturedProducts } from "@/lib/api/products";

function formatPrice(price: number, currency: string) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
  }).format(price / 100);
}

function ProductCard({
  href,
  image,
  name,
  price,
  category,
}: {
  href: string;
  image?: string;
  name: string;
  price: string;
  category?: string;
}) {
  return (
    <article className="group overflow-hidden rounded-[1.75rem] border border-stone-200 bg-white shadow-[0_16px_40px_rgba(148,163,184,0.08)] transition hover:-translate-y-0.5 hover:shadow-[0_24px_50px_rgba(148,163,184,0.14)]">
      <Link
        href={href}
        className="block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-950"
      >
        <div className="relative aspect-4/3 overflow-hidden border-b border-stone-200 bg-[linear-gradient(180deg,#fafaf9_0%,#f3f4f6_100%)]">
          {image ? (
            <Image
              src={image}
              alt={name}
              fill
              sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
              className="object-contain p-6 transition duration-300 group-hover:scale-[1.02]"
            />
          ) : (
            <div className="flex h-full items-center justify-center p-6 text-sm text-stone-400">
              Product image coming soon
            </div>
          )}
        </div>

        <div className="space-y-3 p-5">
          {category ? (
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-stone-500">
              {category}
            </p>
          ) : null}
          <div className="flex items-start justify-between gap-4">
            <h3 className="text-lg font-semibold tracking-tight text-stone-950">
              {name}
            </h3>
            <p className="whitespace-nowrap text-sm font-semibold text-stone-700">
              {price}
            </p>
          </div>
          <p className="text-sm text-stone-500 transition group-hover:text-stone-700">
            View product details
          </p>
        </div>
      </Link>
    </article>
  );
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
          href="/products"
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
