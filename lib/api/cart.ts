import { unstable_noStore as noStore } from "next/cache";

type CartProduct = {
  id: string;
  name: string;
  slug: string;
  price: number;
  currency: string;
  images: string[];
};

type CartItem = {
  productId: string;
  quantity: number;
  lineTotal: number;
  product: CartProduct;
};

type Cart = {
  token: string;
  items: CartItem[];
  totalItems: number;
  subtotal: number;
  currency: string;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function buildApiHeaders(extraHeaders?: HeadersInit) {
  const headers = new Headers(extraHeaders);

  if (process.env.API_BYPASS_TOKEN) {
    headers.set("x-vercel-protection-bypass", process.env.API_BYPASS_TOKEN);
  }

  return headers;
}

function parseCartProduct(value: unknown): CartProduct | null {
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

  return {
    id: value.id,
    name: value.name,
    slug: value.slug,
    price: value.price,
    currency: value.currency,
    images: value.images.filter((image): image is string => typeof image === "string"),
  };
}

function parseCartItem(value: unknown): CartItem | null {
  if (
    !isRecord(value) ||
    typeof value.productId !== "string" ||
    typeof value.quantity !== "number" ||
    typeof value.lineTotal !== "number"
  ) {
    return null;
  }

  const product = parseCartProduct(value.product);

  if (!product) {
    return null;
  }

  return {
    productId: value.productId,
    quantity: value.quantity,
    lineTotal: value.lineTotal,
    product,
  };
}

function parseCart(value: unknown): Cart | null {
  if (
    !isRecord(value) ||
    typeof value.token !== "string" ||
    !Array.isArray(value.items) ||
    typeof value.totalItems !== "number" ||
    typeof value.subtotal !== "number" ||
    typeof value.currency !== "string"
  ) {
    return null;
  }

  const items = value.items
    .map(parseCartItem)
    .filter((item): item is CartItem => item !== null);

  return {
    token: value.token,
    items,
    totalItems: value.totalItems,
    subtotal: value.subtotal,
    currency: value.currency,
  };
}

async function fetchApi(path: string, init?: RequestInit) {
  const baseUrl = process.env.API_BASE_URL;

  if (!baseUrl) {
    return null;
  }

  return fetch(`${baseUrl}${path}`, {
    ...init,
    headers: buildApiHeaders(init?.headers),
    signal: AbortSignal.timeout(5_000),
  });
}

export async function createCartSession() {
  noStore();

  if (!process.env.API_BASE_URL) {
    console.warn("[cart] Missing API_BASE_URL. Unable to create cart session.");
    return null;
  }

  try {
    console.info("[cart] Creating anonymous cart session.");
    const response = await fetchApi("/cart/create", {
      method: "POST",
      cache: "no-store",
    });

    if (!response?.ok) {
      console.warn(
        `[cart] Cart creation failed${response ? ` with status ${response.status}` : ""}.`,
      );
      return null;
    }

    const cartToken = response.headers.get("x-cart-token");
    const payload: unknown = await response.json();

    if (!cartToken || !isRecord(payload) || payload.success !== true) {
      console.warn("[cart] Cart creation response was invalid.");
      return null;
    }

    const cart = parseCart(payload.data);

    if (!cart) {
      console.warn("[cart] Created cart payload was invalid.");
      return null;
    }

    console.info("[cart] Cart session created successfully.");

    return {
      cartToken,
      cart,
    };
  } catch {
    console.error("[cart] Unexpected error while creating cart session.");
    return null;
  }
}

export async function getCart(cartToken: string): Promise<Cart | null> {
  noStore();

  if (!process.env.API_BASE_URL) {
    console.warn("[cart] Missing API_BASE_URL. Unable to fetch cart.");
    return null;
  }

  try {
    console.info("[cart] Fetching cart contents.");
    const response = await fetchApi("/cart", {
      cache: "no-store",
      headers: {
        "x-cart-token": cartToken,
      },
    });

    if (!response?.ok) {
      console.warn(`[cart] Cart fetch failed${response ? ` with status ${response.status}` : ""}.`);
      return null;
    }

    const payload: unknown = await response.json();

    if (!isRecord(payload) || payload.success !== true) {
      console.warn("[cart] Cart response shape was invalid.");
      return null;
    }

    const cart = parseCart(payload.data);

    if (!cart) {
      console.warn("[cart] Cart payload was invalid.");
      return null;
    }

    console.info(`[cart] Loaded cart with ${cart.totalItems} total item(s).`);

    return cart;
  } catch {
    console.error("[cart] Unexpected error while fetching cart.");
    return null;
  }
}

export type { Cart, CartItem, CartProduct };
