import Breadcrumbs from "@/components/ui/Breadcrumbs";
import CheckoutClient from "@/features/checkout/CheckoutClient";
import { siteConfig } from "@/data/site";

export const metadata = {
  title: "WhatsApp Checkout",
  description: `Review your grocery order summary and send it directly to ${siteConfig.name} on WhatsApp.`,
  robots: { index: false, follow: true },
};

export default function CheckoutPage() {
  return (
    <section className="container-page py-8 sm:py-12">
      <Breadcrumbs
        items={[
          { name: "Cart", href: "/cart" },
          { name: "Checkout", href: "/checkout" },
        ]}
      />
      <header className="mb-8">
        <span className="eyebrow">WhatsApp Order</span>
        <h1 className="mt-3 text-3xl font-extrabold text-ink sm:text-4xl">Complete Your Order on WhatsApp</h1>
        <p className="mt-2 max-w-2xl text-base text-stone-600">
          Share your name and delivery address below. We&apos;ll prepare a formatted order summary and open WhatsApp so
          you can send it straight to our store.
        </p>
      </header>
      <CheckoutClient />
    </section>
  );
}
