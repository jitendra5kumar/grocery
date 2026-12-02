import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { cn } from "@/lib/format";

export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  action,
  align = "left",
  className,
}) {
  const centered = align === "center";
  return (
    <Reveal
      className={cn(
        "mb-8 flex flex-col gap-4 sm:mb-10",
        centered ? "items-center text-center" : "md:flex-row md:items-end md:justify-between",
        className
      )}
    >
      <div className={cn("max-w-2xl", centered && "mx-auto")}>
        {eyebrow && <span className="eyebrow mb-3">{eyebrow}</span>}
        <h2 className="text-3xl font-bold leading-tight text-ink sm:text-4xl">
          {title}{" "}
          {highlight && (
            <span className="bg-gradient-to-r from-brand-500 to-brand-600 bg-clip-text text-transparent">
              {highlight}
            </span>
          )}
        </h2>
        {description && <p className="mt-3 text-base leading-relaxed text-stone-600">{description}</p>}
      </div>
      {action && (
        <Link
          href={action.href}
          className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-leaf-700 hover:text-leaf-800"
        >
          {action.label}
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </Link>
      )}
    </Reveal>
  );
}
