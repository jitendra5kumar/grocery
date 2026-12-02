"use client";

import { useState } from "react";
import Image from "next/image";
import { ShoppingBasket } from "lucide-react";
import { cn } from "@/lib/format";

/**
 * next/image wrapper with a graceful branded fallback if an image is missing
 * (handy while replacing sample photos with real store inventory photos).
 */
export default function SmartImage({ src, alt, className, fallbackClassName, ...props }) {
  const [failed, setFailed] = useState(!src);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          "absolute inset-0 grid place-items-center bg-gradient-to-br from-brand-50 via-cream to-leaf-50",
          fallbackClassName
        )}
      >
        <div className="flex flex-col items-center gap-2 px-4 text-center">
          <span className="grid size-12 place-items-center rounded-2xl bg-white text-brand-500 shadow-soft">
            <ShoppingBasket className="size-6" />
          </span>
          <span className="line-clamp-2 text-xs font-semibold text-stone-500">{alt}</span>
        </div>
      </div>
    );
  }

  return <Image src={src} alt={alt} className={className} onError={() => setFailed(true)} {...props} />;
}
