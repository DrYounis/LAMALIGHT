'use client';

import { create } from 'zustand';
import type { Product } from '@/lib/products';
import { extractVAT, type Lang } from '@/lib/vat';

/* ================================================================
   Zustand Store — Cart, Language (EN/AR), & Candlelight Ambiance
   SSR-safe: hydrates from localStorage inside a client effect
   ================================================================ */

export interface CartItem {
  product: Product;
  qty: number;
}

interface AppState {
  cart: CartItem[];
  hydrated: boolean;
  cartOpen: boolean;
  checkoutOpen: boolean;
  lang: Lang;
  candlelightMode: boolean;

  hydrate: () => void;
  addToCart: (product: Product) => void;
  removeFromCart: (productId: number) => void;
  decreaseQty: (productId: number) => void;
  clearCart: () => void;
  setCartOpen: (open: boolean) => void;
  setCheckoutOpen: (open: boolean) => void;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  toggleCandlelight: () => void;
  getTotalQty: () => number;
  getCartBreakdown: () => { subtotal: number; vat: number; total: number };
}

const CART_KEY = 'lamalight-cart';
const LANG_KEY = 'lamalight-lang';
const AMBIANCE_KEY = 'lamalight-candlelight';

function persistCart(items: CartItem[]) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
  } catch {
    // ignore storage errors
  }
}

export const useCartStore = create<AppState>((set, get) => ({
  cart: [],
  hydrated: false,
  cartOpen: false,
  checkoutOpen: false,
  lang: 'en',
  candlelightMode: false,

  hydrate: () => {
    if (typeof window === 'undefined' || get().hydrated) return;
    try {
      const rawCart = localStorage.getItem(CART_KEY);
      const savedLang = localStorage.getItem(LANG_KEY) as Lang | null;
      const savedAmbiance = localStorage.getItem(AMBIANCE_KEY);
      set({
        cart: rawCart ? JSON.parse(rawCart) : [],
        lang: savedLang === 'ar' ? 'ar' : 'en',
        candlelightMode: savedAmbiance === 'true',
        hydrated: true,
      });
    } catch {
      set({ hydrated: true });
    }
  },

  addToCart: (product: Product) => {
    set((state) => {
      const existing = state.cart.find((item) => item.product.id === product.id);
      const next: CartItem[] = existing
        ? state.cart.map((item) =>
            item.product.id === product.id ? { ...item, qty: item.qty + 1 } : item
          )
        : [...state.cart, { product, qty: 1 }];
      persistCart(next);
      return { cart: next };
    });
  },

  removeFromCart: (productId: number) => {
    set((state) => {
      const next = state.cart.filter((item) => item.product.id !== productId);
      persistCart(next);
      return { cart: next };
    });
  },

  decreaseQty: (productId: number) => {
    set((state) => {
      const existing = state.cart.find((item) => item.product.id === productId);
      if (!existing) return state;
      const next: CartItem[] =
        existing.qty > 1
          ? state.cart.map((item) =>
              item.product.id === productId ? { ...item, qty: item.qty - 1 } : item
            )
          : state.cart.filter((item) => item.product.id !== productId);
      persistCart(next);
      return { cart: next };
    });
  },

  clearCart: () => {
    persistCart([]);
    set({ cart: [] });
  },

  setCartOpen: (open: boolean) => set({ cartOpen: open }),
  setCheckoutOpen: (open: boolean) => set({ checkoutOpen: open }),

  setLang: (lang: Lang) => {
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(LANG_KEY, lang);
      } catch {
        // ignore
      }
    }
    set({ lang });
  },

  toggleLang: () => {
    const next: Lang = get().lang === 'en' ? 'ar' : 'en';
    get().setLang(next);
  },

  toggleCandlelight: () => {
    set((state) => {
      const next = !state.candlelightMode;
      if (typeof window !== 'undefined') {
        try {
          localStorage.setItem(AMBIANCE_KEY, String(next));
        } catch {
          // ignore
        }
      }
      return { candlelightMode: next };
    });
  },

  getTotalQty: () => get().cart.reduce((sum, item) => sum + item.qty, 0),

  getCartBreakdown: () => {
    const total = get().cart.reduce((sum, item) => sum + item.product.price * item.qty, 0);
    const { subtotal, vat } = extractVAT(total);
    return { subtotal, vat, total };
  },
}));
