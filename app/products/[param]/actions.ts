"use server";

import { cookies } from "next/headers";
import { addItemToCart, createCartSession } from "@/lib/api/cart";
import { getProductStock } from "@/lib/api/stock";
import { CART_COOKIE_NAME, cartCookieOptions } from "@/lib/cart/session";
import { AddToCartState } from "./types";

export async function addToCartAction(
  productId: string,
  _previousState: AddToCartState,
  formData: FormData,
): Promise<AddToCartState> {
  const quantityValue = formData.get("quantity");
  const quantity = Number.parseInt(String(quantityValue ?? ""), 10);

  if (!Number.isInteger(quantity) || quantity < 1) {
    return {
      status: "error",
      message: "Choose a valid quantity before adding to cart.",
    };
  }

  const stock = await getProductStock(productId);

  if (!stock || !stock.inStock) {
    return {
      status: "error",
      message: "This product is currently unavailable.",
    };
  }

  if (quantity > stock.stock) {
    return {
      status: "error",
      message: `Only ${stock.stock} item${stock.stock === 1 ? "" : "s"} available right now.`,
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
      message: "We could not add this product to your cart. Please try again.",
    };
  }

  return {
    status: "success",
    message: `Added ${quantity} item${quantity === 1 ? "" : "s"} to your cart.`,
  };
}
