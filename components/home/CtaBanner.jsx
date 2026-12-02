import Link from "next/link";
import { ArrowRight } from "lucide-react";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import Reveal from "@/components/ui/Reveal";
import { generalEnquiryUrl } from "@/lib/whatsapp";

export default function CtaBanner() {
  return (
    <section className="container-page">
      <Reveal className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-500 via-brand-500 to-brand-700 px-6 py-12 text-white shadow-glow sm:px-12 sm:py-14">
        <div className="pointer-events-none absolute -right-10 -top-10 size-64 rounded-full bg-white/10" />
        <div className="pointer-events-none absolute -bottom-20 right-40 size-72 rounded-full bg-white/5" />
        <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold leading-tight sm:text-4xl">Have a long grocery list? Just send it to us.</h2>
            <p className="mt-3 text-white/85 sm:text-lg">
              Add products to your cart or simply share your list on WhatsApp — we&apos;ll confirm availability and the total
              with you.
            </p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <a
              href={generalEnquiryUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn bg-white text-leaf-700 hover:bg-leaf-50"
            >
              <WhatsAppIcon className="size-5" /> Order on WhatsApp
            </a>
            <Link href="/products" className="btn-ghost-light">
              Browse Products <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
