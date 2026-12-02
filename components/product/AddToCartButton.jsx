"use client";

import { Plus, ShoppingBag } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { useAppSelector } from "@/redux/hooks";
import { selectItemQuantity } from "@/features/cart/cartSlice";
import QuantitySelector from "@/components/product/QuantitySelector";
import { cn } from "@/lib/format";

/**
 * Compact add-to-cart control for product cards: shows "Add" until the item is
 * in the cart, then switches to an inline quantity stepper.
 */
export default function AddToCartButton({ product, className, full = false }) {
  const { add, increment, decrement } = useCart();
  const qty = useAppSelector(selectItemQuantity(product.id));

  if (!product.inStock) {
    return (
      <button
        type="button"
        disabled
        className={cn("h-9 rounded-full bg-stone-100 px-4 text-xs font-semibold text-stone-400", full && "w-full", className)}
      >
        Out of stock
      </button>
    );
  }

  if (qty > 0) {
    return (
      <QuantitySelector
        size="sm"
        value={qty}
        min={0}
        onIncrement={() => increment(product.id)}
        onDecrement={() => decrement(product.id)}
        className={cn("border-brand-200 bg-brand-50", full && "w-full justify-between", className)}
        label={`Quantity of ${product.name} in cart`}
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => add(product, 1)}
      className={cn(
        "group/btn inline-flex h-9 items-center justify-center gap-1.5 rounded-full bg-leaf-600 px-4 text-xs font-bold text-white shadow-sm transition-all hover:bg-leaf-700 hover:shadow-md active:scale-95",
        full && "w-full",
        className
      )}
      aria-label={`Add ${product.name} to cart`}
    >
      {full ? <ShoppingBag className="size-4" /> : <Plus className="size-4 transition-transform group-hover/btn:rotate-90" />}
      Add
    </button>
  );
}
