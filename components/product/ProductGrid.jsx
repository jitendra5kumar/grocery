import ProductCard from "@/components/product/ProductCard";
import Reveal from "@/components/ui/Reveal";
import { cn } from "@/lib/format";

export default function ProductGrid({ products, className, priorityCount = 0, animate = true }) {
  return (
    <div className={cn("grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 xl:grid-cols-4", className)}>
      {products.map((product, i) =>
        animate ? (
          <Reveal key={product.id} delay={(i % 4) * 70} className="h-full">
            <ProductCard product={product} priority={i < priorityCount} />
          </Reveal>
        ) : (
          <ProductCard key={product.id} product={product} priority={i < priorityCount} />
        )
      )}
    </div>
  );
}
