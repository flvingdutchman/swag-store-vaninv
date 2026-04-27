const PRODUCT_CATEGORIES = [
  "bottles",
  "cups",
  "mugs",
  "desk",
  "stationery",
  "accessories",
  "bags",
  "hats",
  "t-shirts",
  "hoodies",
  "socks",
  "tech",
  "books",
] as const;

type ProductCategory = (typeof PRODUCT_CATEGORIES)[number];

export { PRODUCT_CATEGORIES };
export type { ProductCategory };
