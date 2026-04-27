import { Suspense } from "react";
import { FeaturedProducts } from "@/components/home/featured-products";
import { Hero } from "@/components/home/hero";
import {
  PromotionalBanner,
  PromotionalBannerSkeleton,
} from "@/components/home/promotional-banner";

export default function Home() {
  return (
    <main className="flex flex-1 px-6 py-16">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
        <Hero />
        <Suspense fallback={<PromotionalBannerSkeleton />}>
          <PromotionalBanner />
        </Suspense>
        <FeaturedProducts />
      </div>
    </main>
  );
}
