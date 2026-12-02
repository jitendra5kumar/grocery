"use client";

import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/format";

export default function QuantitySelector({ value, onIncrement, onDecrement, min = 1, max = 99, size = "md", className, label = "Quantity" }) {
  const dims = size === "sm" ? "h-9 text-sm" : size === "lg" ? "h-12 text-base" : "h-10 text-sm";
  const btn = size === "sm" ? "w-9" : size === "lg" ? "w-12" : "w-10";
  return (
    <div
      className={cn("inline-flex items-center overflow-hidden rounded-full border border-stone-200 bg-white", dims, className)}
      role="group"
      aria-label={label}
    >
      <button
        type="button"
        onClick={onDecrement}
        disabled={value <= min && min > 0}
        className={cn("grid h-full place-items-center text-stone-600 transition hover:bg-brand-50 hover:text-brand-600 disabled:opacity-40", btn)}
        aria-label="Decrease quantity"
      >
        <Minus className="size-4" />
      </button>
      <span className="min-w-8 text-center font-semibold tabular-nums text-ink" aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        onClick={onIncrement}
        disabled={value >= max}
        className={cn("grid h-full place-items-center text-stone-600 transition hover:bg-brand-50 hover:text-brand-600 disabled:opacity-40", btn)}
        aria-label="Increase quantity"
      >
        <Plus className="size-4" />
      </button>
    </div>
  );
}
