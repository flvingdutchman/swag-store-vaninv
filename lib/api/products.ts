import { cacheLife, cacheTag } from "next/cache";
import { CACHE_TAGS } from "@/lib/cache/tags";

type Product = {
  id: string;
  name: string;
  slug: string;
  price: number;
  currency: string;
  images: string[];
  category?: string;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function parseProduct(value: unknown): Product | null {
  if (
    !isRecord(value) ||
    typeof value.id !== "string" ||
    typeof value.name !== "string" ||
    typeof value.slug !== "string" ||
    typeof value.price !== "number" ||
    typeof value.currency !== "string" ||
    !Array.isArray(value.images)
  ) {
    return null;
  }

  const images = value.images.filter((image): image is string => typeof image === "string");

  return {
    id: value.id,
    name: value.name,
    slug: value.slug,
    price: value.price,
    currency: value.currency,
    images,
    category: typeof value.category === "string" ? value.category : undefined,
  };
}

export async function getFeaturedProducts(): Promise<Product[]> {
  "use cache";

  // Featured products are catalog content, so they are good candidates for cache tags
  // and periodic revalidation instead of request-time fetching.
  cacheTag(CACHE_TAGS.products);
  cacheLife("hours");

  const baseUrl = process.env.API_BASE_URL;

  if (!baseUrl) {
    console.warn("[featured-products] Missing API_BASE_URL. Returning empty product list.");
    return [];
  }

  const headers = new Headers();

  if (process.env.API_BYPASS_TOKEN) {
    headers.set("x-vercel-protection-bypass", process.env.API_BYPASS_TOKEN);
  }

  try {
    console.info("[featured-products] Fetching featured products from API.");

    const response = await fetch(`${baseUrl}/products?featured=true&limit=6`, {
      headers,
      signal: AbortSignal.timeout(5_000),
    });

    if (!response.ok) {
      console.warn(
        `[featured-products] Request failed with status ${response.status}. Returning empty product list.`,
      );
      return [];
    }

    const payload: unknown = await response.json();

    if (!isRecord(payload) || payload.success !== true || !Array.isArray(payload.data)) {
      console.warn("[featured-products] Response shape was invalid. Returning empty product list.");
      return [];
    }

    const products = payload.data
      .map(parseProduct)
      .filter((product): product is Product => product !== null)
      .slice(0, 6);

    console.info(`[featured-products] Loaded ${products.length} featured products.`);

    return products;
  } catch {
    console.error("[featured-products] Unexpected error while fetching featured products.");
    return [];
  }
}

export type { Product };
