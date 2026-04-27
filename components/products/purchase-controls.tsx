"use client";

import { useState } from "react";

type PurchaseControlsProps = {
  maxQuantity: number;
  disabled: boolean;
};

export function PurchaseControls({ maxQuantity, disabled }: PurchaseControlsProps) {
  // This stays client-side because quantity selection is local UI state.
  const [quantity, setQuantity] = useState(disabled ? 0 : 1);

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
      <label className="flex flex-col gap-2">
        <span className="text-sm font-medium text-stone-700">Quantity</span>
        <input
          type="number"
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

      <button
        type="button"
        disabled={disabled}
        className="inline-flex items-center justify-center rounded-full bg-stone-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-stone-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-950 disabled:cursor-not-allowed disabled:bg-stone-300"
      >
        Add to Cart
      </button>
    </div>
  );
}
