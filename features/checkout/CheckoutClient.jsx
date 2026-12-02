"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Copy, Check, MapPin, ShoppingBag, Store, Truck } from "lucide-react";
import SmartImage from "@/components/ui/SmartImage";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import PriceNotice from "@/components/ui/PriceNotice";
import { useCart } from "@/hooks/useCart";
import { formatPrice, cn } from "@/lib/format";
import { buildOrderMessage, openWhatsApp } from "@/lib/whatsapp";
import { siteConfig } from "@/data/site";

export default function CheckoutClient() {
  const { items, count, totals, hydrated, clear } = useCart();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    deliveryType: "delivery", // "delivery" | "pickup"
    address: "",
    landmark: "",
    notes: "",
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const previewMessage = useMemo(() => buildOrderMessage(items, form), [items, form]);

  const update = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (form.phone.trim() && !/^[+\d\s-]{8,15}$/.test(form.phone.trim())) {
      next.phone = "Please enter a valid phone number.";
    }
    if (form.deliveryType === "delivery" && !form.address.trim()) {
      next.address = "Please enter your delivery address.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    openWhatsApp(previewMessage);
    setSubmitted(true);
  };

  const copySummary = async () => {
    try {
      await navigator.clipboard.writeText(previewMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore clipboard error */
    }
  };

  if (!hydrated) {
    return <div className="h-96 animate-pulse rounded-3xl bg-stone-100" />;
  }

  if (items.length === 0) {
    return (
      <div className="rounded-[2rem] border border-stone-100 bg-white px-6 py-16 text-center shadow-soft">
        <span className="mx-auto grid size-20 place-items-center rounded-full bg-brand-50 text-brand-500">
          <ShoppingBag className="size-9" />
        </span>
        <h2 className="mt-5 font-display text-2xl font-bold text-ink">No items to checkout</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-stone-500">
          Add products to your cart first, then come back here to send your order directly on WhatsApp.
        </p>
        <Link href="/products" className="btn-primary mt-7">
          Shop Groceries
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* Customer details form */}
      <form onSubmit={handleSubmit} noValidate className="space-y-6 lg:col-span-7">
        {submitted && (
          <div className="flex flex-col gap-3 rounded-3xl bg-leaf-50 p-5 text-leaf-900 ring-1 ring-leaf-200 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-leaf-600" />
              <div>
                <p className="font-bold">WhatsApp opened with your order!</p>
                <p className="mt-0.5 text-xs text-leaf-800">
                  Press Send in WhatsApp to share your order with {siteConfig.name}. Once sent, you can clear your cart.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={clear}
              className="shrink-0 rounded-full bg-white px-4 py-2 text-xs font-semibold text-leaf-800 ring-1 ring-leaf-200 hover:bg-leaf-100"
            >
              Clear cart
            </button>
          </div>
        )}

        <div className="rounded-3xl border border-stone-100 bg-white p-6 shadow-soft sm:p-8">
          <h2 className="font-display text-xl font-bold text-ink">1. Delivery or Store Pickup</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {[
              { id: "delivery", label: "Home Delivery", sub: "Delivered to your doorstep", icon: Truck },
              { id: "pickup", label: "Store Pickup", sub: "Collect from R.K. Puram store", icon: Store },
            ].map(({ id, label, sub, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setForm((prev) => ({ ...prev, deliveryType: id }))}
                className={cn(
                  "flex items-center gap-3.5 rounded-2xl border p-4 text-left transition",
                  form.deliveryType === id
                    ? "border-brand-500 bg-brand-50/60 ring-2 ring-brand-200"
                    : "border-stone-200 bg-white hover:border-stone-300"
                )}
              >
                <span
                  className={cn(
                    "grid size-11 shrink-0 place-items-center rounded-xl",
                    form.deliveryType === id ? "bg-brand-500 text-white" : "bg-stone-100 text-stone-600"
                  )}
                >
                  <Icon className="size-5" />
                </span>
                <span>
                  <span className="block text-sm font-bold text-ink">{label}</span>
                  <span className="block text-xs text-stone-500">{sub}</span>
                </span>
              </button>
            ))}
          </div>

          <h2 className="mt-8 font-display text-xl font-bold text-ink">2. Your Details</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="checkout-name" className="label">
                Full Name <span className="text-red-500">*</span>
              </label>
              <input
                id="checkout-name"
                type="text"
                required
                value={form.name}
                onChange={update("name")}
                placeholder="e.g. Karthik Nair"
                className={cn("input", errors.name && "border-red-400 focus:border-red-400 focus:ring-red-100")}
              />
              {errors.name && <p className="mt-1 text-xs font-medium text-red-600">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="checkout-phone" className="label">
                Phone Number (optional)
              </label>
              <input
                id="checkout-phone"
                type="tel"
                value={form.phone}
                onChange={update("phone")}
                placeholder="+91 98XXX XXXXX"
                className={cn("input", errors.phone && "border-red-400 focus:border-red-400 focus:ring-red-100")}
              />
              {errors.phone && <p className="mt-1 text-xs font-medium text-red-600">{errors.phone}</p>}
            </div>
          </div>

          {form.deliveryType === "delivery" ? (
            <div className="mt-4 space-y-4">
              <div>
                <label htmlFor="checkout-address" className="label">
                  Delivery Address <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="checkout-address"
                  rows={3}
                  required
                  value={form.address}
                  onChange={update("address")}
                  placeholder="House / Flat No., Sector, Locality, New Delhi"
                  className={cn("input", errors.address && "border-red-400 focus:border-red-400 focus:ring-red-100")}
                />
                {errors.address && <p className="mt-1 text-xs font-medium text-red-600">{errors.address}</p>}
              </div>
              <div>
                <label htmlFor="checkout-landmark" className="label">
                  Nearby Landmark (optional)
                </label>
                <input
                  id="checkout-landmark"
                  type="text"
                  value={form.landmark}
                  onChange={update("landmark")}
                  placeholder="e.g. Near Sector 4 Market / Metro Gate"
                  className="input"
                />
              </div>
            </div>
          ) : (
            <div className="mt-4 flex items-start gap-3 rounded-2xl bg-stone-50 p-4 text-sm text-stone-600">
              <MapPin className="mt-0.5 size-4 shrink-0 text-brand-500" />
              <div>
                <p className="font-semibold text-ink">Pickup Location</p>
                <p className="mt-0.5">{siteConfig.address.full}</p>
              </div>
            </div>
          )}

          <div className="mt-4">
            <label htmlFor="checkout-notes" className="label">
              Order Notes / Brand Preferences (optional)
            </label>
            <input
              id="checkout-notes"
              type="text"
              value={form.notes}
              onChange={update("notes")}
              placeholder="e.g. Any preferred brand, delivery time, or extra items"
              className="input"
            />
          </div>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <button type="submit" className="btn-green h-13 flex-1 text-base">
              <WhatsAppIcon className="size-5" /> Send Order on WhatsApp
            </button>
            <button type="button" onClick={copySummary} className="btn-outline h-13">
              {copied ? <Check className="size-4 text-leaf-600" /> : <Copy className="size-4" />}
              {copied ? "Copied!" : "Copy Summary"}
            </button>
          </div>
          <p className="mt-3 text-xs text-stone-500">
            Clicking &ldquo;Send Order on WhatsApp&rdquo; opens WhatsApp to <strong>{siteConfig.whatsapp.display}</strong> with
            your order summary pre-filled. No online payment is required here.
          </p>
        </div>
      </form>

      {/* Order summary + live WhatsApp message preview */}
      <aside className="space-y-6 lg:col-span-5">
        <div className="rounded-3xl border border-stone-100 bg-white p-6 shadow-soft">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-bold text-ink">Order Summary ({count})</h2>
            <Link href="/cart" className="text-xs font-semibold text-brand-600 hover:underline">
              Edit cart
            </Link>
          </div>

          <ul className="mt-4 max-h-72 divide-y divide-stone-100 overflow-y-auto pr-1">
            {items.map((item) => (
              <li key={item.id} className="flex items-center gap-3 py-3">
                <div className="relative size-12 shrink-0 overflow-hidden rounded-xl bg-stone-50">
                  <SmartImage src={item.image} alt={item.name} fill sizes="48px" className="object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="line-clamp-1 text-sm font-semibold text-ink">{item.name}</p>
                  <p className="text-xs text-stone-500">
                    {item.unit} × {item.quantity}
                  </p>
                </div>
                <span className="text-sm font-bold text-ink">{formatPrice(item.price * item.quantity)}</span>
              </li>
            ))}
          </ul>

          <div className="mt-4 space-y-2 border-t border-stone-100 pt-4 text-sm">
            {totals.savings > 0 && (
              <div className="flex justify-between text-leaf-700">
                <span>Estimated Savings</span>
                <span className="font-semibold">−{formatPrice(totals.savings)}</span>
              </div>
            )}
            <div className="flex items-baseline justify-between">
              <span className="font-bold text-ink">Total Amount</span>
              <span className="font-display text-2xl font-extrabold text-ink">{formatPrice(totals.total)}</span>
            </div>
          </div>

          <PriceNotice className="mt-4" />
        </div>

        <div className="rounded-3xl border border-leaf-100 bg-leaf-50/60 p-5">
          <p className="text-xs font-bold uppercase tracking-wider text-leaf-800">WhatsApp Message Preview</p>
          <pre className="mt-3 max-h-60 overflow-y-auto whitespace-pre-wrap rounded-2xl bg-white p-4 font-sans text-xs leading-relaxed text-stone-700 ring-1 ring-leaf-100">
            {previewMessage}
          </pre>
        </div>
      </aside>
    </div>
  );
}
