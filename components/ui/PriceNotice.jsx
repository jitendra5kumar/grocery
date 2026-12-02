import { Info } from "lucide-react";
import { PRICES_ARE_SAMPLE } from "@/data/products";
import { cn } from "@/lib/format";

/** Shown while the catalogue still uses sample prices (see data/products.js) */
export default function PriceNotice({ className }) {
  if (!PRICES_ARE_SAMPLE) return null;
  return (
    <p className={cn("flex items-start gap-2 rounded-xl bg-amber-50 px-3.5 py-2.5 text-xs leading-relaxed text-amber-900 ring-1 ring-amber-200", className)}>
      <Info className="mt-0.5 size-3.5 shrink-0" />
      <span>
        Prices shown are indicative. Final prices and availability are confirmed by the store on WhatsApp before your order is processed.
      </span>
    </p>
  );
}
