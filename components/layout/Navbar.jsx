"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Clock, Menu, Phone, Search, ShoppingCart, X, MapPin, ChevronRight } from "lucide-react";
import Logo from "@/components/layout/Logo";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { navLinks, siteConfig } from "@/data/site";
import { categories } from "@/data/categories";
import { useCart } from "@/hooks/useCart";
import { generalEnquiryUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/format";

function SearchBox({ className, onSubmitted, autoFocus = false }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") || "");

  useEffect(() => {
    setQuery(searchParams.get("q") || "");
  }, [searchParams]);

  const submit = (e) => {
    e.preventDefault();
    const q = query.trim();
    router.push(q ? `/products?q=${encodeURIComponent(q)}` : "/products");
    onSubmitted?.();
  };

  return (
    <form onSubmit={submit} role="search" className={cn("relative", className)}>
      <label htmlFor={autoFocus ? "mobile-search" : "desktop-search"} className="sr-only">
        Search products
      </label>
      <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-stone-400" />
      <input
        id={autoFocus ? "mobile-search" : "desktop-search"}
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search rice, dal, sambar powder, snacks…"
        className="h-11 w-full rounded-full border border-stone-200 bg-stone-50 pl-11 pr-24 text-sm text-ink placeholder:text-stone-400 transition focus:border-brand-300 focus:bg-white focus:outline-none focus:ring-4 focus:ring-brand-100"
        autoComplete="off"
      />
      <button
        type="submit"
        className="absolute right-1 top-1 h-9 rounded-full bg-brand-500 px-4 text-xs font-semibold text-white transition hover:bg-brand-600"
      >
        Search
      </button>
    </form>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { count, hydrated, openDrawer } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on navigation
  useEffect(() => setMobileOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActive = (href) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      {/* Top info bar */}
      <div className="bg-leaf-800 text-leaf-50">
        <div className="container-page flex h-9 items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-4 overflow-hidden">
            <span className="hidden items-center gap-1.5 sm:flex">
              <MapPin className="size-3.5 text-brand-300" />
              Mohammadpur, R.K. Puram, New Delhi
            </span>
            <span className="flex items-center gap-1.5 whitespace-nowrap">
              <Clock className="size-3.5 text-brand-300" />
              {siteConfig.hours.days} · till {siteConfig.hours.closesDisplay}
            </span>
          </div>
          <a href={`tel:${siteConfig.phone.tel}`} className="flex items-center gap-1.5 whitespace-nowrap font-semibold hover:text-white">
            <Phone className="size-3.5 text-brand-300" />
            {siteConfig.phone.display}
          </a>
        </div>
      </div>

      <header
        className={cn(
          "sticky top-0 z-40 border-b transition-all duration-300",
          scrolled ? "border-stone-200/70 bg-white/85 shadow-soft backdrop-blur-xl" : "border-transparent bg-white"
        )}
      >
        <div className="container-page flex h-16 items-center gap-4 sm:h-[72px] lg:gap-8">
          <Logo />

          <Suspense fallback={<div className="hidden h-11 flex-1 rounded-full bg-stone-50 lg:block lg:max-w-md xl:max-w-lg" />}>
            <SearchBox className="hidden flex-1 lg:block lg:max-w-md xl:max-w-lg" />
          </Suspense>

          <nav aria-label="Main" className="hidden items-center gap-1 md:flex lg:ml-auto">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative rounded-full px-3.5 py-2 text-sm font-semibold transition-colors",
                  isActive(link.href) ? "text-brand-600" : "text-stone-600 hover:text-ink"
                )}
              >
                {link.label}
                {isActive(link.href) && (
                  <span className="absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full bg-brand-500" />
                )}
              </Link>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-2 md:ml-0">
            <a
              href={generalEnquiryUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden h-10 items-center gap-2 rounded-full bg-leaf-600 px-4 text-sm font-semibold text-white transition hover:bg-leaf-700 xl:inline-flex"
            >
              <WhatsAppIcon className="size-4" />
              Order
            </a>
            <button
              type="button"
              onClick={openDrawer}
              className="relative grid size-11 place-items-center rounded-full bg-brand-50 text-brand-600 ring-1 ring-brand-100 transition hover:bg-brand-100"
              aria-label={`Open cart${hydrated && count ? `, ${count} items` : ""}`}
            >
              <ShoppingCart className="size-5" />
              {hydrated && count > 0 && (
                <span
                  key={count}
                  className="absolute -right-1 -top-1 grid min-w-5 animate-pop place-items-center rounded-full bg-leaf-600 px-1 text-[11px] font-bold leading-5 text-white ring-2 ring-white"
                >
                  {count > 99 ? "99+" : count}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              className="grid size-11 place-items-center rounded-full text-ink transition hover:bg-stone-100 md:hidden"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
            >
              {mobileOpen ? <X className="size-6" /> : <Menu className="size-6" />}
            </button>
          </div>
        </div>

        {/* Search on tablet / mobile */}
        <div className="container-page pb-3 lg:hidden">
          <Suspense fallback={<div className="h-11 rounded-full bg-stone-50" />}>
            <SearchBox />
          </Suspense>
        </div>

        {/* Category strip (desktop) */}
        <div className="hidden border-t border-stone-100 md:block">
          <div className="container-page no-scrollbar flex items-center gap-1 overflow-x-auto py-2">
            {categories.map((c) => (
              <Link
                key={c.id}
                href={`/categories/${c.slug}`}
                className={cn(
                  "whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold transition",
                  pathname === `/categories/${c.slug}`
                    ? "bg-brand-500 text-white"
                    : "text-stone-600 hover:bg-brand-50 hover:text-brand-700"
                )}
              >
                {c.name}
              </Link>
            ))}
          </div>
        </div>

      </header>

      {/* Mobile menu (outside header so backdrop-filter doesn't trap fixed positioning) */}
      <div
          id="mobile-menu"
          className={cn(
            "fixed inset-0 z-50 md:hidden",
            mobileOpen ? "pointer-events-auto" : "pointer-events-none"
          )}
        >
          <div
            className={cn("absolute inset-0 bg-ink/40 backdrop-blur-sm transition-opacity", mobileOpen ? "opacity-100" : "opacity-0")}
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <div
            className={cn(
              "absolute right-0 top-0 flex h-full w-[86%] max-w-sm flex-col overflow-y-auto bg-white shadow-2xl transition-transform duration-300 ease-out",
              mobileOpen ? "translate-x-0" : "translate-x-full"
            )}
          >
            <div className="flex items-center justify-between border-b border-stone-100 p-4">
              <Logo />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="grid size-10 place-items-center rounded-full hover:bg-stone-100"
                aria-label="Close menu"
              >
                <X className="size-5" />
              </button>
            </div>
            <nav aria-label="Mobile" className="flex flex-col p-3">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "flex items-center justify-between rounded-2xl px-4 py-3.5 text-base font-semibold transition",
                    isActive(link.href) ? "bg-brand-50 text-brand-700" : "text-ink hover:bg-stone-50"
                  )}
                >
                  {link.label}
                  <ChevronRight className="size-4 opacity-50" />
                </Link>
              ))}
              <Link
                href="/cart"
                className="flex items-center justify-between rounded-2xl px-4 py-3.5 text-base font-semibold text-ink hover:bg-stone-50"
              >
                My Cart {hydrated && count > 0 ? `(${count})` : ""}
                <ChevronRight className="size-4 opacity-50" />
              </Link>
            </nav>
            <div className="px-4">
              <p className="px-1 pb-2 text-xs font-semibold uppercase tracking-wider text-stone-400">Shop by category</p>
              <div className="grid grid-cols-2 gap-2">
                {categories.map((c) => (
                  <Link
                    key={c.id}
                    href={`/categories/${c.slug}`}
                    className="rounded-xl bg-stone-50 px-3 py-2.5 text-xs font-semibold text-stone-700 hover:bg-brand-50 hover:text-brand-700"
                  >
                    {c.name}
                  </Link>
                ))}
              </div>
            </div>
            <div className="mt-auto space-y-2 p-4">
              <a href={generalEnquiryUrl()} target="_blank" rel="noopener noreferrer" className="btn-green w-full">
                <WhatsAppIcon className="size-5" /> Order on WhatsApp
              </a>
              <a href={`tel:${siteConfig.phone.tel}`} className="btn-outline w-full">
                <Phone className="size-4" /> Call {siteConfig.phone.display}
              </a>
            </div>
          </div>
        </div>
    </>
  );
}
