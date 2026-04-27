import Link from "next/link";
import { getPromotion } from "@/lib/api/promotions";

function formatExpiry(value?: string) {
  if (!value) {
    return null;
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return null;
  }

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
  }).format(date);
}

export async function PromotionalBanner() {
  // Promotions can change on each request, so this component stays dynamic and is not cached.
  const promotion = await getPromotion();

  if (!promotion || promotion.active === false) {
    return null;
  }

  const expiryLabel = formatExpiry(promotion.validUntil);

  return (
    <section
      aria-label="Current promotion"
      className="mx-auto w-full max-w-6xl rounded-[1.75rem] border border-amber-200/80 bg-[linear-gradient(180deg,#fffdf9_0%,#fff8ee_100%)] px-5 py-5 shadow-[0_18px_45px_rgba(245,158,11,0.08)] sm:px-6"
    >
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-amber-700">
            Current drop
          </p>
          <h2 className="text-xl font-semibold tracking-tight text-stone-950 sm:text-2xl">
            {promotion.title}
          </h2>
          {promotion.description ? (
            <p className="max-w-2xl text-sm leading-7 text-stone-600 sm:text-base">
              {promotion.description}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-end">
          {typeof promotion.discountPercent === "number" ? (
            <p className="rounded-full border border-amber-200 bg-white px-4 py-2 text-sm font-semibold text-amber-700">
              {promotion.discountPercent}% off
            </p>
          ) : null}

          {promotion.code ? (
            <p className="rounded-full border border-stone-200 bg-white px-4 py-2 text-sm text-stone-700">
              Code: <span className="font-semibold text-stone-950">{promotion.code}</span>
            </p>
          ) : null}

          {expiryLabel ? (
            <p className="text-sm text-stone-500">Ends {expiryLabel}</p>
          ) : null}

          <Link
            href="/products"
            className="inline-flex items-center justify-center rounded-full bg-stone-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-stone-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-950"
          >
            Shop the sale
          </Link>
        </div>
      </div>
    </section>
  );
}

export function PromotionalBannerSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="mx-auto w-full max-w-6xl rounded-[1.75rem] border border-stone-200/80 bg-white/80 px-5 py-5 shadow-[0_18px_40px_rgba(148,163,184,0.08)] sm:px-6"
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="space-y-3">
          <div className="h-3 w-28 rounded-full bg-stone-200" />
          <div className="h-7 w-64 rounded-full bg-stone-200" />
          <div className="h-4 w-full max-w-xl rounded-full bg-stone-100" />
        </div>
        <div className="flex gap-3">
          <div className="h-10 w-24 rounded-full bg-stone-200" />
          <div className="h-10 w-36 rounded-full bg-stone-200" />
        </div>
      </div>
    </div>
  );
}
