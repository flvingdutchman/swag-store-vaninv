import { NextResponse } from "next/server";
import { createCartSession } from "@/lib/api/cart";
import { CART_COOKIE_NAME, cartCookieOptions, sanitizeReturnTo } from "@/lib/cart/session";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const returnTo = sanitizeReturnTo(searchParams.get("returnTo"));

  const session = await createCartSession();

  if (!session) {
    return NextResponse.redirect(new URL(`${returnTo}?session=unavailable`, request.url));
  }

  const response = NextResponse.redirect(new URL(returnTo, request.url));
  response.cookies.set(CART_COOKIE_NAME, session.cartToken, cartCookieOptions);

  return response;
}
