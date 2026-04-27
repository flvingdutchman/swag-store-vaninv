"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, useTransition } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { PRODUCT_CATEGORIES, type ProductCategory } from "@/lib/products/categories";

type ProductSearchFormProps = {
  actionPath: "/products" | "/search";
  category?: string;
  query?: string;
};

function formatCategoryLabel(category: ProductCategory) {
  return category.replace("-", " ");
}

export function ProductSearchForm({
  actionPath,
  category = "",
  query = "",
}: ProductSearchFormProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();
  const [autoSearchTick, setAutoSearchTick] = useState(0);
  const queryInputRef = useRef<HTMLInputElement>(null);
  const categoryInputRef = useRef<HTMLSelectElement>(null);

  const pushSearch = useCallback((nextQuery: string, nextCategory: string) => {
    const params = new URLSearchParams(searchParams.toString());
    const trimmedQuery = nextQuery.trim();

    if (trimmedQuery) {
      params.set("q", trimmedQuery);
    } else {
      params.delete("q");
    }

    if (nextCategory) {
      params.set("category", nextCategory);
    } else {
      params.delete("category");
    }

    const nextUrl = params.toString() ? `${actionPath}?${params.toString()}` : actionPath;

    startTransition(() => {
      router.push(nextUrl);
    });
  }, [actionPath, router, searchParams]);

  useEffect(() => {
    const trimmedQuery = queryInputRef.current?.value.trim() ?? "";
    const selectedCategory = categoryInputRef.current?.value ?? "";

    if (trimmedQuery.length > 0 && trimmedQuery.length < 3) {
      return;
    }

    if (
      trimmedQuery === (query ?? "") &&
      selectedCategory === (category ?? "")
    ) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      pushSearch(trimmedQuery, selectedCategory);
    }, 350);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [autoSearchTick, category, pushSearch, query]);

  return (
    <form
      action={actionPath}
      onSubmit={(event) => {
        event.preventDefault();
        pushSearch(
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
          defaultValue={query}
          onChange={() => {
            setAutoSearchTick((value) => value + 1);
          }}
          placeholder="Search for hoodies, mugs, stickers..."
          className="rounded-2xl border border-stone-300 bg-white px-4 py-3 text-stone-900 shadow-sm outline-none transition focus:border-stone-950"
        />
      </label>

      <label className="flex flex-col gap-2">
        <span className="text-sm font-medium text-stone-700">Category</span>
        <select
          ref={categoryInputRef}
          name="category"
          defaultValue={category}
          onChange={() => {
            setAutoSearchTick((value) => value + 1);
          }}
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
          Search
        </button>
        <Link
          href={actionPath}
          className="inline-flex items-center justify-center rounded-full border border-stone-300 bg-white px-6 py-3 text-sm font-semibold text-stone-700 transition hover:border-stone-400 hover:bg-stone-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-950"
        >
          Reset
        </Link>
      </div>

      {isPending ? (
        <p className="text-sm text-stone-500 md:col-span-3">Updating results…</p>
      ) : null}
    </form>
  );
}
