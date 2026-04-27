import Link from "next/link";

const previews = [
  {
    name: "Signature Hoodie",
    category: "Outerwear",
    accent: "from-stone-900 via-stone-800 to-stone-700",
    detail: "Heavyweight fleece with a clean everyday fit.",
  },
  {
    name: "Launch Tee",
    category: "Apparel",
    accent: "from-white via-stone-100 to-stone-200",
    detail: "Soft cotton jersey with a minimal chest mark.",
  },
  {
    name: "Sticker Pack",
    category: "Desk",
    accent: "from-amber-100 via-white to-stone-100",
    detail: "A tight set of icons, marks, and release-inspired decals.",
  },
] as const;

export function Hero() {
  // This hero is fully static, so it is a good fit for static rendering and caching.
  return (
    <section className="mx-auto w-full max-w-6xl rounded-[2rem] border border-stone-200/80 bg-white/90 px-6 py-8 shadow-[0_30px_80px_rgba(148,163,184,0.18)] sm:px-8 sm:py-10 lg:px-12 lg:py-14">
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
              Premium swag for engineers, creators, and people who care about craft.
            </p>
          </header>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/products"
              className="inline-flex items-center justify-center rounded-full bg-stone-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-stone-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-950"
            >
              Shop Collection
            </Link>
            <Link
              href="/products?sort=new"
              className="inline-flex items-center justify-center rounded-full border border-stone-300 bg-white px-6 py-3 text-sm font-semibold text-stone-700 transition hover:border-stone-400 hover:bg-stone-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-950"
            >
              Explore New Arrivals
            </Link>
          </div>

          <p className="mt-6 text-sm text-stone-500">
            Fast checkout · Secure by default · Limited drops
          </p>
        </div>

        <div aria-label="Featured product previews" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-2">
          <article className="flex min-h-[280px] flex-col justify-between rounded-[1.5rem] border border-stone-200 bg-[linear-gradient(180deg,#ffffff_0%,#f4f4f5_100%)] p-5 sm:col-span-2">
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
                Core drop
              </span>
            </div>

            <div className="mt-8 flex items-center justify-center">
              <div className="relative h-40 w-36">
                <div className="absolute inset-x-3 top-2 h-5 rounded-full border-2 border-stone-300 bg-transparent" />
                <div className="absolute left-1/2 top-0 h-8 w-px -translate-x-1/2 bg-stone-300" />
                <div
                  className={`absolute inset-x-0 top-7 h-30 rounded-[1.75rem] bg-linear-to-b ${previews[0].accent} shadow-lg`}
                />
                <div className="absolute inset-x-6 top-22 h-6 rounded-full bg-white/12" />
              </div>
            </div>

            <p className="mt-6 max-w-sm text-sm leading-7 text-stone-600">{previews[0].detail}</p>
          </article>

          {previews.slice(1).map((preview) => (
            <article
              key={preview.name}
              className="flex min-h-[220px] flex-col justify-between rounded-[1.5rem] border border-stone-200 bg-stone-50/80 p-5"
            >
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-stone-500">
                  {preview.category}
                </p>
                <h2 className="text-xl font-semibold tracking-tight text-stone-950">
                  {preview.name}
                </h2>
              </div>

              <div
                aria-hidden="true"
                className={`mt-6 h-24 rounded-[1.25rem] bg-linear-to-br ${preview.accent} shadow-sm`}
              />

              <p className="mt-4 text-sm leading-7 text-stone-600">{preview.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
