import { Suspense } from "react";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import ProductCatalog from "@/features/catalog/ProductCatalog";
import { siteConfig } from "@/data/site";

export const metadata = {
  title: "Shop Groceries & South Indian Products",
  description: `Browse authentic South Indian groceries, rice, spices, snacks, pickles, dals, cooking oils and everyday essentials at ${siteConfig.name}, R.K. Puram, New Delhi.`,
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <section className="container-page py-8 sm:py-12">
      <Breadcrumbs items={[{ name: "Shop", href: "/products" }]} />
      <header className="mb-8">
        <span className="eyebrow">Full Catalogue</span>
        <h1 className="mt-3 text-3xl font-extrabold text-ink sm:text-4xl">
          Shop <span className="text-brand-500">South Indian</span> &amp; Daily Groceries
        </h1>
        <p className="mt-2 max-w-2xl text-base text-stone-600">
          Add items to your cart and place your order directly on WhatsApp for quick confirmation.
        </p>
      </header>
      <Suspense fallback={<div className="h-96 animate-pulse rounded-3xl bg-stone-100" />}>
        <ProductCatalog />
      </Suspense>
    </section>
  );
}
