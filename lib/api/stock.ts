import { unstable_noStore as noStore } from "next/cache";

type ProductStock = {
  productId: string;
  stock: number;
  inStock: boolean;
  lowStock: boolean;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function parseStock(value: unknown): ProductStock | null {
  if (
    !isRecord(value) ||
    typeof value.productId !== "string" ||
    typeof value.stock !== "number" ||
    typeof value.inStock !== "boolean" ||
    typeof value.lowStock !== "boolean"
  ) {
    return null;
  }

  return {
    productId: value.productId,
    stock: value.stock,
    inStock: value.inStock,
    lowStock: value.lowStock,
  };
}

export async function getProductStock(productId: string): Promise<ProductStock | null> {
  // Stock changes frequently, so it must stay request-time data and should not be cached.
  noStore();

  const baseUrl = process.env.API_BASE_URL;

  if (!baseUrl) {
    console.warn(`[product-stock] Missing API_BASE_URL. Unable to load stock for "${productId}".`);
    return null;
  }

  const headers = new Headers();

  if (process.env.API_BYPASS_TOKEN) {
    headers.set("x-vercel-protection-bypass", process.env.API_BYPASS_TOKEN);
  }

  try {
    console.info(`[product-stock] Fetching stock for "${productId}" from API.`);

    const response = await fetch(`${baseUrl}/products/${encodeURIComponent(productId)}/stock`, {
      cache: "no-store",
      headers,
      signal: AbortSignal.timeout(5_000),
    });

    if (!response.ok) {
      console.warn(`[product-stock] Request failed with status ${response.status} for "${productId}".`);
      return null;
    }

    const payload: unknown = await response.json();

    if (!isRecord(payload) || payload.success !== true) {
      console.warn(`[product-stock] Response shape was invalid for "${productId}".`);
      return null;
    }

    const stock = parseStock(payload.data);

    if (!stock) {
      console.warn(`[product-stock] Stock payload was invalid for "${productId}".`);
      return null;
    }

    console.info(`[product-stock] Loaded stock=${stock.stock} for "${productId}".`);

    return stock;
  } catch {
    console.error(`[product-stock] Unexpected error while fetching "${productId}".`);
    return null;
  }
}

export type { ProductStock };
