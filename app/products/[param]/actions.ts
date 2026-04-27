"use server";

import { refresh } from "next/cache";
import { cookies } from "next/headers";
import { addItemToCart, createCartSession } from "@/lib/api/cart";
import { validateQuantityAgainstLiveStock } from "@/lib/cart/quantity";
import { CART_COOKIE_NAME, cartCookieOptions } from "@/lib/cart/session";
import { AddToCartState } from "./types";

export async function addToCartAction(
  productId: string,
  _previousState: AddToCartState,
  formData: FormData,
): Promise<AddToCartState> {
  void _previousState;

  const quantityValue = formData.get("quantity");
  const quantity = Number.parseInt(String(quantityValue ?? ""), 10);
  const stockValidation = await validateQuantityAgainstLiveStock(productId, quantity);

  if (stockValidation.status === "error") {
    return {
      status: "error",
      message:
        stockValidation.message === "Choose a valid quantity."
          ? "Choose a valid quantity before adding to cart."
          : stockValidation.message,
    };
  }

  const cookieStore = await cookies();
  let cartToken = cookieStore.get(CART_COOKIE_NAME)?.value;

  if (!cartToken) {
    const session = await createCartSession();

    if (!session) {
      return {
        status: "error",
        message: "We could not start a cart session. Please try again.",
      };
    }

    cartToken = session.cartToken;
    cookieStore.set(CART_COOKIE_NAME, session.cartToken, cartCookieOptions);
  }

  let result = await addItemToCart(cartToken, productId, quantity);

  if (result.status === "invalid-token") {
    const session = await createCartSession();

    if (!session) {
      return {
        status: "error",
        message: "Your cart session expired and could not be restored. Please try again.",
      };
    }

    cartToken = session.cartToken;
    cookieStore.set(CART_COOKIE_NAME, session.cartToken, cartCookieOptions);
    result = await addItemToCart(cartToken, productId, quantity);
  }

  if (result.status !== "success") {
    return {
      status: "error",
      message: "We could not add this product to your cart. Please try again in a moment.",
    };
  }

  refresh();

  return {
    status: "success",
    message: `Added ${quantity} item${quantity === 1 ? "" : "s"} to your cart.`,
  };
}
