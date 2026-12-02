import { BadgeCheck, Clock, Leaf, MessageCircle } from "lucide-react";

const items = [
  { icon: Leaf, title: "Authentic South Indian", text: "Regional groceries in one place" },
  { icon: BadgeCheck, title: "Quality Products", text: "Carefully selected stock" },
  { icon: MessageCircle, title: "Easy WhatsApp Orders", text: "Send your list in one tap" },
  { icon: Clock, title: "Open All 7 Days", text: "Closes at 11:00 PM" },
];

export default function FeatureStrip() {
  return (
    <section aria-label="Store highlights" className="container-page -mt-2 sm:-mt-4">
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-stone-100 shadow-soft ring-1 ring-stone-100 lg:grid-cols-4">
        {items.map(({ icon: Icon, title, text }) => (
          <div key={title} className="group flex items-center gap-3 bg-white p-4 sm:gap-4 sm:p-5">
            <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-500 group-hover:text-white sm:size-12">
              <Icon className="size-5 sm:size-6" />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-bold text-ink">{title}</p>
              <p className="text-xs text-stone-500">{text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
