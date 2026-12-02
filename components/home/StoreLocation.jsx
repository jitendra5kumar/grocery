import { Clock, MapPin, Navigation, Phone } from "lucide-react";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { siteConfig } from "@/data/site";
import { generalEnquiryUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/format";

export const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(siteConfig.maps.query)}&output=embed`;
export const mapDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(siteConfig.maps.query)}`;

export function StoreMap({ className }) {
  return (
    <div className={cn("relative overflow-hidden rounded-3xl bg-stone-100 ring-1 ring-stone-200", className)}>
      <iframe
        title={`Map showing ${siteConfig.name} location`}
        src={mapEmbedUrl}
        className="absolute inset-0 size-full border-0"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </div>
  );
}

export function StoreInfoList({ dark = false }) {
  const muted = dark ? "text-leaf-100/75" : "text-stone-600";
  const strong = dark ? "text-white" : "text-ink";
  const iconWrap = dark ? "bg-white/10 text-brand-300" : "bg-brand-50 text-brand-600";
  return (
    <ul className="space-y-5">
      <li className="flex gap-4">
        <span className={cn("grid size-11 shrink-0 place-items-center rounded-2xl", iconWrap)}>
          <MapPin className="size-5" />
        </span>
        <div>
          <p className={cn("text-sm font-bold", strong)}>Store Address</p>
          <address className={cn("mt-0.5 text-sm not-italic leading-relaxed", muted)}>{siteConfig.address.full}</address>
        </div>
      </li>
      <li className="flex gap-4">
        <span className={cn("grid size-11 shrink-0 place-items-center rounded-2xl", iconWrap)}>
          <Phone className="size-5" />
        </span>
        <div>
          <p className={cn("text-sm font-bold", strong)}>Phone & WhatsApp</p>
          <a href={`tel:${siteConfig.phone.tel}`} className={cn("mt-0.5 block text-sm hover:text-brand-500", muted)}>
            {siteConfig.phone.display}
          </a>
        </div>
      </li>
      <li className="flex gap-4">
        <span className={cn("grid size-11 shrink-0 place-items-center rounded-2xl", iconWrap)}>
          <Clock className="size-5" />
        </span>
        <div>
          <p className={cn("text-sm font-bold", strong)}>Opening Hours</p>
          <p className={cn("mt-0.5 text-sm", muted)}>
            {siteConfig.hours.days} · Closes at {siteConfig.hours.closesDisplay}
          </p>
          {!siteConfig.hours.verified && <p className={cn("mt-0.5 text-xs", muted)}>{siteConfig.hours.note}</p>}
        </div>
      </li>
    </ul>
  );
}

export default function StoreLocation() {
  return (
    <section className="container-page py-16 sm:py-20" id="visit">
      <div className="grid overflow-hidden rounded-[2rem] bg-leaf-900 shadow-lift lg:grid-cols-5">
        <div className="relative p-7 sm:p-10 lg:col-span-2">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-brand-200 ring-1 ring-white/15">
            Visit Our Store
          </span>
          <h2 className="mt-4 text-3xl font-bold leading-tight text-white sm:text-4xl">
            Come say <span className="text-brand-400">vanakkam!</span>
          </h2>
          <p className="mt-3 text-leaf-100/80">
            Drop by our store in Mohammadpur, R.K. Puram, or place your order on WhatsApp.
          </p>
          <div className="mt-8">
            <StoreInfoList dark />
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={mapDirectionsUrl} target="_blank" rel="noopener noreferrer" className="btn bg-brand-500 text-white hover:bg-brand-600">
              <Navigation className="size-4" /> Get Directions
            </a>
            <a href={generalEnquiryUrl()} target="_blank" rel="noopener noreferrer" className="btn-ghost-light">
              <WhatsAppIcon className="size-4" /> WhatsApp
            </a>
          </div>
        </div>
        <StoreMap className="min-h-[320px] rounded-none ring-0 lg:col-span-3 lg:min-h-full" />
      </div>
    </section>
  );
}
