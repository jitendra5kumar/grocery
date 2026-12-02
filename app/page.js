import Hero from "@/components/home/Hero";
import FeatureStrip from "@/components/home/FeatureStrip";
import CategoryGrid from "@/components/home/CategoryGrid";
import SouthIndianSpecials from "@/components/home/SouthIndianSpecials";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import Testimonials from "@/components/home/Testimonials";
import CtaBanner from "@/components/home/CtaBanner";
import StoreLocation from "@/components/home/StoreLocation";
import SectionHeading from "@/components/ui/SectionHeading";
import PriceNotice from "@/components/ui/PriceNotice";
import ProductGrid from "@/components/product/ProductGrid";
import { categories } from "@/data/categories";
import { getProductsByTag } from "@/lib/products";

export default function HomePage() {
  const bestsellers = getProductsByTag("bestseller", 8);
  const southIndian = getProductsByTag("south-indian", 6);
  const essentials = getProductsByTag("essential", 8);

  return (
    <>
      <Hero />
      <FeatureStrip />

      {/* Featured Categories */}
      <section className="container-page py-16 sm:py-20">
        <SectionHeading
          eyebrow="Shop by Aisle"
          title="Featured"
          highlight="Categories"
          description="Everything from authentic South Indian rice, spices and snacks to fresh produce and everyday household essentials."
          action={{ label: "View all categories", href: "/categories" }}
        />
        <CategoryGrid categories={categories} />
      </section>

      {/* Best-Selling Products */}
      <section className="container-page pb-16 sm:pb-20">
        <SectionHeading
          eyebrow="Customer Favourites"
          title="Best-Selling"
          highlight="Products"
          description="Popular staples and South Indian favourites ordered most frequently by families in R.K. Puram."
          action={{ label: "Shop all products", href: "/products" }}
        />
        <PriceNotice className="mb-6" />
        <ProductGrid products={bestsellers} priorityCount={4} />
      </section>

      {/* Special South Indian Products */}
      <SouthIndianSpecials products={southIndian} />

      {/* Daily Grocery Essentials */}
      <section className="container-page pt-16 sm:pt-20">
        <SectionHeading
          eyebrow="Daily Pantry"
          title="Daily Grocery"
          highlight="Essentials"
          description="Stock up on dals, rice, cooking oils, tea and household staples for the week ahead."
          action={{ label: "Browse essentials", href: "/products?tag=essential" }}
        />
        <ProductGrid products={essentials} />
      </section>

      <WhyChooseUs />
      <Testimonials />
      <CtaBanner />
      <StoreLocation />
    </>
  );
}
