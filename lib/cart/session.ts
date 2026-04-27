import type { ResponseCookie } from "next/dist/compiled/@edge-runtime/cookies";

export const CART_COOKIE_NAME = "swag-cart-token";

export const cartCookieOptions: Pick<
  ResponseCookie,
  "httpOnly" | "sameSite" | "secure" | "path"
> = {
  httpOnly: true,
  sameSite: "strict",
  secure: process.env.NODE_ENV === "production",
  path: "/",
};

export function sanitizeReturnTo(value: string | null) {
  if (!value || !value.startsWith("/")) {
    return "/cart";
  }

  if (value.startsWith("//")) {
    return "/cart";
  }

  return value;
}
