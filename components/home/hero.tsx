import Image from "next/image";
import Link from "next/link";

const previews = [
  {
    name: "Black Desk Mat",
    slug: "black-desk-mat",
    category: "Desk",
    price: 4000,
    currency: "USD",
    image:
      "https://i8qy5y6gxkdgdcv9.public.blob.vercel-storage.com/storefront/black-desk-mat.png",
    detail: "Large black desk mat with a minimal footprint and a clean corner mark.",
  },
  {
    name: "Matte Black Stainless Steel Water Bottle",
    slug: "matte-black-stainless-steel-water-bottle",
    category: "Bottles",
    price: 3500,
    currency: "USD",
    image:
      "https://i8qy5y6gxkdgdcv9.public.blob.vercel-storage.com/storefront/matte-black-stainless-steel-water-bottle.png",
    detail: "Insulated, durable, and travel-ready for long build sessions.",
  },
  {
    name: "Black Notebook (Hardcover)",
    slug: "black-notebook-hardcover",
    category: "Stationery",
    price: 2400,
    currency: "USD",
    image:
      "https://i8qy5y6gxkdgdcv9.public.blob.vercel-storage.com/storefront/black-notebook-hardcover.png",
    detail: "A durable daily notebook for ideas, planning, and release notes.",
  },
] as const;

function formatPrice(price: number, currency: string) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
  }).format(price / 100);
}

export function Hero() {
  return (
    <section className="mx-auto w-full max-w-6xl rounded-4xl border border-stone-200/80 bg-white/90 px-6 py-8 shadow-[0_30px_80px_rgba(148,163,184,0.18)] sm:px-8 sm:py-10 lg:px-12 lg:py-14">
      <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
        <div className="flex flex-col justify-center">
          <p className="inline-flex w-fit rounded-full border border-stone-200 bg-stone-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.26em] text-stone-700">
            SWAG STORE · DEV ESSENTIALS
          </p>

          <header className="mt-6 space-y-5">
            <h1 className="max-w-xl text-4xl font-semibold tracking-tight text-stone-950 sm:text-5xl lg:text-6xl">
              Built for Developers Who Ship
            </h1>
            <p className="max-w-2xl text-base leading-8 text-stone-600 sm:text-lg">
              Premium swag for engineers, creators, and people who care about
              craft.
            </p>
          </header>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/search"
              className="inline-flex items-center justify-center rounded-full bg-stone-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-stone-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-950"
            >
              Shop Collection
            </Link>
            <Link
              href="/search"
              className="inline-flex items-center justify-center rounded-full border border-stone-300 bg-white px-6 py-3 text-sm font-semibold text-stone-700 transition hover:border-stone-400 hover:bg-stone-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-950"
            >
              Explore New Arrivals
            </Link>
          </div>

          <p className="mt-6 text-sm text-stone-500">
            Fast checkout · Secure by default · Limited drops
          </p>
        </div>

        <div
          aria-label="Featured product previews"
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-2"
        >
          <article className="flex min-h-[280px] flex-col justify-between rounded-4xl border border-stone-200 bg-[linear-gradient(180deg,#ffffff_0%,#f4f4f5_100%)] p-5 sm:col-span-2">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-stone-500">
                  {previews[0].category}
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-stone-950">
                  {previews[0].name}
                </h2>
              </div>
              <span className="rounded-full border border-stone-200 bg-white px-3 py-1 text-xs font-medium text-stone-600">
                {formatPrice(previews[0].price, previews[0].currency)}
              </span>
            </div>

            <div className="relative mt-8 flex min-h-44 items-center justify-center overflow-hidden rounded-[2rem] border border-stone-200 bg-white/80">
              <Image
                src={previews[0].image}
                alt={previews[0].name}
                fill
                sizes="(max-width: 1023px) 100vw, 40vw"
                className="object-contain p-6"
              />
            </div>

            <div className="mt-6 flex items-end justify-between gap-4">
              <p className="max-w-sm text-sm leading-7 text-stone-600">
                {previews[0].detail}
              </p>
              <Link
                href={`/products/${previews[0].slug}`}
                className="inline-flex shrink-0 items-center rounded-full border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-stone-700 transition hover:border-stone-400 hover:bg-stone-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-950"
              >
                View product
              </Link>
            </div>
          </article>

          {previews.slice(1).map((preview) => (
            <article
              key={preview.name}
              className="flex min-h-55 flex-col justify-between rounded-4xl border border-stone-200 bg-stone-50/80 p-5"
            >
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-stone-500">
                  {preview.category}
                </p>
                <h2 className="text-xl font-semibold tracking-tight text-stone-950">
                  {preview.name}
                </h2>
                <p className="text-sm font-semibold text-stone-700">
                  {formatPrice(preview.price, preview.currency)}
                </p>
              </div>

              <div className="relative mt-6 h-28 overflow-hidden rounded-[1.25rem] border border-stone-200 bg-white">
                <Image
                  src={preview.image}
                  alt={preview.name}
                  fill
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 20vw"
                  className="object-contain p-4"
                />
              </div>

              <div className="mt-4 space-y-4">
                <p className="text-sm leading-7 text-stone-600">{preview.detail}</p>
                <Link
                  href={`/products/${preview.slug}`}
                  className="inline-flex items-center text-sm font-medium text-stone-700 transition hover:text-stone-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-950"
                >
                  View product
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
