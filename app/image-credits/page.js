import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { imageCredits } from "@/data/imageCredits";
import { siteConfig } from "@/data/site";

export const metadata = {
  title: "Image Credits",
  description: `Attribution for openly licensed grocery photographs used across ${siteConfig.name}.`,
  alternates: { canonical: "/image-credits" },
};

export default function ImageCreditsPage() {
  return (
    <section className="container-page py-8 sm:py-12">
      <Breadcrumbs items={[{ name: "Image Credits", href: "/image-credits" }]} />
      <header className="mb-8 max-w-2xl">
        <span className="eyebrow">Attribution</span>
        <h1 className="mt-3 text-3xl font-extrabold text-ink sm:text-4xl">Image Credits</h1>
        <p className="mt-2 text-sm text-stone-600">
          Illustrative product and category photographs sourced from openly licensed collections via Openverse. Replace with
          in-store photography when publishing final inventory.
        </p>
      </header>

      {imageCredits.length === 0 ? (
        <p className="text-sm text-stone-500">No external image attributions recorded.</p>
      ) : (
        <div className="overflow-hidden rounded-3xl border border-stone-100 bg-white shadow-soft">
          <ul className="divide-y divide-stone-100 text-sm">
            {imageCredits.map((credit) => (
              <li key={credit.file} className="flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-semibold text-ink">{credit.title}</p>
                  <p className="text-xs text-stone-500">
                    Used at <code className="rounded bg-stone-100 px-1.5 py-0.5">{credit.file}</code> · By{" "}
                    {credit.creatorUrl ? (
                      <a href={credit.creatorUrl} target="_blank" rel="noopener noreferrer" className="underline hover:text-brand-600">
                        {credit.creator}
                      </a>
                    ) : (
                      credit.creator
                    )}
                  </p>
                </div>
                <div className="flex items-center gap-3 text-xs">
                  {credit.licenseUrl ? (
                    <a
                      href={credit.licenseUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full bg-stone-100 px-2.5 py-1 font-semibold text-stone-700 hover:bg-brand-50 hover:text-brand-700"
                    >
                      {credit.license || "License"}
                    </a>
                  ) : (
                    <span className="rounded-full bg-stone-100 px-2.5 py-1 font-semibold text-stone-700">
                      {credit.license || "Open License"}
                    </span>
                  )}
                  {credit.sourceUrl && (
                    <a
                      href={credit.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-brand-600 hover:underline"
                    >
                      Source
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
