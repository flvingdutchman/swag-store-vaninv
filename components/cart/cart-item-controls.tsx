"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import {
  initialCartActionState,
  type CartActionState,
} from "@/lib/cart/action-state";
import {
  removeCartItemAction,
  updateCartItemAction,
} from "@/app/cart/actions";

type CartItemControlsProps = {
  itemId: string;
  quantity: number;
};

function UpdateButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex items-center justify-center rounded-full bg-stone-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-stone-800 disabled:cursor-not-allowed disabled:bg-stone-300"
    >
      {pending ? "Saving..." : "Update"}
    </button>
  );
}

function RemoveButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex items-center justify-center rounded-full border border-stone-300 bg-white px-4 py-2 text-sm font-semibold text-stone-700 transition hover:border-stone-400 hover:bg-stone-50 disabled:cursor-not-allowed disabled:bg-stone-100"
    >
      {pending ? "Removing..." : "Remove"}
    </button>
  );
}

function ActionMessage({ state }: { state: CartActionState }) {
  if (state.status === "idle") {
    return null;
  }

  return (
    <p className={`text-sm ${state.status === "success" ? "text-emerald-700" : "text-rose-700"}`}>
      {state.message}
    </p>
  );
}

export function CartItemControls({ itemId, quantity }: CartItemControlsProps) {
  const updateAction = updateCartItemAction.bind(null, itemId);
  const removeAction = removeCartItemAction.bind(null, itemId);
  const [updateState, updateFormAction] = useActionState<CartActionState, FormData>(
    updateAction,
    initialCartActionState,
  );
  const [removeState, removeFormAction] = useActionState<CartActionState, FormData>(
    removeAction,
    initialCartActionState,
  );

  return (
    <div className="space-y-3">
      <form action={updateFormAction} className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <label className="flex flex-col gap-2">
          <span className="text-sm font-medium text-stone-700">Quantity</span>
          <input
            type="number"
            name="quantity"
            min={1}
            step={1}
            inputMode="numeric"
            required
            defaultValue={quantity}
            className="w-24 rounded-2xl border border-stone-300 bg-white px-4 py-3 text-stone-900 shadow-sm outline-none transition focus:border-stone-950"
          />
        </label>
        <UpdateButton />
      </form>

      <form action={removeFormAction}>
        <RemoveButton />
      </form>

      <ActionMessage state={removeState.status !== "idle" ? removeState : updateState} />
    </div>
  );
}
