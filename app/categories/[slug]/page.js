import { Suspense } from "react";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import ProductCatalog from "@/features/catalog/ProductCatalog";
import { categories, getCategoryBySlug } from "@/data/categories";
import { siteConfig } from "@/data/site";

export async function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return { title: "Category Not Found" };
  return {
    title: category.name,
    description: `${category.description} Shop online and order via WhatsApp from ${siteConfig.name}, R.K. Puram, New Delhi.`,
    alternates: { canonical: `/categories/${category.slug}` },
  };
}

export default async function CategoryDetailPage({ params }) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  return (
    <section className="container-page py-8 sm:py-12">
      <Breadcrumbs
        items={[
          { name: "Categories", href: "/categories" },
          { name: category.name, href: `/categories/${category.slug}` },
        ]}
      />
      <header className="mb-8 rounded-3xl bg-gradient-to-br from-brand-50 via-white to-leaf-50 p-6 ring-1 ring-stone-100 sm:p-8">
        <span className="eyebrow">Category</span>
        <h1 className="mt-3 text-3xl font-extrabold text-ink sm:text-4xl">{category.name}</h1>
        <p className="mt-2 max-w-2xl text-base text-stone-600">{category.description}</p>
      </header>

      <Suspense fallback={<div className="h-96 animate-pulse rounded-3xl bg-stone-100" />}>
        <ProductCatalog initialCategory={category.id} lockedCategory />
      </Suspense>
    </section>
  );
}
