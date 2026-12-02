"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, ShoppingBag } from "lucide-react";
import QuantitySelector from "@/components/product/QuantitySelector";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { useCart } from "@/hooks/useCart";
import { useAppSelector } from "@/redux/hooks";
import { selectItemQuantity } from "@/features/cart/cartSlice";
import { productEnquiryUrl } from "@/lib/whatsapp";

export default function ProductDetailActions({ product }) {
  const [qty, setQty] = useState(1);
  const [justAdded, setJustAdded] = useState(false);
  const { add, openDrawer } = useCart();
  const inCartQty = useAppSelector(selectItemQuantity(product.id));

  const handleAdd = () => {
    add(product, qty);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1800);
  };

  return (
    <div className="space-y-4">
      {product.inStock ? (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <QuantitySelector
            size="lg"
            value={qty}
            min={1}
            onIncrement={() => setQty((q) => Math.min(99, q + 1))}
            onDecrement={() => setQty((q) => Math.max(1, q - 1))}
            label="Select quantity"
          />
          <button type="button" onClick={handleAdd} className="btn-primary h-12 flex-1 text-base">
            {justAdded ? (
              <>
                <Check className="size-5" /> Added to Cart
              </>
            ) : (
              <>
                <ShoppingBag className="size-5" /> Add to Cart
              </>
            )}
          </button>
        </div>
      ) : (
        <div className="rounded-2xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700 ring-1 ring-red-100">
          This item is currently out of stock. Message us on WhatsApp to check when it will be back.
        </div>
      )}

      {inCartQty > 0 && (
        <div className="flex items-center justify-between rounded-2xl bg-leaf-50 px-4 py-3 text-sm text-leaf-800 ring-1 ring-leaf-100">
          <span>
            <strong>{inCartQty}</strong> {inCartQty === 1 ? "pack" : "packs"} currently in your cart
          </span>
          <div className="flex items-center gap-3">
            <button type="button" onClick={openDrawer} className="font-semibold text-leaf-700 underline hover:text-leaf-900">
              View Cart
            </button>
            <Link href="/checkout" className="font-semibold text-brand-600 underline hover:text-brand-700">
              Checkout
            </Link>
          </div>
        </div>
      )}

      <a
        href={productEnquiryUrl(product)}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-green h-12 w-full text-base"
      >
        <WhatsAppIcon className="size-5" /> Ask / Order on WhatsApp
      </a>
    </div>
  );
}
