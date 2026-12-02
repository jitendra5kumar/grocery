"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Clock, ShieldCheck, Sparkles, Star } from "lucide-react";
import RatingStars from "@/components/ui/RatingStars";
import { siteConfig } from "@/data/site";

export default function HeroVisual3D() {
  const stageRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 4, ry: -7, gx: 65, gy: 30, active: false });

  const handleMove = (e) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width; // 0..1
    const py = (e.clientY - rect.top) / rect.height; // 0..1
    const ry = (px - 0.5) * 18; // -9..9 deg
    const rx = (0.5 - py) * 14; // -7..7 deg
    setTilt({ rx, ry, gx: px * 100, gy: py * 100, active: true });
  };

  const handleLeave = () => {
    setTilt({ rx: 4, ry: -7, gx: 65, gy: 30, active: false });
  };

  return (
    <div
      ref={stageRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="relative mx-auto w-full max-w-[580px] py-6 sm:py-8 [perspective:1200px]"
    >
      {/* Ambient 3D floor shadow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-10 -bottom-2 h-12 rounded-full bg-gradient-to-r from-brand-500/35 via-ink/25 to-leaf-600/35 blur-2xl transition-transform duration-500"
        style={{
          transform: `translateX(${-tilt.ry * 1.4}px) scale(${tilt.active ? 1.04 : 0.98})`,
        }}
      />

      {/* 3D Interactive Scene */}
      <div
        className="relative [transform-style:preserve-3d] transition-transform duration-300 ease-out will-change-transform"
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        }}
      >
        {/* Back 3D depth plate */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-2 rounded-[2.5rem] bg-gradient-to-br from-brand-400/50 via-amber-300/30 to-leaf-500/50 opacity-80 blur-[1px]"
          style={{ transform: "translateZ(-28px) rotate(-3deg)" }}
        />

        {/* Secondary crisp 3D rim card behind */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[2.25rem] border border-white/70 bg-gradient-to-br from-brand-100/90 to-leaf-100/90 shadow-2xl"
          style={{ transform: "translateZ(-12px) translate(10px, 12px)" }}
        />

        {/* Main 3D Showcase Card */}
        <div
          className="relative aspect-[4/3.6] overflow-hidden rounded-[2.25rem] bg-ink shadow-[0_30px_70px_-15px_rgba(28,25,23,0.35)] ring-1 ring-white/80 sm:aspect-[4/3.8]"
          style={{ transform: "translateZ(20px)" }}
        >
          <Image
            src="/images/hero/hero.jpg"
            alt="Vibrant authentic South Indian spices, herbs and grocery essentials at Anil Super Shopee"
            fill
            priority
            sizes="(min-width: 1024px) 560px, 100vw"
            className="object-cover transition-transform duration-700 ease-out"
            style={{ transform: tilt.active ? "scale(1.06)" : "scale(1.02)" }}
          />

          {/* Rich depth vignette */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/15 to-transparent" />

          {/* Dynamic 3D specular gloss following cursor */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0.06) 35%, transparent 65%)`,
              opacity: tilt.active ? 1 : 0.45,
            }}
          />

          {/* Glass caption inside main frame */}
          <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-2xl border border-white/25 bg-ink/45 px-4 py-3 text-white backdrop-blur-md">
            <div>
              <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-brand-300">
                <Sparkles className="size-3.5" /> Authentic South Indian Store
              </p>
              <p className="mt-0.5 font-display text-sm font-bold sm:text-base">
                Spices, Rice, Pickles &amp; Fresh Staples
              </p>
            </div>
            <Link
              href="/products"
              className="shrink-0 rounded-full bg-brand-500 px-3.5 py-1.5 text-xs font-bold text-white shadow-glow transition hover:bg-brand-400"
            >
              Explore
            </Link>
          </div>
        </div>

        {/* Floating 3D Layer — Top-Left Badge */}
        <div
          className="absolute -left-2 -top-3 hidden items-center gap-2 rounded-2xl border border-white/80 bg-white/95 px-3.5 py-2.5 shadow-[0_18px_38px_-10px_rgba(22,137,74,0.35)] backdrop-blur-md sm:flex"
          style={{ transform: "translateZ(62px)" }}
        >
          <span className="grid size-8 place-items-center rounded-xl bg-gradient-to-br from-leaf-500 to-leaf-700 text-white shadow-sm">
            <Clock className="size-4" />
          </span>
          <div className="leading-tight">
            <p className="text-xs font-extrabold text-ink">Open All 7 Days</p>
            <p className="text-[11px] font-medium text-leaf-700">Closes at {siteConfig.hours.closesDisplay}</p>
          </div>
        </div>

        {/* Floating 3D Layer — Top-Right Product Pop-out Card */}
        <Link
          href="/products/sambar-powder"
          className="group absolute -right-2 top-8 hidden items-center gap-3 rounded-2xl border border-white/90 bg-white/95 p-2.5 pr-4 shadow-[0_22px_45px_-12px_rgba(28,25,23,0.28)] backdrop-blur-md transition-transform duration-300 hover:scale-105 sm:-right-6 sm:flex"
          style={{ transform: "translateZ(76px)" }}
        >
          <div className="relative size-12 overflow-hidden rounded-xl bg-brand-50 ring-1 ring-brand-100">
            <Image
              src="/images/products/sambar-powder.jpg"
              alt="Sambar Powder"
              fill
              sizes="48px"
              className="object-cover"
            />
          </div>
          <div className="leading-tight">
            <span className="inline-block rounded-full bg-brand-50 px-2 py-0.5 text-[10px] font-bold text-brand-600">
              Bestseller
            </span>
            <p className="mt-0.5 text-xs font-extrabold text-ink group-hover:text-brand-600">Sambar Powder</p>
            <p className="text-[11px] font-semibold text-leaf-700">Authentic Blend</p>
          </div>
        </Link>

        {/* Floating 3D Layer — Bottom-Left Google Rating Cube */}
        <a
          href={siteConfig.social.googleReviews}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute -bottom-5 -left-2 flex items-center gap-3 rounded-2xl border border-white/90 bg-white/95 p-3 shadow-[0_24px_50px_-12px_rgba(244,114,22,0.35)] backdrop-blur-md transition-transform duration-300 hover:scale-105 sm:-left-7 sm:p-3.5"
          style={{ transform: "translateZ(82px)" }}
        >
          <span className="grid size-11 place-items-center rounded-xl bg-gradient-to-br from-amber-300 via-amber-400 to-brand-500 text-white shadow-glow">
            <Star className="size-6" fill="currentColor" strokeWidth={0} />
          </span>
          <div>
            <p className="font-display text-base font-extrabold leading-none text-ink sm:text-lg">
              {siteConfig.rating.value} / 5.0
            </p>
            <RatingStars value={siteConfig.rating.value} size="size-3.5" className="mt-1" />
            <p className="mt-1 text-[11px] font-medium text-stone-500">{siteConfig.rating.count} Google reviews</p>
          </div>
        </a>

        {/* Floating 3D Layer — Bottom-Right Trust Pill */}
        <div
          className="absolute -bottom-4 right-3 hidden items-center gap-2 rounded-full border border-white/80 bg-leaf-700 px-4 py-2 text-xs font-bold text-white shadow-[0_18px_35px_-10px_rgba(20,109,61,0.55)] md:flex"
          style={{ transform: "translateZ(68px)" }}
        >
          <ShieldCheck className="size-4 text-leaf-200" />
          100% Quality Checked
        </div>
      </div>
    </div>
  );
}
