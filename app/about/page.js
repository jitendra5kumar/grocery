import Link from "next/link";
import { ArrowRight, BadgeCheck, HeartHandshake, Leaf, MapPin, ShoppingBasket, Star } from "lucide-react";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import SmartImage from "@/components/ui/SmartImage";
import RatingStars from "@/components/ui/RatingStars";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import CtaBanner from "@/components/home/CtaBanner";
import { siteConfig } from "@/data/site";
import { generalEnquiryUrl } from "@/lib/whatsapp";

export const metadata = {
  title: "About Us",
  description: `Learn about ${siteConfig.name} — a trusted South Indian grocery store and supermarket in Mohammadpur, R.K. Puram, New Delhi.`,
  alternates: { canonical: "/about" },
};

const pillars = [
  {
    icon: Leaf,
    title: "Authentic South Indian Range",
    text: "From Sona Masoori and idli rice to sambar & rasam powders, traditional pickles, appalam, filter coffee and regional snacks — we bring familiar South Indian ingredients closer to home in Delhi.",
  },
  {
    icon: BadgeCheck,
    title: "Quality Products",
    text: "We focus on reliable, well-kept groceries and regional food products so families can cook with confidence every day.",
  },
  {
    icon: HeartHandshake,
    title: "Customer Satisfaction",
    text: `Rated ${siteConfig.rating.value} out of 5 across ${siteConfig.rating.count} Google reviews, we value friendly service and long-term trust with our neighbourhood shoppers.`,
  },
  {
    icon: ShoppingBasket,
    title: "Everyday Grocery Essentials",
    text: "Alongside South Indian specialities, we stock pulses, cooking oils, fresh produce, beverages, household supplies and personal care items under one roof.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="container-page py-8 sm:py-12">
        <Breadcrumbs items={[{ name: "About Us", href: "/about" }]} />

        {/* Hero block */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <span className="eyebrow">About {siteConfig.name}</span>
            <h1 className="mt-4 text-3xl font-extrabold leading-tight text-ink sm:text-5xl">
              Your Neighbourhood <span className="text-brand-500">South Indian</span> Grocery Store in R.K. Puram
            </h1>
            <p className="mt-5 text-base leading-relaxed text-stone-600 sm:text-lg">
              Located in Mohammadpur, Rama Krishna Puram, New Delhi, <strong>{siteConfig.name}</strong> is an established
              grocery store and supermarket known for authentic South Indian groceries, regional food products, aromatic
              spices, traditional snacks and everyday household essentials.
            </p>
            <p className="mt-4 text-base leading-relaxed text-stone-600">
              Whether you are preparing Sunday sambar and idli, looking for classic Kerala banana chips and Andhra pickles,
              or restocking your monthly kitchen essentials, our goal is simple: make quality groceries easy to find in-store
              and convenient to order via WhatsApp.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/products" className="btn-primary">
                Shop Products <ArrowRight className="size-4" />
              </Link>
              <a href={generalEnquiryUrl()} target="_blank" rel="noopener noreferrer" className="btn-green">
                <WhatsAppIcon className="size-4" /> Order on WhatsApp
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-lift ring-8 ring-white">
              <SmartImage
                src="/images/hero/about.jpg"
                alt={`Grocery aisles and spices at ${siteConfig.name}`}
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* Highlights strip */}
        <div className="mt-14 grid gap-4 rounded-[2rem] bg-white p-6 shadow-soft ring-1 ring-stone-100 sm:grid-cols-3 sm:p-8">
          <div className="flex items-center gap-4">
            <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-amber-50 text-amber-500">
              <Star className="size-7" fill="currentColor" strokeWidth={0} />
            </span>
            <div>
              <p className="font-display text-2xl font-extrabold text-ink">{siteConfig.rating.value} / 5</p>
              <RatingStars value={siteConfig.rating.value} size="size-3.5" />
              <p className="mt-0.5 text-xs text-stone-500">{siteConfig.rating.count} Google reviews</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-600">
              <MapPin className="size-7" />
            </span>
            <div>
              <p className="font-display text-lg font-bold text-ink">R.K. Puram, New Delhi</p>
              <p className="text-xs text-stone-500">Mohammadpur, Delhi 110066</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-leaf-50 text-leaf-600">
              <ShoppingBasket className="size-7" />
            </span>
            <div>
              <p className="font-display text-lg font-bold text-ink">10 Grocery Categories</p>
              <p className="text-xs text-stone-500">South Indian &amp; daily essentials</p>
            </div>
          </div>
        </div>

        {/* What we stand for */}
        <div className="mt-16 sm:mt-20">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">What We Focus On</span>
            <h2 className="mt-3 text-3xl font-bold text-ink sm:text-4xl">
              Built Around <span className="text-brand-500">Everyday Trust</span>
            </h2>
            <p className="mt-3 text-base text-stone-600">
              Simple, honest supermarket shopping with a strong selection of South Indian staples.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {pillars.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="rounded-3xl border border-stone-100 bg-white p-6 shadow-soft transition hover:-translate-y-0.5 hover:shadow-lift sm:p-8"
              >
                <span className="grid size-13 place-items-center rounded-2xl bg-brand-50 text-brand-600">
                  <Icon className="size-6" />
                </span>
                <h3 className="mt-5 text-xl font-bold text-ink">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="mt-8">
        <CtaBanner />
      </div>
    </>
  );
}
