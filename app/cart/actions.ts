"use server";

import { cookies } from "next/headers";
import { refresh } from "next/cache";
import { removeCartItem, updateCartItemQuantity } from "@/lib/api/cart";
import type { CartActionState } from "@/lib/cart/action-state";
import { validateQuantityAgainstLiveStock } from "@/lib/cart/quantity";
import { CART_COOKIE_NAME } from "@/lib/cart/session";

async function readCartToken() {
  const cookieStore = await cookies();
  return cookieStore.get(CART_COOKIE_NAME)?.value ?? null;
}

export async function updateCartItemAction(
  itemId: string,
  previousState: CartActionState,
  formData: FormData,
): Promise<CartActionState> {
  void previousState;

  const cartToken = await readCartToken();

  if (!cartToken) {
    return {
      status: "error",
      message: "Your cart session is missing. Refresh and try again.",
    };
  }

  const quantity = Number.parseInt(String(formData.get("quantity") ?? ""), 10);

  if (!Number.isInteger(quantity) || quantity < 1) {
    return {
      status: "error",
      message: "Choose a valid quantity.",
    };
  }

  const stockValidation = await validateQuantityAgainstLiveStock(itemId, quantity);

  if (stockValidation.status === "error") {
    return {
      status: "error",
      message: stockValidation.message,
    };
  }

  const result = await updateCartItemQuantity(cartToken, itemId, quantity);

  if (result.status === "invalid-token") {
    const cookieStore = await cookies();
    cookieStore.delete(CART_COOKIE_NAME);

    return {
      status: "error",
      message: "Your cart session expired. Refresh the page to start a new cart.",
    };
  }

  if (result.status !== "success") {
    return {
      status: "error",
      message: "We could not update this cart item. Please try again.",
    };
  }

  refresh();

  return {
    status: "success",
    message: "Cart updated.",
  };
}

export async function removeCartItemAction(
  itemId: string,
  previousState: CartActionState,
): Promise<CartActionState> {
  void previousState;

  const cartToken = await readCartToken();

  if (!cartToken) {
    return {
      status: "error",
      message: "Your cart session is missing. Refresh and try again.",
    };
  }

  const result = await removeCartItem(cartToken, itemId);

  if (result.status === "invalid-token") {
    const cookieStore = await cookies();
    cookieStore.delete(CART_COOKIE_NAME);

    return {
      status: "error",
      message: "Your cart session expired. Refresh the page to start a new cart.",
    };
  }

  if (result.status !== "success") {
    return {
      status: "error",
      message: "We could not remove this item. Please try again.",
    };
  }

  refresh();

  return {
    status: "success",
    message: "Item removed.",
  };
}
