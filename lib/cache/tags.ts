export const CACHE_TAGS = {
  products: "products",
  product: (id: string) => `product:${id}`,
  categories: "categories",
} as const;
