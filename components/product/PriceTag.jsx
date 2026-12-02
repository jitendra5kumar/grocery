import { formatPrice, discountPercent, cn } from "@/lib/format";

export default function PriceTag({ price, mrp, size = "md", className }) {
  const off = discountPercent(mrp, price);
  const sizes = {
    sm: { price: "text-base", mrp: "text-xs" },
    md: { price: "text-lg", mrp: "text-sm" },
    lg: { price: "text-3xl sm:text-4xl", mrp: "text-base" },
  }[size];

  return (
    <div className={cn("flex flex-wrap items-baseline gap-x-2 gap-y-1", className)}>
      <span className={cn("font-display font-bold text-ink", sizes.price)}>{formatPrice(price)}</span>
      {off > 0 && (
        <>
          <span className={cn("text-stone-400 line-through", sizes.mrp)}>
            <span className="sr-only">MRP </span>
            {formatPrice(mrp)}
          </span>
          {size === "lg" && (
            <span className="rounded-full bg-leaf-100 px-2.5 py-0.5 text-sm font-bold text-leaf-700">{off}% OFF</span>
          )}
        </>
      )}
    </div>
  );
}
