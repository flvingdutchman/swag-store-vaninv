type CartActionState = {
  status: "idle" | "success" | "error";
  message: string;
};

const initialCartActionState: CartActionState = {
  status: "idle",
  message: "",
};

export { initialCartActionState };
export type { CartActionState };
