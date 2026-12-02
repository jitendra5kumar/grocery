"use client";

import { useEffect, useRef } from "react";
import { Provider } from "react-redux";
import { makeStore } from "@/redux/store";
import { CART_STORAGE_KEY, hydrateCart } from "@/features/cart/cartSlice";

const loadCart = () => {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((i) => i && i.id && Number(i.quantity) > 0 && Number.isFinite(i.price))
      : [];
  } catch {
    return [];
  }
};

/**
 * Creates the Redux store once per browser session, hydrates the cart from
 * LocalStorage after mount (avoids SSR mismatches) and persists every change.
 */
export default function StoreProvider({ children }) {
  const storeRef = useRef(null);
  if (!storeRef.current) storeRef.current = makeStore();

  useEffect(() => {
    const store = storeRef.current;
    store.dispatch(hydrateCart(loadCart()));

    let previous = store.getState().cart.items;
    const unsubscribe = store.subscribe(() => {
      const { items, hydrated } = store.getState().cart;
      if (!hydrated || items === previous) return;
      previous = items;
      try {
        window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
      } catch {
        /* storage full or unavailable — ignore */
      }
    });

    // Keep multiple open tabs in sync
    const onStorage = (e) => {
      if (e.key === CART_STORAGE_KEY) store.dispatch(hydrateCart(loadCart()));
    };
    window.addEventListener("storage", onStorage);
    return () => {
      unsubscribe();
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  return <Provider store={storeRef.current}>{children}</Provider>;
}
