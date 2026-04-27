import Link from "next/link";
import { getProducts, type ProductCategory } from "@/lib/api/products";
import { ProductCard } from "@/components/products/product-card";
import { PRODUCT_CATEGORIES } from "@/lib/products/categories";

type ProductBrowseSectionProps = {
  category?: string;
  heading: string;
  query?: string;
};

function formatCategoryLabel(category: ProductCategory) {
  return category.replace("-", " ");
}

function formatPrice(price: number, currency: string) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
  }).format(price / 100);
}

function normalizeSearchParams({
  category,
  query,
}: Pick<ProductBrowseSectionProps, "category" | "query">) {
  const trimmedQuery = query?.trim() ?? "";
  const normalizedQuery = trimmedQuery.length > 0 ? trimmedQuery : undefined;
  const normalizedCategory = category?.trim() ? (category as ProductCategory) : undefined;

  return {
    category: normalizedCategory,
    hasActiveSearch: Boolean(normalizedQuery || normalizedCategory),
    query: normalizedQuery,
  };
}

export async function ProductBrowseSection({
  category,
  heading,
  query,
}: ProductBrowseSectionProps) {
  const normalized = normalizeSearchParams({ category, query });
  const products = await getProducts({
    category: normalized.category,
    limit: normalized.hasActiveSearch ? 5 : 6,
    search: normalized.query,
  });

  return (
    <section className="space-y-6 rounded-[2rem] border border-stone-200/80 bg-white/90 p-8 shadow-[0_24px_60px_rgba(148,163,184,0.12)]">
      <div className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-stone-500">
          Product catalog
        </p>
        <h1 className="text-4xl font-semibold tracking-tight text-stone-950">{heading}</h1>
        <p className="max-w-2xl text-base leading-8 text-stone-600">
          Browse the catalog with a fully server-rendered listing and shareable URL filters.
        </p>
      </div>

      <form
        action="/products"
        className="grid gap-4 rounded-[1.5rem] border border-stone-200 bg-stone-50/70 p-5 md:grid-cols-[1fr_220px_auto]"
      >
        <label className="flex flex-col gap-2">
          <span className="text-sm font-medium text-stone-700">Search products</span>
          <input
            type="search"
            name="q"
            defaultValue={normalized.query}
            placeholder="Search for hoodies, mugs, stickers..."
            className="rounded-2xl border border-stone-300 bg-white px-4 py-3 text-stone-900 shadow-sm outline-none transition focus:border-stone-950"
          />
        </label>

        <label className="flex flex-col gap-2">
          <span className="text-sm font-medium text-stone-700">Category</span>
          <select
            name="category"
            defaultValue={normalized.category}
            className="rounded-2xl border border-stone-300 bg-white px-4 py-3 text-stone-900 shadow-sm outline-none transition focus:border-stone-950"
          >
            <option value="">All categories</option>
            {PRODUCT_CATEGORIES.map((option) => (
              <option key={option} value={option}>
                {formatCategoryLabel(option)}
              </option>
            ))}
          </select>
        </label>

        <div className="flex flex-col justify-end gap-3 sm:flex-row md:justify-start">
          <button
            type="submit"
            className="inline-flex items-center justify-center rounded-full bg-stone-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-stone-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-950"
          >
            Apply
          </button>
          <Link
            href="/products"
            className="inline-flex items-center justify-center rounded-full border border-stone-300 bg-white px-6 py-3 text-sm font-semibold text-stone-700 transition hover:border-stone-400 hover:bg-stone-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-950"
          >
            Reset
          </Link>
        </div>
      </form>

      {products.length === 0 ? (
        <div className="rounded-[1.5rem] border border-dashed border-stone-300 bg-stone-50 p-6 text-sm leading-7 text-stone-600">
          {normalized.hasActiveSearch
            ? "No products matched your search. Try a different term or category."
            : "Products are temporarily unavailable. Please check back shortly."}
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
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
      )}
    </section>
  );
}
