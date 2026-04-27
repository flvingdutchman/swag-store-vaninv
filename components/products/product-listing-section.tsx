import { getProducts, type ProductCategory } from "@/lib/api/products";
import { ProductSearchExperience } from "@/components/products/product-search-experience";

type ProductListingSectionProps = {
  actionPath: "/products" | "/search";
  category?: string;
  heading: string;
  query?: string;
};

function normalizeSearchParams({
  category,
  query,
}: Pick<ProductListingSectionProps, "category" | "query">) {
  const trimmedQuery = query?.trim() ?? "";
  const normalizedQuery = trimmedQuery.length > 0 ? trimmedQuery : undefined;
  const normalizedCategory = category?.trim() ? (category as ProductCategory) : undefined;

  return {
    category: normalizedCategory,
    hasActiveSearch: Boolean(normalizedQuery || normalizedCategory),
    query: normalizedQuery,
  };
}

export function ProductListingSkeleton() {
  return (
    <section className="space-y-6 rounded-[2rem] border border-stone-200/80 bg-white/90 p-8 shadow-[0_24px_60px_rgba(148,163,184,0.12)]">
      <div className="space-y-3">
        <div className="h-4 w-28 rounded-full bg-stone-200" />
        <div className="h-10 w-80 rounded-full bg-stone-200" />
        <div className="h-5 w-full max-w-2xl rounded-full bg-stone-100" />
      </div>
      <div className="h-36 rounded-[1.5rem] border border-stone-200 bg-stone-50/80" />
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 5 }).map((_, index) => (
          <div
            key={index}
            className="overflow-hidden rounded-[1.75rem] border border-stone-200 bg-white shadow-[0_16px_40px_rgba(148,163,184,0.08)]"
          >
            <div className="aspect-4/3 border-b border-stone-200 bg-stone-100" />
            <div className="space-y-3 p-5">
              <div className="h-3 w-20 rounded-full bg-stone-200" />
              <div className="h-5 w-3/4 rounded-full bg-stone-200" />
              <div className="h-4 w-24 rounded-full bg-stone-100" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export async function ProductListingSection({
  actionPath,
  category,
  heading,
  query,
}: ProductListingSectionProps) {
  const normalized = normalizeSearchParams({ category, query });
  const products = await getProducts({
    category: normalized.category,
    limit: normalized.hasActiveSearch ? 5 : 6,
    search: normalized.query,
  });

  return (
    <ProductSearchExperience
      actionPath={actionPath}
      heading={heading}
      initialCategory={normalized.category}
      initialHasActiveSearch={normalized.hasActiveSearch}
      initialProducts={products}
      initialQuery={normalized.query}
    />
  );
}
