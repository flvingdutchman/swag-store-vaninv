"use client";

import Link from "next/link";
import { useCallback, useRef, useState, useTransition } from "react";
import { ProductCard } from "@/components/products/product-card";
import { PRODUCT_CATEGORIES, type ProductCategory } from "@/lib/products/categories";

type Product = {
  id: string;
  name: string;
  slug: string;
  price: number;
  currency: string;
  images: string[];
  category?: string;
};

type ProductSearchExperienceProps = {
  actionPath: "/products" | "/search";
  heading: string;
  initialCategory?: string;
  initialHasActiveSearch: boolean;
  initialProducts: Product[];
  initialQuery?: string;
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

function ProductGrid({ products }: { products: Product[] }) {
  return (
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
  );
}

function LoadingGrid() {
  return (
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
  );
}

export function ProductSearchExperience({
  actionPath,
  heading,
  initialCategory = "",
  initialHasActiveSearch,
  initialProducts,
  initialQuery = "",
}: ProductSearchExperienceProps) {
  const [isPending, startTransition] = useTransition();
  const [products, setProducts] = useState(initialProducts);
  const [hasActiveSearch, setHasActiveSearch] = useState(initialHasActiveSearch);
  const queryInputRef = useRef<HTMLInputElement>(null);
  const categoryInputRef = useRef<HTMLSelectElement>(null);
  const requestIdRef = useRef(0);
  const debounceTimeoutRef = useRef<number | null>(null);

  const runSearch = useCallback(
    (nextQuery: string, nextCategory: string) => {
      const trimmedQuery = nextQuery.trim();
      const params = new URLSearchParams();

      if (trimmedQuery) {
        params.set("q", trimmedQuery);
      }

      if (nextCategory) {
        params.set("category", nextCategory);
      }

      const nextUrl = params.toString() ? `${actionPath}?${params.toString()}` : actionPath;
      window.history.replaceState(null, "", nextUrl);

      const currentRequestId = ++requestIdRef.current;
      const endpoint = `/api/products/search?${params.toString()}`;

      startTransition(async () => {
        const response = await fetch(endpoint);

        if (!response.ok) {
          if (currentRequestId === requestIdRef.current) {
            setProducts([]);
            setHasActiveSearch(Boolean(trimmedQuery || nextCategory));
          }
          return;
        }

        const payload = (await response.json()) as { products?: Product[] };

        if (currentRequestId !== requestIdRef.current) {
          return;
        }

        setProducts(Array.isArray(payload.products) ? payload.products : []);
        setHasActiveSearch(Boolean(trimmedQuery || nextCategory));
      });
    },
    [actionPath],
  );

  function scheduleAutoSearch() {
    if (debounceTimeoutRef.current) {
      window.clearTimeout(debounceTimeoutRef.current);
    }

    const query = queryInputRef.current?.value.trim() ?? "";
    const category = categoryInputRef.current?.value ?? "";

    if (query.length > 0 && query.length < 3) {
      return;
    }

    debounceTimeoutRef.current = window.setTimeout(() => {
      runSearch(query, category);
    }, 350);
  }

  return (
    <section className="space-y-6 rounded-[2rem] border border-stone-200/80 bg-white/90 p-8 shadow-[0_24px_60px_rgba(148,163,184,0.12)]">
      <div className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-stone-500">
          Product search
        </p>
        <h1 className="text-4xl font-semibold tracking-tight text-stone-950">{heading}</h1>
        <p className="max-w-2xl text-base leading-8 text-stone-600">
          Browse the catalog, filter by category, and keep your search state in the URL.
        </p>
      </div>

      <form
        action={actionPath}
        onSubmit={(event) => {
          event.preventDefault();
          runSearch(
            queryInputRef.current?.value ?? "",
            categoryInputRef.current?.value ?? "",
          );
        }}
        className="grid gap-4 rounded-[1.5rem] border border-stone-200 bg-stone-50/70 p-5 md:grid-cols-[1fr_220px_auto]"
      >
        <label className="flex flex-col gap-2">
          <span className="text-sm font-medium text-stone-700">Search products</span>
          <input
            ref={queryInputRef}
            type="search"
            name="q"
            defaultValue={initialQuery}
            onChange={scheduleAutoSearch}
            placeholder="Search for hoodies, mugs, stickers..."
            className="rounded-2xl border border-stone-300 bg-white px-4 py-3 text-stone-900 shadow-sm outline-none transition focus:border-stone-950"
          />
        </label>

        <label className="flex flex-col gap-2">
          <span className="text-sm font-medium text-stone-700">Category</span>
          <select
            ref={categoryInputRef}
            name="category"
            defaultValue={initialCategory}
            onChange={scheduleAutoSearch}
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

        <div className="flex flex-col gap-3 self-end sm:flex-row md:justify-start">
          <button
            type="submit"
            className="inline-flex h-11 items-center justify-center rounded-full bg-stone-950 px-5 text-sm font-semibold text-white transition hover:bg-stone-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-950"
          >
            Search
          </button>
          <Link
            href={actionPath}
            onClick={(event) => {
              event.preventDefault();

              if (queryInputRef.current) {
                queryInputRef.current.value = "";
              }

              if (categoryInputRef.current) {
                categoryInputRef.current.value = "";
              }

              runSearch("", "");
            }}
            className="inline-flex h-11 items-center justify-center rounded-full border border-stone-300 bg-white px-5 text-sm font-semibold text-stone-700 transition hover:border-stone-400 hover:bg-stone-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-950"
          >
            Reset
          </Link>
        </div>
      </form>

      {isPending ? <p className="text-sm text-stone-500">Updating results…</p> : null}

      {isPending ? (
        <LoadingGrid />
      ) : products.length === 0 ? (
        <div className="rounded-[1.5rem] border border-dashed border-stone-300 bg-stone-50 p-6 text-sm leading-7 text-stone-600">
          {hasActiveSearch
            ? "No products matched your search. Try a different term or category."
            : "Products are temporarily unavailable. Please check back shortly."}
        </div>
      ) : (
        <ProductGrid products={products} />
      )}
    </section>
  );
}
