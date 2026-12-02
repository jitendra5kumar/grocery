import Link from "next/link";
import { ArrowRight, MapPin, Sparkles, Star } from "lucide-react";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import HeroVisual3D from "@/components/home/HeroVisual3D";
import { siteConfig } from "@/data/site";
import { categories } from "@/data/categories";
import { generalEnquiryUrl } from "@/lib/whatsapp";

export default function Hero() {
  const quickCategories = categories.slice(0, 5);

  return (
    <section className="relative overflow-hidden border-b border-brand-100/70">
      {/* Rich 3D atmospheric background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_left,_#ffedd5_0%,_#fffbf5_45%,_#effcf3_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.35] [background-image:radial-gradient(#e35d0b_0.75px,transparent_0.75px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-8 -z-10 size-[28rem] rounded-full bg-brand-300/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 -z-10 size-[28rem] rounded-full bg-leaf-300/35 blur-3xl"
      />

      <div className="container-page grid items-center gap-12 py-10 sm:py-14 lg:grid-cols-12 lg:gap-10 lg:py-18">
        {/* Left copy + 3D tactile CTAs */}
        <div className="lg:col-span-6">
          <div className="inline-flex animate-fade-up items-center gap-2 rounded-full border border-brand-200/80 bg-white/90 px-3.5 py-1.5 text-xs font-bold text-brand-700 shadow-soft backdrop-blur">
            <MapPin className="size-3.5 text-brand-500" />
            <span>Mohammadpur, R.K. Puram · New Delhi</span>
            <span className="h-3 w-px bg-stone-200" />
            <span className="inline-flex items-center gap-1 text-leaf-700">
              <Sparkles className="size-3" /> South Indian Speciality
            </span>
          </div>

          <h1 className="mt-5 animate-fade-up text-[2.35rem] font-extrabold leading-[1.06] tracking-tight text-ink [animation-delay:80ms] sm:text-5xl lg:text-[3.55rem]">
            Your Favourite{" "}
            <span className="relative inline-block bg-gradient-to-r from-brand-500 via-brand-600 to-amber-500 bg-clip-text text-transparent">
              South Indian
              <svg
                className="absolute -bottom-2 left-0 w-full text-leaf-500"
                viewBox="0 0 300 12"
                fill="none"
                aria-hidden="true"
              >
                <path d="M2 9c60-6 180-8 296-3" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </span>{" "}
            Grocery Store, <span className="text-leaf-700">Now Online!</span>
          </h1>

          <p className="mt-6 max-w-xl animate-fade-up text-base leading-relaxed text-stone-600 [animation-delay:160ms] sm:text-lg">
            Fresh groceries, authentic South Indian products and everyday essentials at your doorstep.
          </p>

          {/* 3D Tactile CTA Buttons */}
          <div className="mt-8 flex animate-fade-up flex-col gap-3.5 [animation-delay:220ms] sm:flex-row">
            <Link
              href="/products"
              className="group inline-flex h-13 items-center justify-center gap-2 rounded-full bg-gradient-to-b from-brand-400 via-brand-500 to-brand-600 px-8 text-base font-bold text-white shadow-[0_14px_30px_-8px_rgba(227,93,11,0.65),inset_0_1px_0_rgba(255,255,255,0.45)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_38px_-8px_rgba(227,93,11,0.75),inset_0_1px_0_rgba(255,255,255,0.5)] active:translate-y-0"
            >
              Shop Now
              <ArrowRight className="size-5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <a
              href={generalEnquiryUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-13 items-center justify-center gap-2 rounded-full bg-gradient-to-b from-leaf-500 via-leaf-600 to-leaf-700 px-8 text-base font-bold text-white shadow-[0_14px_30px_-8px_rgba(22,137,74,0.6),inset_0_1px_0_rgba(255,255,255,0.35)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_38px_-8px_rgba(22,137,74,0.7),inset_0_1px_0_rgba(255,255,255,0.45)] active:translate-y-0"
            >
              <WhatsAppIcon className="size-5" />
              Order on WhatsApp
            </a>
          </div>

          {/* Quick aisle pills */}
          <div className="mt-7 flex animate-fade-up flex-wrap items-center gap-2 [animation-delay:280ms]">
            <span className="text-xs font-semibold text-stone-400">Popular:</span>
            {quickCategories.map((c) => (
              <Link
                key={c.id}
                href={`/categories/${c.slug}`}
                className="rounded-full border border-stone-200/80 bg-white/80 px-3 py-1 text-xs font-semibold text-stone-700 shadow-xs backdrop-blur transition hover:-translate-y-0.5 hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700"
              >
                {c.shortName}
              </Link>
            ))}
          </div>

          {/* 3D Elevated Stat Cards */}
          <dl className="mt-8 grid animate-fade-up grid-cols-3 gap-3 [animation-delay:340ms] sm:max-w-lg">
            <div className="group rounded-2xl border border-white bg-white/90 p-3.5 shadow-[0_14px_28px_-12px_rgba(28,25,23,0.14),inset_0_1px_0_#ffffff] backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_36px_-12px_rgba(244,114,22,0.28)] sm:p-4">
              <dt className="flex items-center gap-1 text-[11px] font-semibold text-stone-500 sm:text-xs">
                <Star className="size-3.5 text-amber-400" fill="currentColor" strokeWidth={0} /> Google
              </dt>
              <dd className="mt-1 font-display text-xl font-extrabold text-ink sm:text-2xl">
                {siteConfig.rating.value}/5
              </dd>
            </div>
            <div className="group rounded-2xl border border-white bg-white/90 p-3.5 shadow-[0_14px_28px_-12px_rgba(28,25,23,0.14),inset_0_1px_0_#ffffff] backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_36px_-12px_rgba(22,137,74,0.25)] sm:p-4">
              <dt className="text-[11px] font-semibold text-stone-500 sm:text-xs">Reviews</dt>
              <dd className="mt-1 font-display text-xl font-extrabold text-ink sm:text-2xl">
                {siteConfig.rating.count}+
              </dd>
            </div>
            <div className="group rounded-2xl border border-white bg-white/90 p-3.5 shadow-[0_14px_28px_-12px_rgba(28,25,23,0.14),inset_0_1px_0_#ffffff] backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_36px_-12px_rgba(244,114,22,0.28)] sm:p-4">
              <dt className="text-[11px] font-semibold text-stone-500 sm:text-xs">Open daily</dt>
              <dd className="mt-1 font-display text-xl font-extrabold text-ink sm:text-2xl">till 11PM</dd>
            </div>
          </dl>
        </div>

        {/* Right Interactive 3D Showcase */}
        <div className="lg:col-span-6">
          <HeroVisual3D />
        </div>
      </div>
    </section>
  );
}
