"use client";

import { useMemo, useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowUpDown, RotateCcw, Search, SlidersHorizontal, X } from "lucide-react";
import ProductGrid from "@/components/product/ProductGrid";
import PriceNotice from "@/components/ui/PriceNotice";
import { categories } from "@/data/categories";
import { filterProducts, SORT_OPTIONS } from "@/lib/products";
import { cn } from "@/lib/format";

const TAG_FILTERS = [
  { value: "", label: "All" },
  { value: "bestseller", label: "Bestsellers" },
  { value: "south-indian", label: "South Indian Specials" },
  { value: "essential", label: "Daily Essentials" },
];

export default function ProductCatalog({ initialCategory = "all", lockedCategory = false }) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [category, setCategory] = useState(lockedCategory ? initialCategory : searchParams.get("category") || initialCategory);
  const [tag, setTag] = useState(searchParams.get("tag") || "");
  const [sort, setSort] = useState(searchParams.get("sort") || "popularity");
  const [inStockOnly, setInStockOnly] = useState(false);

  // Sync URL query params when navigating from Navbar search or homepage links
  useEffect(() => {
    setQuery(searchParams.get("q") || "");
    if (!lockedCategory) {
      setCategory(searchParams.get("category") || initialCategory);
    }
    setTag(searchParams.get("tag") || "");
    setSort(searchParams.get("sort") || "popularity");
  }, [searchParams, initialCategory, lockedCategory]);

  const filtered = useMemo(() => {
    const base = filterProducts({ query, category, sort, inStockOnly });
    if (!tag) return base;
    return base.filter((p) => p.tags?.includes(tag));
  }, [query, category, tag, sort, inStockOnly]);

  const hasActiveFilters = Boolean(query.trim() || (!lockedCategory && category !== "all") || tag || inStockOnly || sort !== "popularity");

  const resetAll = () => {
    setQuery("");
    if (!lockedCategory) setCategory("all");
    setTag("");
    setSort("popularity");
    setInStockOnly(false);
    if (!lockedCategory) router.replace("/products", { scroll: false });
  };

  return (
    <div>
      {/* Search + Sort toolbar */}
      <div className="mb-6 rounded-3xl border border-stone-100 bg-white p-4 shadow-soft sm:p-5">
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-stone-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products by name, ingredient or pack size…"
              aria-label="Filter products"
              className="input pl-11 pr-10"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-stone-400 hover:bg-stone-100 hover:text-ink"
                aria-label="Clear search"
              >
                <X className="size-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-2.5 text-xs font-semibold text-stone-700 transition hover:border-brand-300">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                className="size-4 rounded accent-leaf-600"
              />
              In stock only
            </label>

            <div className="relative flex items-center">
              <ArrowUpDown className="pointer-events-none absolute left-3.5 size-4 text-stone-400" />
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                aria-label="Sort products"
                className="h-11 appearance-none rounded-xl border border-stone-200 bg-white pl-10 pr-9 text-sm font-medium text-ink transition focus:border-brand-400 focus:outline-none focus:ring-4 focus:ring-brand-100"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Category pills */}
        {!lockedCategory && (
          <div className="mt-4 border-t border-stone-100 pt-4">
            <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-stone-400">
              <SlidersHorizontal className="size-3.5" /> Categories
            </div>
            <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
              <button
                type="button"
                onClick={() => setCategory("all")}
                className={cn(
                  "whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold transition",
                  category === "all"
                    ? "bg-brand-500 text-white shadow-sm"
                    : "bg-stone-100 text-stone-700 hover:bg-brand-50 hover:text-brand-700"
                )}
              >
                All Categories
              </button>
              {categories.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setCategory(c.id)}
                  className={cn(
                    "whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold transition",
                    category === c.id
                      ? "bg-brand-500 text-white shadow-sm"
                      : "bg-stone-100 text-stone-700 hover:bg-brand-50 hover:text-brand-700"
                  )}
                >
                  {c.name}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Quick collection pills */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {TAG_FILTERS.map((t) => (
              <button
                key={t.value || "all-tags"}
                type="button"
                onClick={() => setTag(t.value)}
                className={cn(
                  "rounded-full px-3 py-1 text-xs font-semibold transition",
                  tag === t.value
                    ? "bg-leaf-600 text-white"
                    : "bg-leaf-50/70 text-leaf-800 hover:bg-leaf-100"
                )}
              >
                {t.label}
              </button>
            ))}
          </div>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetAll}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-600 hover:text-brand-700"
            >
              <RotateCcw className="size-3.5" /> Reset filters
            </button>
          )}
        </div>
      </div>

      <PriceNotice className="mb-5" />

      {/* Result summary */}
      <div className="mb-5 flex items-center justify-between text-sm text-stone-600">
        <p>
          Showing <strong className="font-semibold text-ink">{filtered.length}</strong>{" "}
          {filtered.length === 1 ? "product" : "products"}
          {query.trim() ? (
            <>
              {" "}for <strong className="font-semibold text-ink">“{query.trim()}”</strong>
            </>
          ) : null}
        </p>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-stone-100 bg-white px-6 py-16 text-center shadow-soft">
          <p className="font-display text-xl font-bold text-ink">No matching products found</p>
          <p className="mx-auto mt-2 max-w-md text-sm text-stone-500">
            Try clearing a filter or searching with a different keyword. You can also message us on WhatsApp if you&apos;re
            looking for a specific regional item.
          </p>
          <button type="button" onClick={resetAll} className="btn-primary mt-6">
            Show all products
          </button>
        </div>
      ) : (
        <ProductGrid products={filtered} priorityCount={4} animate={false} />
      )}
    </div>
  );
}
