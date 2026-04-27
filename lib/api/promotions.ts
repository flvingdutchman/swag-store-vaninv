import { unstable_noStore as noStore } from "next/cache";

type Promotion = {
  id: string;
  title: string;
  description?: string;
  discountPercent?: number;
  code?: string;
  validUntil?: string;
  active?: boolean;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function parsePromotion(value: unknown): Promotion | null {
  if (!isRecord(value) || typeof value.title !== "string" || typeof value.id !== "string") {
    return null;
  }

  const promotion: Promotion = {
    id: value.id,
    title: value.title,
  };

  if (typeof value.description === "string") {
    promotion.description = value.description;
  }

  if (typeof value.discountPercent === "number") {
    promotion.discountPercent = value.discountPercent;
  }

  if (typeof value.code === "string") {
    promotion.code = value.code;
  }

  if (typeof value.validUntil === "string") {
    promotion.validUntil = value.validUntil;
  }

  if (typeof value.active === "boolean") {
    promotion.active = value.active;
  }

  return promotion;
}

export async function getPromotion(): Promise<Promotion | null> {
  noStore();

  const baseUrl = process.env.API_BASE_URL;

  if (!baseUrl) {
    return null;
  }

  const headers = new Headers();

  if (process.env.API_BYPASS_TOKEN) {
    headers.set("x-vercel-protection-bypass", process.env.API_BYPASS_TOKEN);
  }

  try {
    const response = await fetch(`${baseUrl}/promotions`, {
      cache: "no-store",
      headers,
      signal: AbortSignal.timeout(5_000),
    });

    if (!response.ok) {
      return null;
    }

    const payload: unknown = await response.json();

    if (!isRecord(payload) || payload.success !== true) {
      return null;
    }

    return parsePromotion(payload.data);
  } catch {
    return null;
  }
}

export type { Promotion };
