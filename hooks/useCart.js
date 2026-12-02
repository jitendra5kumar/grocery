"use client";

import { useCallback } from "react";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import {
  addToCart,
  removeFromCart,
  incrementQuantity,
  decrementQuantity,
  setQuantity,
  clearCart,
  openCartDrawer,
  closeCartDrawer,
  selectCartItems,
  selectCartCount,
  selectCartTotals,
  selectCartHydrated,
  selectCartDrawerOpen,
} from "@/features/cart/cartSlice";

/** Convenience hook exposing cart state and actions */
export function useCart() {
  const dispatch = useAppDispatch();
  const items = useAppSelector(selectCartItems);
  const count = useAppSelector(selectCartCount);
  const totals = useAppSelector(selectCartTotals);
  const hydrated = useAppSelector(selectCartHydrated);
  const drawerOpen = useAppSelector(selectCartDrawerOpen);

  return {
    items,
    count,
    totals,
    hydrated,
    drawerOpen,
    add: useCallback((product, quantity = 1) => dispatch(addToCart({ product, quantity })), [dispatch]),
    remove: useCallback((id) => dispatch(removeFromCart(id)), [dispatch]),
    increment: useCallback((id) => dispatch(incrementQuantity(id)), [dispatch]),
    decrement: useCallback((id) => dispatch(decrementQuantity(id)), [dispatch]),
    setQty: useCallback((id, quantity) => dispatch(setQuantity({ id, quantity })), [dispatch]),
    clear: useCallback(() => dispatch(clearCart()), [dispatch]),
    openDrawer: useCallback(() => dispatch(openCartDrawer()), [dispatch]),
    closeDrawer: useCallback(() => dispatch(closeCartDrawer()), [dispatch]),
  };
}
