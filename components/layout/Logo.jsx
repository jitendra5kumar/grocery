import Link from "next/link";
import { ShoppingBasket } from "lucide-react";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/format";

export default function Logo({ light = false, className }) {
  return (
    <Link href="/" className={cn("group flex items-center gap-2.5", className)} aria-label={`${siteConfig.name} — Home`}>
      <span className="relative grid size-10 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand-400 to-brand-600 text-white shadow-glow transition-transform duration-300 group-hover:-rotate-6 sm:size-11">
        <ShoppingBasket className="size-5 sm:size-6" strokeWidth={2.2} />
        <span className="absolute -right-1 -top-1 size-3.5 rounded-full border-2 border-white bg-leaf-500" />
      </span>
      <span className="flex flex-col leading-none">
        <span className={cn("font-display text-lg font-extrabold tracking-tight sm:text-xl", light ? "text-white" : "text-ink")}>
          Anil <span className="text-brand-500">Super</span> Shopee
        </span>
        <span className={cn("mt-1 text-[10px] font-semibold uppercase tracking-[0.18em]", light ? "text-leaf-200" : "text-leaf-700")}>
          South Indian Grocery
        </span>
      </span>
    </Link>
  );
}
