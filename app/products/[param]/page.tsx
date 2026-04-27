import { Suspense } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ProductStockPanel,
  ProductStockPanelSkeleton,
} from "@/components/products/product-stock-panel";
import { getProductByParam, getProductParams } from "@/lib/api/products";

type ProductDetailPageProps = {
  params: Promise<{
    param: string;
  }>;
};

function formatPrice(price: number, currency: string) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
  }).format(price / 100);
}

export async function generateStaticParams() {
  return getProductParams();
}

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const { param } = await params;
  const product = await getProductByParam(param);

  if (!product) {
    notFound();
  }

  return (
    <main className="flex flex-1 px-6 py-16">
      <article className="mx-auto grid w-full max-w-6xl gap-8 rounded-[2rem] border border-stone-200/80 bg-white/90 p-8 shadow-[0_24px_60px_rgba(148,163,184,0.12)] lg:grid-cols-[1fr_0.9fr]">
        <div className="relative overflow-hidden rounded-[1.75rem] border border-stone-200 bg-[linear-gradient(180deg,#fafaf9_0%,#f3f4f6_100%)]">
          <div className="relative aspect-square">
            {product.images[0] ? (
              <Image
                src={product.images[0]}
                alt={product.name}
                fill
                sizes="(max-width: 1023px) 100vw, 50vw"
                className="object-contain p-8"
                priority
              />
            ) : (
              <div className="flex h-full items-center justify-center p-8 text-sm text-stone-400">
                Product image coming soon
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col justify-center gap-6">
          <div className="space-y-3">
            {product.category ? (
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-stone-500">
                {product.category}
              </p>
            ) : null}
            <h1 className="text-4xl font-semibold tracking-tight text-stone-950">{product.name}</h1>
            <p className="text-lg font-semibold text-stone-700">
              {formatPrice(product.price, product.currency)}
            </p>
          </div>

          {product.description ? (
            <p className="max-w-2xl text-base leading-8 text-stone-600">{product.description}</p>
          ) : (
            <p className="max-w-2xl text-base leading-8 text-stone-500">
              Product details will be expanded in the next UI pass.
            </p>
          )}

          <Suspense fallback={<ProductStockPanelSkeleton />}>
            <ProductStockPanel productId={product.id} />
          </Suspense>
        </div>
      </article>
    </main>
  );
}
