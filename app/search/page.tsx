import { Suspense } from "react";
import { ProductListingSection } from "@/components/products/product-listing-section";
import { ProductListingSkeleton } from "@/components/products/product-listing-section";

type SearchPageProps = {
  searchParams: Promise<{
    category?: string;
    q?: string;
  }>;
};

export default async function SearchPage({ searchParams }: SearchPageProps) {
  return (
    <main className="flex flex-1 px-6 py-16">
      <div className="mx-auto w-full max-w-6xl">
        <Suspense fallback={<ProductListingSkeleton />}>
          <SearchListing searchParams={searchParams} />
        </Suspense>
      </div>
    </main>
  );
}

async function SearchListing({
  searchParams,
}: {
  searchParams: SearchPageProps["searchParams"];
}) {
  const { category, q } = await searchParams;

  return (
    <ProductListingSection
      actionPath="/search"
      category={category}
      heading="Search the catalog"
      query={q}
    />
  );
}
