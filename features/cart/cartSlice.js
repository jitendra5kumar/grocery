import { createSlice, createSelector } from "@reduxjs/toolkit";

export const CART_STORAGE_KEY = "anil-super-shopee:cart:v1";
const MAX_QTY = 99;

/**
 * Cart items store a snapshot of the product fields needed for display &
 * checkout so the cart stays readable even if the catalogue changes.
 */
const initialState = {
  items: [], // { id, slug, name, unit, price, mrp, image, quantity }
  hydrated: false,
  drawerOpen: false,
  lastAdded: null,
};

const toCartItem = (product, quantity) => ({
  id: product.id,
  slug: product.slug,
  name: product.name,
  unit: product.unit,
  price: product.price,
  mrp: product.mrp,
  image: product.image,
  quantity,
});

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    hydrateCart(state, action) {
      state.items = Array.isArray(action.payload) ? action.payload : [];
      state.hydrated = true;
    },
    addToCart(state, action) {
      const { product, quantity = 1 } = action.payload;
      const existing = state.items.find((i) => i.id === product.id);
      if (existing) {
        existing.quantity = Math.min(existing.quantity + quantity, MAX_QTY);
      } else {
        state.items.push(toCartItem(product, Math.min(quantity, MAX_QTY)));
      }
      state.lastAdded = { id: product.id, name: product.name, at: Date.now() };
    },
    removeFromCart(state, action) {
      state.items = state.items.filter((i) => i.id !== action.payload);
    },
    incrementQuantity(state, action) {
      const item = state.items.find((i) => i.id === action.payload);
      if (item) item.quantity = Math.min(item.quantity + 1, MAX_QTY);
    },
    decrementQuantity(state, action) {
      const item = state.items.find((i) => i.id === action.payload);
      if (!item) return;
      if (item.quantity <= 1) {
        state.items = state.items.filter((i) => i.id !== action.payload);
      } else {
        item.quantity -= 1;
      }
    },
    setQuantity(state, action) {
      const { id, quantity } = action.payload;
      const item = state.items.find((i) => i.id === id);
      if (!item) return;
      const q = Math.max(1, Math.min(Number(quantity) || 1, MAX_QTY));
      item.quantity = q;
    },
    clearCart(state) {
      state.items = [];
    },
    openCartDrawer(state) {
      state.drawerOpen = true;
    },
    closeCartDrawer(state) {
      state.drawerOpen = false;
    },
    clearLastAdded(state) {
      state.lastAdded = null;
    },
  },
});

export const {
  hydrateCart,
  addToCart,
  removeFromCart,
  incrementQuantity,
  decrementQuantity,
  setQuantity,
  clearCart,
  openCartDrawer,
  closeCartDrawer,
  clearLastAdded,
} = cartSlice.actions;

export default cartSlice.reducer;

// ─── Selectors ──────────────────────────────────────────────────────────────
export const selectCartItems = (state) => state.cart.items;
export const selectCartHydrated = (state) => state.cart.hydrated;
export const selectCartDrawerOpen = (state) => state.cart.drawerOpen;
export const selectLastAdded = (state) => state.cart.lastAdded;

export const selectCartCount = createSelector(selectCartItems, (items) =>
  items.reduce((sum, i) => sum + i.quantity, 0)
);

export const selectCartTotals = createSelector(selectCartItems, (items) => {
  const mrpTotal = items.reduce((sum, i) => sum + (i.mrp || i.price) * i.quantity, 0);
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  return {
    mrpTotal,
    subtotal,
    savings: Math.max(0, mrpTotal - subtotal),
    // Delivery charges are confirmed by the store over WhatsApp
    total: subtotal,
  };
});

export const selectItemQuantity = (id) => (state) =>
  state.cart.items.find((i) => i.id === id)?.quantity || 0;
