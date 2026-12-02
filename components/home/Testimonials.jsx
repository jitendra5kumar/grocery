import { ExternalLink, Quote, Star } from "lucide-react";
import RatingStars from "@/components/ui/RatingStars";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { siteConfig } from "@/data/site";
import { testimonials, TESTIMONIALS_ARE_SAMPLE } from "@/data/testimonials";

export default function Testimonials() {
  return (
    <section className="bg-gradient-to-b from-cream via-brand-50/50 to-cream py-16 sm:py-20">
      <div className="container-page">
        {/* Google rating band */}
        <Reveal className="relative mb-14 overflow-hidden rounded-[2rem] bg-white p-6 shadow-lift ring-1 ring-stone-100 sm:p-10">
          <div className="pointer-events-none absolute -right-16 -top-16 size-64 rounded-full bg-amber-100/70 blur-2xl" />
          <div className="relative grid items-center gap-8 md:grid-cols-[auto_1fr_auto]">
            <div className="flex items-center gap-5">
              <div className="grid size-24 shrink-0 place-items-center rounded-3xl bg-gradient-to-br from-amber-300 to-brand-500 text-white shadow-glow sm:size-28">
                <div className="text-center">
                  <p className="font-display text-4xl font-extrabold leading-none sm:text-5xl">{siteConfig.rating.value}</p>
                  <p className="mt-1 text-xs font-semibold opacity-90">out of 5</p>
                </div>
              </div>
              <div className="md:hidden">
                <RatingStars value={siteConfig.rating.value} size="size-5" />
                <p className="mt-1 text-sm text-stone-600">{siteConfig.rating.count} Google reviews</p>
              </div>
            </div>
            <div>
              <div className="hidden items-center gap-3 md:flex">
                <RatingStars value={siteConfig.rating.value} size="size-6" />
                <span className="text-sm font-semibold text-stone-500">Google Rating</span>
              </div>
              <h2 className="mt-2 text-2xl font-bold text-ink sm:text-3xl">
                Rated {siteConfig.rating.value}/5 by {siteConfig.rating.count} customers on Google
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-stone-600 sm:text-base">
                Our neighbours in R.K. Puram and across South Delhi trust us for their South Indian groceries. Read what they
                have to say or share your own experience.
              </p>
            </div>
            <a
              href={siteConfig.social.googleReviews}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline whitespace-nowrap"
            >
              <Star className="size-4 text-amber-400" fill="currentColor" strokeWidth={0} />
              Read reviews on Google
              <ExternalLink className="size-3.5 opacity-60" />
            </a>
          </div>
        </Reveal>

        <SectionHeading
          align="center"
          eyebrow="Customer Love"
          title="What our customers"
          highlight="appreciate"
          description="Authentic products, a convenient location and easy ordering keep families coming back."
        />

        <div className="grid gap-5 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal
              key={t.id}
              delay={i * 90}
              as="figure"
              className="relative flex flex-col rounded-3xl border border-stone-100 bg-white p-6 shadow-soft transition-shadow hover:shadow-lift sm:p-7"
            >
              <Quote className="absolute right-6 top-6 size-10 text-brand-100" fill="currentColor" strokeWidth={0} />
              <RatingStars value={t.rating} />
              <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-stone-700">“{t.text}”</blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-stone-100 pt-5">
                <span className="grid size-11 place-items-center rounded-full bg-gradient-to-br from-leaf-400 to-leaf-600 font-display font-bold text-white">
                  {t.location.charAt(0)}
                </span>
                <span>
                  <span className="block text-sm font-bold text-ink">{t.name}</span>
                  <span className="block text-xs text-stone-500">{t.location}, New Delhi</span>
                </span>
              </figcaption>
            </Reveal>
          ))}
        </div>
        {TESTIMONIALS_ARE_SAMPLE && (
          <p className="mt-6 text-center text-xs text-stone-400">
            Illustrative customer feedback. For verified reviews, please visit our Google Business Profile.
          </p>
        )}
      </div>
    </section>
  );
}
