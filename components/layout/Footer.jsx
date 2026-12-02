import Link from "next/link";
import { Clock, MapPin, Phone, Star } from "lucide-react";
import Logo from "@/components/layout/Logo";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { navLinks, siteConfig } from "@/data/site";
import { categories } from "@/data/categories";
import { generalEnquiryUrl } from "@/lib/whatsapp";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative mt-20 overflow-hidden bg-leaf-950 text-leaf-100">
      <div className="pointer-events-none absolute -right-32 -top-32 size-96 rounded-full bg-brand-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-20 size-96 rounded-full bg-leaf-500/10 blur-3xl" />

      <div className="container-page relative grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12 lg:py-16">
        <div className="lg:col-span-4">
          <Logo light />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-leaf-100/75">
            Your neighbourhood South Indian grocery store in R.K. Puram — authentic regional products, spices, snacks and
            everyday essentials, now just a WhatsApp message away.
          </p>
          <a
            href={siteConfig.social.googleReviews}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-3 rounded-2xl bg-white/5 px-4 py-3 ring-1 ring-white/10 transition hover:bg-white/10"
          >
            <Star className="size-5 text-amber-400" fill="currentColor" strokeWidth={0} />
            <span className="text-sm">
              <strong className="text-white">{siteConfig.rating.value}/5</strong> on Google ·{" "}
              {siteConfig.rating.count} reviews
            </span>
          </a>
        </div>

        <div className="lg:col-span-2">
          <h3 className="text-sm font-bold uppercase tracking-wider text-white">Quick Links</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-leaf-100/75 transition hover:text-brand-300">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/cart" className="text-leaf-100/75 transition hover:text-brand-300">
                My Cart
              </Link>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h3 className="text-sm font-bold uppercase tracking-wider text-white">Categories</h3>
          <ul className="mt-4 grid grid-cols-1 gap-2.5 text-sm">
            {categories.slice(0, 7).map((c) => (
              <li key={c.id}>
                <Link href={`/categories/${c.slug}`} className="text-leaf-100/75 transition hover:text-brand-300">
                  {c.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/categories" className="font-semibold text-brand-300 hover:text-brand-200">
                View all →
              </Link>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h3 className="text-sm font-bold uppercase tracking-wider text-white">Visit or Call</h3>
          <ul className="mt-4 space-y-4 text-sm">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-brand-400" />
              <address className="not-italic leading-relaxed text-leaf-100/75">{siteConfig.address.full}</address>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 size-4 shrink-0 text-brand-400" />
              <a href={`tel:${siteConfig.phone.tel}`} className="text-leaf-100/75 hover:text-white">
                {siteConfig.phone.display}
              </a>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-0.5 size-4 shrink-0 text-brand-400" />
              <span className="text-leaf-100/75">
                {siteConfig.hours.days}
                <br />
                Closes at {siteConfig.hours.closesDisplay}
              </span>
            </li>
          </ul>
          <a
            href={generalEnquiryUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
          >
            <WhatsAppIcon className="size-4" /> WhatsApp Us
          </a>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-5 text-xs text-leaf-100/60 sm:flex-row">
          <p>© {year} {siteConfig.name}. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/image-credits" className="hover:text-white">
              Image credits
            </Link>
            <span>Mohammadpur, R.K. Puram, New Delhi</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
