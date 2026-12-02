import Breadcrumbs from "@/components/ui/Breadcrumbs";
import CategoryGrid from "@/components/home/CategoryGrid";
import { categories } from "@/data/categories";
import { siteConfig } from "@/data/site";

export const metadata = {
  title: "Grocery Categories",
  description: `Explore all 10 grocery categories at ${siteConfig.name} — rice, spices, South Indian snacks, pickles, dals, fresh produce, cooking oils, beverages, household and personal care.`,
  alternates: { canonical: "/categories" },
};

export default function CategoriesPage() {
  return (
    <section className="container-page py-8 sm:py-12">
      <Breadcrumbs items={[{ name: "Categories", href: "/categories" }]} />
      <header className="mb-10 max-w-2xl">
        <span className="eyebrow">All Aisles</span>
        <h1 className="mt-3 text-3xl font-extrabold text-ink sm:text-4xl">
          Shop by <span className="text-brand-500">Category</span>
        </h1>
        <p className="mt-2 text-base text-stone-600">
          Pick an aisle to explore authentic South Indian specialities and everyday supermarket essentials.
        </p>
      </header>
      <CategoryGrid categories={categories} />
    </section>
  );
}
