export const CACHE_TAGS = {
  products: "products",
  featuredProducts: "products:featured",
  product: (id: string) => `product:${id}`,
  categories: "categories",
} as const;
