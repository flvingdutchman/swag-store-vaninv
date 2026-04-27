import { PurchaseControls } from "@/components/products/purchase-controls";
import { getProductStock } from "@/lib/api/stock";

type ProductStockPanelProps = {
  productId: string;
};

function StockMessage({
  label,
  tone,
}: {
  label: string;
  tone: "neutral" | "success" | "warning" | "danger";
}) {
  const toneClasses = {
    neutral: "border-stone-200 bg-stone-50 text-stone-600",
    success: "border-emerald-200 bg-emerald-50 text-emerald-700",
    warning: "border-amber-200 bg-amber-50 text-amber-700",
    danger: "border-rose-200 bg-rose-50 text-rose-700",
  } as const;

  return (
    <p
      className={`inline-flex w-fit rounded-full border px-3 py-2 text-sm font-medium ${toneClasses[tone]}`}
    >
      {label}
    </p>
  );
}

export function ProductStockPanelSkeleton() {
  return (
    <section
      aria-hidden="true"
      className="space-y-4 rounded-[1.5rem] border border-stone-200 bg-stone-50/80 p-5"
    >
      <div className="space-y-3">
        <div className="h-5 w-24 rounded-full bg-stone-200" />
        <div className="h-10 w-48 rounded-full bg-stone-100" />
      </div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
        <div className="space-y-2">
          <div className="h-4 w-16 rounded-full bg-stone-200" />
          <div className="h-12 w-28 rounded-2xl bg-stone-100" />
        </div>
        <div className="h-12 w-32 rounded-full bg-stone-200" />
      </div>
    </section>
  );
}

export async function ProductStockPanel({ productId }: ProductStockPanelProps) {
  const stock = await getProductStock(productId);

  if (!stock) {
    return (
      <section className="space-y-4 rounded-[1.5rem] border border-stone-200 bg-stone-50/80 p-5">
        <div className="space-y-2">
          <h2 className="text-base font-semibold text-stone-950">
            Availability
          </h2>
          <StockMessage
            label="Stock information is temporarily unavailable"
            tone="neutral"
          />
        </div>
        <PurchaseControls productId={productId} maxQuantity={0} disabled />
      </section>
    );
  }

  const stockLabel = !stock.inStock
    ? "Out of stock"
    : stock.lowStock
      ? `Low stock: ${stock.stock} left`
      : `In stock: ${stock.stock} available`;

  const stockTone = !stock.inStock
    ? "danger"
    : stock.lowStock
      ? "warning"
      : "success";

  return (
    <section className="space-y-4 rounded-[1.5rem] border border-stone-200 bg-stone-50/80 p-5">
      <div className="space-y-2">
        <h2 className="text-base font-semibold text-stone-950">Availability</h2>
        <StockMessage label={stockLabel} tone={stockTone} />
      </div>
      <PurchaseControls
        productId={productId}
        maxQuantity={stock.stock}
        disabled={!stock.inStock}
      />
    </section>
  );
}
