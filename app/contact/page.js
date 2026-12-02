import { Navigation, Phone } from "lucide-react";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { StoreInfoList, StoreMap, mapDirectionsUrl } from "@/components/home/StoreLocation";
import ContactForm from "@/features/contact/ContactForm";
import { siteConfig } from "@/data/site";
import { generalEnquiryUrl } from "@/lib/whatsapp";

export const metadata = {
  title: "Contact Us",
  description: `Contact ${siteConfig.name} in Mohammadpur, R.K. Puram, New Delhi. Call ${siteConfig.phone.display}, order on WhatsApp or get Google Maps directions.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <section className="container-page py-8 sm:py-12">
      <Breadcrumbs items={[{ name: "Contact Us", href: "/contact" }]} />

      <header className="mb-10 max-w-2xl">
        <span className="eyebrow">Get in Touch</span>
        <h1 className="mt-3 text-3xl font-extrabold text-ink sm:text-4xl">
          Contact <span className="text-brand-500">{siteConfig.name}</span>
        </h1>
        <p className="mt-2 text-base text-stone-600">
          Call us, chat on WhatsApp, or visit our store in Mohammadpur, R.K. Puram, New Delhi.
        </p>
      </header>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Contact info card */}
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-3xl border border-stone-100 bg-white p-6 shadow-soft sm:p-8">
            <h2 className="font-display text-xl font-bold text-ink">Store Details</h2>
            <div className="mt-6">
              <StoreInfoList />
            </div>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <a href={`tel:${siteConfig.phone.tel}`} className="btn-primary">
                <Phone className="size-4" /> Call Now
              </a>
              <a href={generalEnquiryUrl()} target="_blank" rel="noopener noreferrer" className="btn-green">
                <WhatsAppIcon className="size-4" /> WhatsApp
              </a>
            </div>
            <a href={mapDirectionsUrl} target="_blank" rel="noopener noreferrer" className="btn-outline mt-3 w-full">
              <Navigation className="size-4" /> Open in Google Maps
            </a>
          </div>
        </div>

        {/* Contact form */}
        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>

      {/* Map */}
      <div className="mt-10">
        <h2 className="mb-4 font-display text-2xl font-bold text-ink">Find Us on Google Maps</h2>
        <StoreMap className="h-[360px] w-full sm:h-[440px]" />
      </div>
    </section>
  );
}
