import { getProductStock } from "@/lib/api/stock";

type QuantityValidationResult =
  | {
      status: "success";
      stock: number;
    }
  | {
      status: "error";
      message: string;
    };

export async function validateQuantityAgainstLiveStock(
  productId: string,
  quantity: number,
): Promise<QuantityValidationResult> {
  if (!Number.isInteger(quantity) || quantity < 1) {
    return {
      status: "error",
      message: "Choose a valid quantity.",
    };
  }

  const stock = await getProductStock(productId);

  if (!stock) {
    return {
      status: "error",
      message: "Live stock information is temporarily unavailable. Please try again.",
    };
  }

  if (!stock.inStock || stock.stock < 1) {
    return {
      status: "error",
      message: "This product is currently out of stock.",
    };
  }

  if (quantity > stock.stock) {
    return {
      status: "error",
      message: `Only ${stock.stock} item${stock.stock === 1 ? "" : "s"} available right now.`,
    };
  }

  return {
    status: "success",
    stock: stock.stock,
  };
}

export type { QuantityValidationResult };
