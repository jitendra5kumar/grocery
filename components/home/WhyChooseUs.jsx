import { BadgeCheck, HeartHandshake, Leaf, MapPin, MessageCircle, ShoppingBasket } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

const reasons = [
  {
    icon: Leaf,
    title: "Authentic South Indian Range",
    text: "Idli rice, sambar & rasam powders, regional pickles, appalam, filter coffee and more — staples that are hard to find elsewhere in Delhi.",
    color: "bg-leaf-50 text-leaf-600",
  },
  {
    icon: BadgeCheck,
    title: "Quality You Can Trust",
    text: "We stock products our customers rely on every day and keep the shelves neat, clean and well organised.",
    color: "bg-brand-50 text-brand-600",
  },
  {
    icon: ShoppingBasket,
    title: "Everyday Essentials",
    text: "Dals, oils, fresh produce, household cleaners and personal care — complete your monthly shopping in one stop.",
    color: "bg-amber-50 text-amber-600",
  },
  {
    icon: MessageCircle,
    title: "Simple WhatsApp Ordering",
    text: "Build your cart online and send it to us on WhatsApp. We confirm availability and the final amount with you directly.",
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    icon: HeartHandshake,
    title: "Loved by Customers",
    text: "Rated 4.3 out of 5 by 591 shoppers on Google — thank you for your continued trust and support.",
    color: "bg-rose-50 text-rose-500",
  },
  {
    icon: MapPin,
    title: "Right in Your Neighbourhood",
    text: "Conveniently located in Mohammadpur, R.K. Puram and open every day until 11 PM.",
    color: "bg-sky-50 text-sky-600",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="container-page py-16 sm:py-20">
      <SectionHeading
        align="center"
        eyebrow="Why Choose Us"
        title="Groceries done the"
        highlight="South Indian way"
        description="A neighbourhood store built around the everyday needs of South Indian households in Delhi."
      />
      <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
        {reasons.map(({ icon: Icon, title, text, color }, i) => (
          <Reveal
            key={title}
            delay={(i % 3) * 80}
            className="group rounded-3xl border border-stone-100 bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-brand-100 hover:shadow-lift sm:p-7"
          >
            <span className={`grid size-14 place-items-center rounded-2xl ${color} transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6`}>
              <Icon className="size-7" />
            </span>
            <h3 className="mt-5 text-lg font-bold text-ink">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-stone-600">{text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
