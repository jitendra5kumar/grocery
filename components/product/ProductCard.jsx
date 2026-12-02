import Link from "next/link";
import SmartImage from "@/components/ui/SmartImage";
import PriceTag from "@/components/product/PriceTag";
import AddToCartButton from "@/components/product/AddToCartButton";
import { getCategoryById } from "@/data/categories";
import { discountPercent, cn } from "@/lib/format";

export default function ProductCard({ product, priority = false, className }) {
  const category = getCategoryById(product.category);
  const off = discountPercent(product.mrp, product.price);

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-3xl border border-stone-100 bg-white p-3 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-brand-100 hover:shadow-lift",
        className
      )}
    >
      <Link
        href={`/products/${product.slug}`}
        className="relative block aspect-square overflow-hidden rounded-2xl bg-stone-50"
        aria-label={product.name}
      >
        <SmartImage
          src={product.image}
          alt={product.name}
          fill
          priority={priority}
          sizes="(min-width: 1280px) 280px, (min-width: 768px) 30vw, 46vw"
          className={cn(
            "object-cover transition-transform duration-500 group-hover:scale-105",
            !product.inStock && "opacity-60 grayscale-[40%]"
          )}
        />
        <div className="absolute left-2 top-2 flex flex-col gap-1.5">
          {off > 0 && (
            <span className="rounded-full bg-brand-500 px-2.5 py-1 text-[11px] font-bold text-white shadow-sm">{off}% OFF</span>
          )}
          {product.tags?.includes("bestseller") && (
            <span className="rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-leaf-700 shadow-sm backdrop-blur">
              Bestseller
            </span>
          )}
        </div>
        {!product.inStock && (
          <span className="absolute inset-x-2 bottom-2 rounded-full bg-ink/80 py-1 text-center text-[11px] font-semibold text-white backdrop-blur">
            Currently unavailable
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col px-1 pb-1 pt-3">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-leaf-700">{category?.shortName}</p>
        <h3 className="mt-1 line-clamp-2 min-h-[2.5rem] text-sm font-semibold leading-snug text-ink sm:text-[15px]">
          <Link href={`/products/${product.slug}`} className="transition-colors hover:text-brand-600">
            {product.name}
          </Link>
        </h3>
        <div className="mt-1 flex items-center gap-2 text-xs text-stone-500">
          <span>{product.unit}</span>
          <span className="size-1 rounded-full bg-stone-300" />
          <span className={product.inStock ? "font-medium text-leaf-600" : "font-medium text-red-500"}>
            {product.inStock ? "In stock" : "Out of stock"}
          </span>
        </div>
        <div className="mt-auto flex items-end justify-between gap-2 pt-3">
          <PriceTag price={product.price} mrp={product.mrp} size="sm" className="flex-col !gap-0" />
          <AddToCartButton product={product} />
        </div>
      </div>
    </article>
  );
}
