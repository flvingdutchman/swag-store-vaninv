"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

function readCartCount() {
  if (typeof window === "undefined") {
    return 0;
  }

  const storedCount = window.localStorage.getItem("cart-count");

  if (!storedCount) {
    return 0;
  }

  const parsedCount = Number.parseInt(storedCount, 10);

  return Number.isFinite(parsedCount) ? parsedCount : 0;
}

export function CartStatus() {
  // This stays client-side because cart state will be initialized from browser storage
  // before we connect it to server actions and cart token flows.
  const [count, setCount] = useState(readCartCount);

  useEffect(() => {
    const handleStorage = () => {
      setCount(readCartCount());
    };

    window.addEventListener("storage", handleStorage);

    return () => {
      window.removeEventListener("storage", handleStorage);
    };
  }, []);

  return (
    <Link
      href="/cart"
      className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-stone-100 transition hover:border-amber-300/40 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
      aria-label={`Cart with ${count} item${count === 1 ? "" : "s"}`}
    >
      <span>Cart</span>
      <span className="inline-flex min-w-7 items-center justify-center rounded-full bg-amber-300 px-2 py-1 text-xs font-semibold text-stone-950">
        {count}
      </span>
    </Link>
  );
}
