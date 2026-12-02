import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import JsonLd from "@/components/ui/JsonLd";
import { breadcrumbSchema } from "@/lib/seo";

/** items: [{ name, href }] — the last item is treated as the current page */
export default function Breadcrumbs({ items, light = false }) {
  const all = [{ name: "Home", href: "/" }, ...items];
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <JsonLd data={breadcrumbSchema(all)} />
      <ol className={`flex flex-wrap items-center gap-1.5 text-sm ${light ? "text-white/80" : "text-stone-500"}`}>
        {all.map((item, i) => {
          const last = i === all.length - 1;
          return (
            <li key={item.href} className="flex items-center gap-1.5">
              {i > 0 && <ChevronRight className="size-3.5 opacity-60" />}
              {last ? (
                <span aria-current="page" className={`font-medium ${light ? "text-white" : "text-ink"} line-clamp-1`}>
                  {item.name}
                </span>
              ) : (
                <Link href={item.href} className={`inline-flex items-center gap-1 transition ${light ? "hover:text-white" : "hover:text-brand-600"}`}>
                  {i === 0 && <Home className="size-3.5" />}
                  {item.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
