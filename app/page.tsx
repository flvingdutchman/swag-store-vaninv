export default function Home() {
  return (
    <main className="flex flex-1 px-6 py-16">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 rounded-[2rem] border border-stone-200/80 bg-white/85 px-8 py-12 shadow-[0_30px_80px_rgba(148,163,184,0.22)] md:px-12 md:py-16">
        <div className="space-y-4">
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-amber-700">
            Next.js 16 Storefront Lab
          </p>
          <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-balance md:text-6xl">
            Swag store foundation ready for caching, streaming, and secure server actions.
          </h1>
          <p className="max-w-2xl text-base leading-8 text-stone-600 md:text-lg">
            The project is now bootstrapped with Next.js 16, TypeScript, Tailwind CSS, and a
            dev container. Next we can shape the API client, catalog pages, cart flow, and
            revalidation story around the assignment spec.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <section className="rounded-2xl border border-stone-200 bg-stone-50/90 p-5">
            <h2 className="text-lg font-semibold">Static catalog layer</h2>
            <p className="mt-2 text-sm leading-7 text-stone-600">
              We&apos;ll cache products, categories, and product detail content with tagged
              server-side fetches.
            </p>
          </section>
          <section className="rounded-2xl border border-stone-200 bg-stone-50/90 p-5">
            <h2 className="text-lg font-semibold">Dynamic commerce flow</h2>
            <p className="mt-2 text-sm leading-7 text-stone-600">
              Cart tokens, stock checks, and form submissions will stay dynamic and request-aware.
            </p>
          </section>
          <section className="rounded-2xl border border-stone-200 bg-stone-50/90 p-5">
            <h2 className="text-lg font-semibold">Security by default</h2>
            <p className="mt-2 text-sm leading-7 text-stone-600">
              CSP, safe CORS handling, secret boundaries, and typed server code are part of the
              build from the beginning.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
