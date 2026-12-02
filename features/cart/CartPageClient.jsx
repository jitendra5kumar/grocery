"use client";

import Link from "next/link";
import { ArrowRight, ShoppingBag, Trash2 } from "lucide-react";
import SmartImage from "@/components/ui/SmartImage";
import QuantitySelector from "@/components/product/QuantitySelector";
import PriceNotice from "@/components/ui/PriceNotice";
import { useCart } from "@/hooks/useCart";
import { formatPrice } from "@/lib/format";

export default function CartPageClient() {
  const { items, count, totals, hydrated, increment, decrement, remove, clear } = useCart();

  if (!hydrated) {
    return <div className="h-72 animate-pulse rounded-3xl bg-stone-100" />;
  }

  if (items.length === 0) {
    return (
      <div className="rounded-[2rem] border border-stone-100 bg-white px-6 py-16 text-center shadow-soft">
        <span className="mx-auto grid size-20 place-items-center rounded-full bg-brand-50 text-brand-500">
          <ShoppingBag className="size-9" />
        </span>
        <h2 className="mt-5 font-display text-2xl font-bold text-ink">Your cart is empty</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-stone-500">
          Explore our South Indian specialities and daily grocery essentials to start building your order.
        </p>
        <Link href="/products" className="btn-primary mt-7">
          Browse Products <ArrowRight className="size-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* Cart items list */}
      <div className="lg:col-span-8">
        <div className="overflow-hidden rounded-3xl border border-stone-100 bg-white shadow-soft">
          <div className="flex items-center justify-between border-b border-stone-100 px-5 py-4 sm:px-6">
            <h2 className="font-display text-lg font-bold text-ink">
              Cart Items ({count} {count === 1 ? "item" : "items"})
            </h2>
            <button
              type="button"
              onClick={clear}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-500 transition hover:text-red-600"
            >
              <Trash2 className="size-3.5" /> Clear cart
            </button>
          </div>

          <ul className="divide-y divide-stone-100">
            {items.map((item) => (
              <li key={item.id} className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:px-6">
                <Link
                  href={`/products/${item.slug}`}
                  className="relative size-24 shrink-0 overflow-hidden rounded-2xl bg-stone-50"
                >
                  <SmartImage src={item.image} alt={item.name} fill sizes="96px" className="object-cover" />
                </Link>

                <div className="min-w-0 flex-1">
                  <Link
                    href={`/products/${item.slug}`}
                    className="font-display text-base font-bold text-ink transition hover:text-brand-600"
                  >
                    {item.name}
                  </Link>
                  <p className="mt-0.5 text-xs text-stone-500">
                    Pack: {item.unit} · {formatPrice(item.price)} each
                    {item.mrp > item.price && (
                      <span className="ml-1.5 text-stone-400 line-through">{formatPrice(item.mrp)}</span>
                    )}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-4">
                    <QuantitySelector
                      size="sm"
                      value={item.quantity}
                      min={0}
                      onIncrement={() => increment(item.id)}
                      onDecrement={() => decrement(item.id)}
                      label={`Quantity of ${item.name}`}
                    />
                    <button
                      type="button"
                      onClick={() => remove(item.id)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-stone-400 transition hover:text-red-500"
                    >
                      <Trash2 className="size-3.5" /> Remove
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-stone-100 pt-3 sm:block sm:border-0 sm:pt-0 sm:text-right">
                  <span className="text-xs text-stone-500 sm:hidden">Line total</span>
                  <p className="font-display text-lg font-bold text-ink">
                    {formatPrice(item.price * item.quantity)}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Order summary */}
      <aside className="lg:col-span-4">
        <div className="sticky top-28 rounded-3xl border border-stone-100 bg-white p-6 shadow-soft">
          <h2 className="font-display text-xl font-bold text-ink">Order Summary</h2>

          <dl className="mt-5 space-y-3 border-b border-stone-100 pb-5 text-sm">
            <div className="flex justify-between text-stone-600">
              <dt>Items ({count})</dt>
              <dd className="font-semibold text-ink">{formatPrice(totals.mrpTotal)}</dd>
            </div>
            {totals.savings > 0 && (
              <div className="flex justify-between text-leaf-700">
                <dt>Estimated Discount</dt>
                <dd className="font-semibold">−{formatPrice(totals.savings)}</dd>
              </div>
            )}
            <div className="flex justify-between text-stone-600">
              <dt>Subtotal</dt>
              <dd className="font-semibold text-ink">{formatPrice(totals.subtotal)}</dd>
            </div>
            <div className="flex justify-between text-stone-500">
              <dt>Delivery</dt>
              <dd className="text-xs font-medium">Confirmed on WhatsApp</dd>
            </div>
          </dl>

          <div className="mt-5 flex items-baseline justify-between">
            <span className="text-base font-bold text-ink">Total</span>
            <span className="font-display text-2xl font-extrabold text-ink">{formatPrice(totals.total)}</span>
          </div>

          <PriceNotice className="mt-4" />

          <Link href="/checkout" className="btn-primary mt-6 h-12 w-full text-base">
            Proceed to Checkout <ArrowRight className="size-4" />
          </Link>
          <Link href="/products" className="btn-outline mt-3 w-full">
            Continue Shopping
          </Link>
        </div>
      </aside>
    </div>
  );
}
