import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import ProductCard from "@/components/product/ProductCard";
import Reveal from "@/components/ui/Reveal";

export default function SouthIndianSpecials({ products }) {
  return (
    <section className="relative overflow-hidden bg-leaf-900 py-16 text-white sm:py-20">
      <div className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:22px_22px]" />
      <div className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-brand-500/20 blur-3xl" />

      <div className="container-page relative grid gap-10 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-4">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-brand-200 ring-1 ring-white/15">
            <Sparkles className="size-3.5" /> Taste of the South
          </span>
          <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
            Special <span className="text-brand-400">South Indian</span> Products
          </h2>
          <p className="mt-4 leading-relaxed text-leaf-100/80">
            From Andhra pickles and Kerala banana chips to filter coffee, gingelly oil and fresh curry leaves — the flavours
            of home, right here in Delhi.
          </p>
          <div className="relative mt-8 hidden aspect-[4/3] overflow-hidden rounded-3xl ring-1 ring-white/15 lg:block">
            <Image
              src="/images/hero/specials.jpg"
              alt="Traditional South Indian snacks, pickles and spices"
              fill
              sizes="(min-width: 1024px) 33vw, 100vw"
              className="object-cover"
            />
          </div>
          <Link href="/products?tag=south-indian" className="btn mt-8 bg-white text-leaf-900 hover:bg-brand-50">
            Explore South Indian range <ArrowRight className="size-4" />
          </Link>
        </Reveal>

        <div className="lg:col-span-8">
          <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 md:grid-cols-3">
            {products.map((p, i) => (
              <Reveal key={p.id} delay={(i % 3) * 80} className="w-[62%] shrink-0 snap-start text-ink sm:w-auto">
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
