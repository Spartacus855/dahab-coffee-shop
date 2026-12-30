'use client';

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { Locale, translations } from '@/data/i18n';
import { Product, ProductVariant, Universe, CategoryId, grindOptions } from '@/data/catalog';
import { dahabStores, DahabStore } from '@/data/stores';

export interface CartItem {
  key: string;
  productId: string;
  universe: Universe;
  name: { fr: string; ar: string };
  variantLabel: { fr: string; ar: string };
  grindLabel?: { fr: string; ar: string };
  unitPrice: number;
  quantity: number;
  image: string;
}

export interface DemoOrder {
  orderRef: string;
  createdAt: string;
  customerName: string;
  customerPhone: string;
  city: string;
  address?: string;
  pickupStoreName?: { fr: string; ar: string };
  paymentMethod: 'cmi' | 'cod';
  totalAmount: number;
  items: CartItem[];
  cmiReceipt?: {
    merchantId: string;
    transId: string;
    authCode: string;
    maskedCard: string;
    cardBrand: string;
    cmiAction: string;
    hashVerified: boolean;
  };
}

interface ShopContextValue {
  locale: Locale;
  toggleLocale: () => void;
  t: (typeof translations)[Locale];
  universeFilter: 'all' | Universe;
  setUniverseFilter: (u: 'all' | Universe) => void;
  categoryFilter: 'all' | CategoryId;
  setCategoryFilter: (c: 'all' | CategoryId) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  selectedStore: DahabStore;
  setSelectedStore: (s: DahabStore) => void;
  storeModalOpen: boolean;
  setStoreModalOpen: (v: boolean) => void;
  activeProduct: Product | null;
  setActiveProduct: (p: Product | null) => void;
  cart: CartItem[];
  addToCart: (product: Product, variant: ProductVariant, quantity: number, grindId?: string) => void;
  updateQuantity: (key: string, delta: number) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;
  cartCount: number;
  subtotal: number;
  shippingCost: number;
  totalAmount: number;
  hasEpicerieItems: boolean;
  hasCoffeeShopItems: boolean;
  cartOpen: boolean;
  setCartOpen: (v: boolean) => void;
  checkoutOpen: boolean;
  setCheckoutOpen: (v: boolean) => void;
  orders: DemoOrder[];
  recordOrder: (order: DemoOrder) => void;
  ordersOpen: boolean;
  setOrdersOpen: (v: boolean) => void;
}

const ShopContext = createContext<ShopContextValue | null>(null);

const FREE_SHIPPING_THRESHOLD = 250;
const STANDARD_SHIPPING_MAD = 30;
const CART_STORAGE_KEY = 'dahab_coffee_cart_v1';
const ORDERS_STORAGE_KEY = 'dahab_coffee_demo_orders_v1';

export function ShopProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<Locale>('fr');
  const [universeFilter, setUniverseFilter] = useState<'all' | Universe>('all');
  const [categoryFilter, setCategoryFilter] = useState<'all' | CategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStore, setSelectedStore] = useState<DahabStore>(dahabStores[0]);
  const [storeModalOpen, setStoreModalOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<DemoOrder[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [ordersOpen, setOrdersOpen] = useState(false);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
  }, [locale]);

  useEffect(() => {
    try {
      const savedCart = window.localStorage.getItem(CART_STORAGE_KEY);
      if (savedCart) {
        const parsed = JSON.parse(savedCart);
        if (Array.isArray(parsed)) setCart(parsed);
      }
      const savedOrders = window.localStorage.getItem(ORDERS_STORAGE_KEY);
      if (savedOrders) {
        const parsedOrders = JSON.parse(savedOrders);
        if (Array.isArray(parsedOrders)) setOrders(parsedOrders);
      }
    } catch {
      // Ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
      window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // Ignore storage errors
    }
  }, [cart, orders, hydrated]);

  const toggleLocale = useCallback(() => {
    setLocale((prev) => (prev === 'fr' ? 'ar' : 'fr'));
  }, []);

  const addToCart = useCallback(
    (product: Product, variant: ProductVariant, quantity: number, grindId?: string) => {
      const grind = grindId ? grindOptions.find((g) => g.id === grindId) : undefined;
      const key = `${product.id}::${variant.id}::${grind?.id ?? 'none'}`;

      setCart((prev) => {
        const existing = prev.find((item) => item.key === key);
        if (existing) {
          return prev.map((item) =>
            item.key === key ? { ...item, quantity: item.quantity + quantity } : item
          );
        }
        return [
          ...prev,
          {
            key,
            productId: product.id,
            universe: product.universe,
            name: product.name,
            variantLabel: variant.label,
            grindLabel: grind?.label,
            unitPrice: variant.price,
            quantity,
            image: product.image,
          },
        ];
      });
    },
    []
  );

  const updateQuantity = useCallback((key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeFromCart = useCallback((key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const recordOrder = useCallback((order: DemoOrder) => {
    setOrders((prev) => [order, ...prev]);
  }, []);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = cart.reduce((acc, item) => acc + item.unitPrice * item.quantity, 0);
  const hasEpicerieItems = cart.some((item) => item.universe === 'epicerie');
  const hasCoffeeShopItems = cart.some((item) => item.universe === 'coffeeshop');

  const shippingCost =
    cart.length === 0
      ? 0
      : !hasEpicerieItems
        ? 0
        : subtotal >= FREE_SHIPPING_THRESHOLD
          ? 0
          : STANDARD_SHIPPING_MAD;

  const totalAmount = subtotal + shippingCost;

  const value: ShopContextValue = {
    locale,
    toggleLocale,
    t: translations[locale],
    universeFilter,
    setUniverseFilter,
    categoryFilter,
    setCategoryFilter,
    searchQuery,
    setSearchQuery,
    selectedStore,
    setSelectedStore,
    storeModalOpen,
    setStoreModalOpen,
    activeProduct,
    setActiveProduct,
    cart,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    cartCount,
    subtotal,
    shippingCost,
    totalAmount,
    hasEpicerieItems,
    hasCoffeeShopItems,
    cartOpen,
    setCartOpen,
    checkoutOpen,
    setCheckoutOpen,
    orders,
    recordOrder,
    ordersOpen,
    setOrdersOpen,
  };

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop() {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error('useShop must be used within ShopProvider');
  return ctx;
}
