"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ShoppingBag, Trash2, X, ArrowRight } from "lucide-react";
import SmartImage from "@/components/ui/SmartImage";
import QuantitySelector from "@/components/product/QuantitySelector";
import { useCart } from "@/hooks/useCart";
import { formatPrice, cn } from "@/lib/format";

export default function CartDrawer() {
  const { items, count, totals, drawerOpen, closeDrawer, increment, decrement, remove } = useCart();

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e) => e.key === "Escape" && closeDrawer();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [drawerOpen, closeDrawer]);

  return (
    <div className={cn("fixed inset-0 z-[60]", drawerOpen ? "pointer-events-auto" : "pointer-events-none")} aria-hidden={!drawerOpen}>
      <div
        className={cn("absolute inset-0 bg-ink/40 backdrop-blur-sm transition-opacity duration-300", drawerOpen ? "opacity-100" : "opacity-0")}
        onClick={closeDrawer}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        className={cn(
          "absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-2xl transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
          drawerOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <header className="flex items-center justify-between border-b border-stone-100 px-5 py-4">
          <div>
            <h2 className="text-lg font-bold text-ink">Your Cart</h2>
            <p className="text-xs text-stone-500">{count} {count === 1 ? "item" : "items"}</p>
          </div>
          <button type="button" onClick={closeDrawer} className="grid size-10 place-items-center rounded-full hover:bg-stone-100" aria-label="Close cart">
            <X className="size-5" />
          </button>
        </header>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
            <span className="grid size-20 place-items-center rounded-full bg-brand-50 text-brand-500">
              <ShoppingBag className="size-9" />
            </span>
            <div>
              <p className="font-display text-lg font-bold text-ink">Your cart is empty</p>
              <p className="mt-1 text-sm text-stone-500">Add your favourite South Indian groceries to get started.</p>
            </div>
            <Link href="/products" onClick={closeDrawer} className="btn-primary">
              Start Shopping
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-stone-100 overflow-y-auto px-5">
              {items.map((item) => (
                <li key={item.id} className="flex gap-3 py-4">
                  <Link
                    href={`/products/${item.slug}`}
                    onClick={closeDrawer}
                    className="relative size-20 shrink-0 overflow-hidden rounded-2xl bg-stone-50"
                  >
                    <SmartImage src={item.image} alt={item.name} fill sizes="80px" className="object-cover" />
                  </Link>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <Link href={`/products/${item.slug}`} onClick={closeDrawer} className="line-clamp-2 text-sm font-semibold text-ink hover:text-brand-600">
                        {item.name}
                      </Link>
                      <button
                        type="button"
                        onClick={() => remove(item.id)}
                        className="shrink-0 rounded-full p-1.5 text-stone-400 transition hover:bg-red-50 hover:text-red-500"
                        aria-label={`Remove ${item.name}`}
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                    <p className="text-xs text-stone-500">{item.unit} · {formatPrice(item.price)} each</p>
                    <div className="mt-auto flex items-center justify-between pt-2">
                      <QuantitySelector
                        size="sm"
                        value={item.quantity}
                        min={0}
                        onIncrement={() => increment(item.id)}
                        onDecrement={() => decrement(item.id)}
                      />
                      <span className="font-display font-bold text-ink">{formatPrice(item.price * item.quantity)}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <footer className="space-y-3 border-t border-stone-100 bg-stone-50/60 p-5">
              {totals.savings > 0 && (
                <p className="rounded-xl bg-leaf-50 px-3 py-2 text-center text-xs font-semibold text-leaf-700">
                  You save {formatPrice(totals.savings)} on this order
                </p>
              )}
              <div className="flex items-center justify-between">
                <span className="text-sm text-stone-600">Subtotal</span>
                <span className="font-display text-xl font-bold text-ink">{formatPrice(totals.subtotal)}</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <Link href="/cart" onClick={closeDrawer} className="btn-outline">
                  View Cart
                </Link>
                <Link href="/checkout" onClick={closeDrawer} className="btn-primary">
                  Checkout <ArrowRight className="size-4" />
                </Link>
              </div>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}
