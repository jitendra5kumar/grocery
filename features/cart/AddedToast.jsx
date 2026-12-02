"use client";

import { useEffect } from "react";
import { CheckCircle2 } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { clearLastAdded, openCartDrawer, selectLastAdded } from "@/features/cart/cartSlice";

/** Small confirmation toast shown whenever an item is added to the cart */
export default function AddedToast() {
  const dispatch = useAppDispatch();
  const lastAdded = useAppSelector(selectLastAdded);

  useEffect(() => {
    if (!lastAdded) return;
    const t = setTimeout(() => dispatch(clearLastAdded()), 2600);
    return () => clearTimeout(t);
  }, [lastAdded, dispatch]);

  if (!lastAdded) return null;

  return (
    <div
      key={lastAdded.at}
      role="status"
      aria-live="polite"
      className="fixed bottom-24 left-1/2 z-[70] flex w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 animate-fade-up items-center gap-3 rounded-2xl bg-ink px-4 py-3 text-sm text-white shadow-lift sm:bottom-8"
    >
      <CheckCircle2 className="size-5 shrink-0 text-leaf-400" />
      <span className="line-clamp-1 flex-1">
        <strong className="font-semibold">{lastAdded.name}</strong> added to cart
      </span>
      <button
        type="button"
        onClick={() => {
          dispatch(openCartDrawer());
          dispatch(clearLastAdded());
        }}
        className="shrink-0 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold hover:bg-white/20"
      >
        View
      </button>
    </div>
  );
}
