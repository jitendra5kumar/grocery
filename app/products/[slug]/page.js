import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, Clock, MapPin, ShieldCheck } from "lucide-react";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import SmartImage from "@/components/ui/SmartImage";
import PriceTag from "@/components/product/PriceTag";
import PriceNotice from "@/components/ui/PriceNotice";
import ProductGrid from "@/components/product/ProductGrid";
import SectionHeading from "@/components/ui/SectionHeading";
import JsonLd from "@/components/ui/JsonLd";
import ProductDetailActions from "@/features/catalog/ProductDetailActions";
import { getAllProducts, getProductBySlug, getRelatedProducts } from "@/lib/products";
import { getCategoryById } from "@/data/categories";
import { siteConfig } from "@/data/site";
import { productSchema } from "@/lib/seo";
import { discountPercent } from "@/lib/format";

export async function generateStaticParams() {
  return getAllProducts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product Not Found" };
  const category = getCategoryById(product.category);
  return {
    title: `${product.name} (${product.unit})`,
    description: `${product.description} Available at ${siteConfig.name}, Mohammadpur, R.K. Puram, New Delhi.`,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      title: `${product.name} | ${siteConfig.name}`,
      description: product.description,
      images: [{ url: product.image, width: 800, height: 800, alt: product.name }],
    },
    keywords: [product.name, category?.name, "South Indian grocery Delhi", siteConfig.name].filter(Boolean),
  };
}

export default async function ProductDetailPage({ params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const category = getCategoryById(product.category);
  const related = getRelatedProducts(product, 4);
  const off = discountPercent(product.mrp, product.price);

  return (
    <section className="container-page py-8 sm:py-12">
      <JsonLd data={productSchema(product)} />
      <Breadcrumbs
        items={[
          { name: "Shop", href: "/products" },
          ...(category ? [{ name: category.name, href: `/categories/${category.slug}` }] : []),
          { name: product.name, href: `/products/${product.slug}` },
        ]}
      />

      <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Product image */}
        <div className="lg:col-span-6">
          <div className="relative aspect-square overflow-hidden rounded-[2rem] border border-stone-100 bg-white shadow-soft">
            <SmartImage
              src={product.image}
              alt={product.name}
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
            {off > 0 && (
              <span className="absolute left-4 top-4 rounded-full bg-brand-500 px-3.5 py-1.5 text-xs font-bold text-white shadow-md">
                {off}% OFF
              </span>
            )}
          </div>
        </div>

        {/* Product info */}
        <div className="flex flex-col lg:col-span-6">
          {category && (
            <Link
              href={`/categories/${category.slug}`}
              className="eyebrow w-fit transition hover:bg-brand-100"
            >
              {category.name}
            </Link>
          )}
          <h1 className="mt-3 text-3xl font-extrabold text-ink sm:text-4xl">{product.name}</h1>

          <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-stone-600">
            <span className="rounded-full bg-stone-100 px-3 py-1 font-semibold text-ink">Pack: {product.unit}</span>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-semibold ${
                product.inStock ? "bg-leaf-50 text-leaf-700" : "bg-red-50 text-red-600"
              }`}
            >
              <span className={`size-2 rounded-full ${product.inStock ? "bg-leaf-500" : "bg-red-500"}`} />
              {product.inStock ? "In Stock" : "Out of Stock"}
            </span>
          </div>

          <div className="mt-6 border-y border-stone-100 py-5">
            <PriceTag price={product.price} mrp={product.mrp} size="lg" />
            <PriceNotice className="mt-4" />
          </div>

          <p className="mt-6 text-base leading-relaxed text-stone-600">{product.description}</p>

          {product.highlights?.length > 0 && (
            <ul className="mt-5 grid gap-2 sm:grid-cols-2">
              {product.highlights.map((h) => (
                <li key={h} className="flex items-center gap-2 text-sm text-stone-700">
                  <CheckCircle2 className="size-4 shrink-0 text-leaf-600" />
                  {h}
                </li>
              ))}
            </ul>
          )}

          <div className="mt-7">
            <ProductDetailActions product={product} />
          </div>

          <div className="mt-8 grid gap-3 rounded-2xl bg-stone-50 p-4 text-xs text-stone-600 sm:grid-cols-3">
            <div className="flex items-center gap-2">
              <ShieldCheck className="size-4 shrink-0 text-leaf-600" />
              <span>Quality checked stock</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="size-4 shrink-0 text-brand-500" />
              <span>R.K. Puram store</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="size-4 shrink-0 text-brand-500" />
              <span>Open daily till 11 PM</span>
            </div>
          </div>
        </div>
      </div>

      {/* Related products */}
      {related.length > 0 && (
        <div className="mt-16 border-t border-stone-100 pt-14 sm:mt-20">
          <SectionHeading
            eyebrow="You May Also Like"
            title="Related"
            highlight="Products"
            action={{ label: "View all products", href: "/products" }}
          />
          <ProductGrid products={related} />
        </div>
      )}
    </section>
  );
}
