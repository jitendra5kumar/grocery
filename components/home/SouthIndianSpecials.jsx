import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import ProductCard from "@/components/product/ProductCard";
import Reveal from "@/components/ui/Reveal";

export default function SouthIndianSpecials({ products }) {
  return (
    <section className="relative overflow-hidden bg-leaf-900 py-12 text-white sm:py-16 lg:py-20">
      <div className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:22px_22px]" />
      <div className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-brand-500/20 blur-3xl" />

      <div className="container-page relative grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
        <Reveal className="min-w-0 lg:col-span-4">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-brand-200 ring-1 ring-white/15">
            <Sparkles className="size-3.5" /> Taste of the South
          </span>
          <h2 className="mt-3.5 text-2xl font-bold leading-tight sm:mt-4 sm:text-4xl">
            Special <span className="text-brand-400">South Indian</span> Products
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-leaf-100/85 sm:mt-4 sm:text-base">
            From Andhra pickles and Kerala banana chips to filter coffee, gingelly oil and fresh curry leaves — the flavours
            of home, right here in Delhi.
          </p>

          <div className="relative mt-6 aspect-[16/9] overflow-hidden rounded-2xl ring-1 ring-white/15 sm:mt-8 sm:aspect-[4/3] sm:rounded-3xl">
            <Image
              src="/images/hero/specials.jpg"
              alt="Traditional South Indian meal, snacks, pickles and spices"
              fill
              sizes="(min-width: 1024px) 33vw, 100vw"
              className="object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-leaf-950/45 via-transparent to-transparent" />
          </div>

          <Link
            href="/products?tag=south-indian"
            className="btn mt-7 hidden bg-white text-leaf-900 hover:bg-brand-50 lg:inline-flex"
          >
            Explore South Indian range <ArrowRight className="size-4" />
          </Link>
        </Reveal>

        <div className="min-w-0 lg:col-span-8">
          <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3">
            {products.map((p, i) => (
              <Reveal key={p.id} delay={(i % 3) * 60} className="h-full min-w-0 text-ink">
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>

          <div className="mt-6 lg:hidden">
            <Link
              href="/products?tag=south-indian"
              className="btn w-full bg-white text-leaf-900 hover:bg-brand-50 sm:w-auto"
            >
              Explore South Indian range <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
