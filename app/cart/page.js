import Breadcrumbs from "@/components/ui/Breadcrumbs";
import CartPageClient from "@/features/cart/CartPageClient";
import { siteConfig } from "@/data/site";

export const metadata = {
  title: "Shopping Cart",
  description: `Review your selected grocery items and proceed to WhatsApp checkout with ${siteConfig.name}.`,
  robots: { index: false, follow: true },
};

export default function CartPage() {
  return (
    <section className="container-page py-8 sm:py-12">
      <Breadcrumbs items={[{ name: "Shopping Cart", href: "/cart" }]} />
      <header className="mb-8">
        <span className="eyebrow">Your Basket</span>
        <h1 className="mt-3 text-3xl font-extrabold text-ink sm:text-4xl">Shopping Cart</h1>
      </header>
      <CartPageClient />
    </section>
  );
}
