"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";
import { addToCartAction } from "@/app/products/[param]/actions";
import {
  AddToCartState,
  initialAddToCartState,
} from "@/app/products/[param]/types";

type PurchaseControlsProps = {
  productId: string;
  maxQuantity: number;
  disabled: boolean;
};

function SubmitButton({ disabled }: { disabled: boolean }) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={disabled || pending}
      className="inline-flex items-center justify-center rounded-full bg-stone-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-stone-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-950 disabled:cursor-not-allowed disabled:bg-stone-300"
    >
      {pending ? "Adding..." : "Add to Cart"}
    </button>
  );
}

export function PurchaseControls({
  productId,
  maxQuantity,
  disabled,
}: PurchaseControlsProps) {
  // This stays client-side because quantity selection is local UI state.
  const [quantity, setQuantity] = useState(disabled ? 0 : 1);
  const addToCartForProduct = addToCartAction.bind(null, productId);
  const [state, formAction] = useActionState<AddToCartState, FormData>(
    addToCartForProduct,
    initialAddToCartState,
  );

  return (
    <form action={formAction} className="space-y-3">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
        <label className="flex flex-col gap-2">
          <span className="text-sm font-medium text-stone-700">Quantity</span>
          <input
            type="number"
            name="quantity"
            min={disabled ? 0 : 1}
            max={Math.max(maxQuantity, 0)}
            step={1}
            value={disabled ? 0 : quantity}
            onChange={(event) => {
              const parsedValue = Number.parseInt(event.target.value, 10);

              if (!Number.isFinite(parsedValue)) {
                setQuantity(1);
                return;
              }

              const nextValue = Math.min(Math.max(parsedValue, 1), maxQuantity);
              setQuantity(nextValue);
            }}
            disabled={disabled}
            className="w-28 rounded-2xl border border-stone-300 bg-white px-4 py-3 text-stone-900 shadow-sm outline-none transition focus:border-stone-950 disabled:cursor-not-allowed disabled:bg-stone-100 disabled:text-stone-400"
          />
        </label>

        <SubmitButton disabled={disabled} />
      </div>

      {state.status !== "idle" ? (
        <p
          className={`text-sm ${
            state.status === "success" ? "text-emerald-700" : "text-rose-700"
          }`}
        >
          {state.message}
        </p>
      ) : null}
    </form>
  );
}
