export type AddToCartState = {
  status: "idle" | "success" | "error";
  message: string;
};

export const initialAddToCartState: AddToCartState = {
  status: "idle",
  message: "",
};
