import { cacheLife, cacheTag } from "next/cache";
import { CACHE_TAGS } from "@/lib/cache/tags";
import { PRODUCT_CATEGORIES, type ProductCategory } from "@/lib/products/categories";

const FALLBACK_PRODUCT_PARAM = "black-crewneck-t-shirt";

type Product = {
  id: string;
  name: string;
  slug: string;
  description?: string;
  price: number;
  currency: string;
  images: string[];
  category?: string;
};

type ProductSearchParams = {
  category?: ProductCategory;
  limit?: number;
  search?: string;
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
    description: typeof value.description === "string" ? value.description : undefined,
    price: value.price,
    currency: value.currency,
    images,
    category: typeof value.category === "string" ? value.category : undefined,
  };
}

function buildApiHeaders() {
  const headers = new Headers();

  if (process.env.API_BYPASS_TOKEN) {
    headers.set("x-vercel-protection-bypass", process.env.API_BYPASS_TOKEN);
  }

  return headers;
}

async function fetchJson(path: string) {
  const baseUrl = process.env.API_BASE_URL;

  if (!baseUrl) {
    return null;
  }

  const response = await fetch(`${baseUrl}${path}`, {
    headers: buildApiHeaders(),
    signal: AbortSignal.timeout(5_000),
  });

  if (!response.ok) {
    return null;
  }

  return (await response.json()) as unknown;
}

export async function getFeaturedProducts(): Promise<Product[]> {
  "use cache";

  // Featured products are catalog content, so they are good candidates for cache tags
  // and periodic revalidation instead of request-time fetching.
  cacheTag(CACHE_TAGS.products);
  cacheLife("hours");

  try {
    console.info("[featured-products] Fetching featured products from API.");
    const payload = await fetchJson("/products?featured=true&limit=6");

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

export async function getProducts({
  category,
  limit = 5,
  search,
}: ProductSearchParams = {}): Promise<Product[]> {
  "use cache";

  // Product listing data is catalog content, so it is safe to cache and revalidate
  // when product data changes.
  cacheTag(CACHE_TAGS.products);
  cacheLife("hours");

  const query = new URLSearchParams();
  query.set("limit", String(limit));

  if (category) {
    query.set("category", category);
  }

  if (search) {
    query.set("search", search);
  }

  try {
    console.info(`[products] Fetching product list with query "${query.toString()}".`);
    const payload = await fetchJson(`/products?${query.toString()}`);

    if (!isRecord(payload) || payload.success !== true || !Array.isArray(payload.data)) {
      console.warn("[products] Product list response shape was invalid.");
      return [];
    }

    const products = payload.data
      .map(parseProduct)
      .filter((product): product is Product => product !== null)
      .slice(0, limit);

    console.info(`[products] Loaded ${products.length} product(s).`);

    return products;
  } catch {
    console.error("[products] Unexpected error while fetching product list.");
    return [];
  }
}

export async function getProductByParam(param: string): Promise<Product | null> {
  "use cache";

  // Product detail pages are stable catalog content, so they are safe to cache and
  // revalidate on demand when the catalog changes.
  cacheTag(CACHE_TAGS.products);
  cacheTag(CACHE_TAGS.product(param));
  cacheLife("hours");

  if (!process.env.API_BASE_URL) {
    console.warn(`[product-detail] Missing API_BASE_URL. Unable to load "${param}".`);
    return null;
  }

  try {
    console.info(`[product-detail] Fetching product "${param}" from API.`);
    const payload = await fetchJson(`/products/${encodeURIComponent(param)}`);

    if (!isRecord(payload) || payload.success !== true) {
      console.warn(`[product-detail] Response shape was invalid for "${param}".`);
      return null;
    }

    const product = parseProduct(payload.data);

    if (!product) {
      console.warn(`[product-detail] Product payload was invalid for "${param}".`);
      return null;
    }

    cacheTag(CACHE_TAGS.product(product.id));
    cacheTag(CACHE_TAGS.product(product.slug));

    console.info(`[product-detail] Loaded product "${product.slug}".`);

    return product;
  } catch {
    console.error(`[product-detail] Unexpected error while fetching "${param}".`);
    return null;
  }
}

export async function getProductParams(): Promise<Array<{ param: string }>> {
  "use cache";

  cacheTag(CACHE_TAGS.products);
  cacheLife("hours");

  if (!process.env.API_BASE_URL) {
    console.warn(
      `[product-detail] Missing API_BASE_URL. Falling back to "${FALLBACK_PRODUCT_PARAM}" for static params.`,
    );
    return [{ param: FALLBACK_PRODUCT_PARAM }];
  }

  try {
    console.info("[product-detail] Fetching product params from API.");
    const payload = await fetchJson("/products?limit=100");

    if (!isRecord(payload) || payload.success !== true || !Array.isArray(payload.data)) {
      console.warn("[product-detail] Product params response shape was invalid.");
      return [];
    }

    const params = payload.data
      .map(parseProduct)
      .filter((product): product is Product => product !== null)
      .map((product) => ({ param: product.slug }));

    if (params.length === 0) {
      console.warn(
        `[product-detail] No valid product params found. Falling back to "${FALLBACK_PRODUCT_PARAM}".`,
      );
      return [{ param: FALLBACK_PRODUCT_PARAM }];
    }

    console.info(`[product-detail] Generated ${params.length} static product params.`);

    return params;
  } catch {
    console.error("[product-detail] Unexpected error while generating static params.");
    return [{ param: FALLBACK_PRODUCT_PARAM }];
  }
}

export { PRODUCT_CATEGORIES };
export type { Product, ProductCategory, ProductSearchParams };
