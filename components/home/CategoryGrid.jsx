import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SmartImage from "@/components/ui/SmartImage";
import Reveal from "@/components/ui/Reveal";
import { getCategoryProductCount } from "@/lib/products";
import { cn } from "@/lib/format";

export function CategoryCard({ category, priority = false, large = false }) {
  const count = getCategoryProductCount(category.id);
  return (
    <Link
      href={`/categories/${category.slug}`}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-3xl bg-gradient-to-br p-2 shadow-soft ring-1 ring-stone-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift",
        category.accent
      )}
    >
      <div className={cn("relative overflow-hidden rounded-[1.25rem]", large ? "aspect-[4/3]" : "aspect-[4/3]")}>
        <SmartImage
          src={category.image}
          alt={category.name}
          fill
          priority={priority}
          sizes="(min-width: 1280px) 240px, (min-width: 768px) 30vw, 46vw"
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <span className="absolute right-2 top-2 grid size-8 translate-y-1 place-items-center rounded-full bg-white/95 text-brand-600 opacity-0 shadow-sm transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight className="size-4" />
        </span>
      </div>
      <div className="px-2 pb-2 pt-3">
        <h3 className="text-sm font-bold leading-snug text-ink sm:text-[15px]">{category.name}</h3>
        <p className="mt-0.5 text-xs text-stone-500">{count} products</p>
      </div>
    </Link>
  );
}

export default function CategoryGrid({ categories }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-5">
      {categories.map((c, i) => (
        <Reveal key={c.id} delay={(i % 5) * 60} className="h-full">
          <CategoryCard category={c} />
        </Reveal>
      ))}
    </div>
  );
}
