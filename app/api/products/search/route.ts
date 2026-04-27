import { NextResponse } from "next/server";
import { getProducts } from "@/lib/api/products";
import { PRODUCT_CATEGORIES } from "@/lib/products/categories";

function isValidCategory(value: string | null) {
  return value ? PRODUCT_CATEGORIES.includes(value as (typeof PRODUCT_CATEGORIES)[number]) : false;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q")?.trim() ?? "";
  const category = searchParams.get("category");
  const normalizedCategory = isValidCategory(category)
    ? (category as (typeof PRODUCT_CATEGORIES)[number])
    : undefined;
  const products = await getProducts({
    category: normalizedCategory,
    limit: 5,
    search: query || undefined,
  });

  return NextResponse.json({
    products,
  });
}
