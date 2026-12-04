'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  CartGift,
  CartItem,
  OrderRecord,
  Product,
  SavedAddress,
  UserVoucher,
} from '@/types/store';
import { FREE_SHIPPING_THRESHOLD, STANDARD_SHIPPING_FEE } from '@/data/storefront';
import { getProductBySlug } from '@/lib/catalog';
import { formatToman, toPersianDigits } from '@/lib/format';

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  dateFa: string;
  read: boolean;
}

export interface ToastItem {
  id: number;
  message: string;
}

export interface UserProfile {
  mobile: string;
  firstName: string;
  lastName: string;
  avatarId: number;
  birthdayShamsi?: { year: number; month: number; day: number };
}

interface StoreContextValue {
  mounted: boolean;
  theme: 'light' | 'dark';
  toggleTheme: () => void;

  cart: CartItem[];
  cartCount: number;
  subtotal: number;
  discountAmount: number;
  shippingCost: number;
  freeShippingProgress: number;
  freeShippingRemaining: number;
  total: number;
  appliedVoucher: UserVoucher | null;
  cartDrawerOpen: boolean;
  setCartDrawerOpen: (open: boolean) => void;
  addToCart: (
    product: Product,
    opts?: { color?: string; size?: string; quantity?: number; gift?: CartGift; openDrawer?: boolean }
  ) => void;
  updateCartQuantity: (key: string, quantity: number) => void;
  removeFromCart: (key: string) => void;
  attachGiftToCartItem: (key: string, gift?: CartGift) => void;
  applyPromoCode: (code: string) => { ok: boolean; message: string };
  clearPromoCode: () => void;
  clearCart: () => void;

  wishlist: string[];
  isWishlisted: (slug: string) => boolean;
  toggleWishlist: (slug: string, title?: string) => void;

  recentSlugs: string[];
  recordRecentView: (slug: string) => void;

  quickAddProduct: Product | null;
  setQuickAddProduct: (product: Product | null) => void;

  toasts: ToastItem[];
  showToast: (message: string) => void;

  user: UserProfile | null;
  loginUser: (profile: Partial<UserProfile> & { mobile: string }) => void;
  logoutUser: () => void;
  updateUserProfile: (patch: Partial<UserProfile>) => void;

  addresses: SavedAddress[];
  addAddress: (addr: Omit<SavedAddress, 'id'>) => SavedAddress;
  removeAddress: (id: string) => void;

  orders: OrderRecord[];
  lastOrder: OrderRecord | null;
  placeOrder: (address: SavedAddress, note?: string) => OrderRecord;

  vouchers: UserVoucher[];
  claimGamePrize: (prize: UserVoucher) => void;

  notifications: NotificationItem[];
  markAllNotificationsRead: () => void;
}

const DEFAULT_VOUCHERS: UserVoucher[] = [
  {
    code: 'WELCOME10',
    title: 'کد خوش‌آمدگویی ۱۰٪ تخفیف',
    amountLabel: '۱۰٪ تخفیف روی کل سبد خرید',
    discountPercent: 10,
    expiresAt: 'تا پایان فصل',
    source: 'gift',
  },
];

const DEFAULT_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'n1',
    title: 'کالکشن پاییز و یقه اسکی‌های ترند رسید',
    body: 'رنگ‌بندی جدید بلوز یقه اسکی شیک‌شو با پارچه اختصاصی موجود شد.',
    dateFa: '۱۴۰۵/۰۹/۱۰',
    read: false,
  },
  {
    id: 'n2',
    title: 'ارسال رایگان برای خریدهای بالای ۸ میلیون تومان',
    body: 'سفارش‌های بالای ۸٬۰۰۰٬۰۰۰ تومان بدون هزینه پست به سراسر ایران ارسال می‌شوند.',
    dateFa: '۱۴۰۵/۰۸/۲۵',
    read: true,
  },
];

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [recentSlugs, setRecentSlugs] = useState<string[]>([]);
  const [appliedVoucher, setAppliedVoucher] = useState<UserVoucher | null>(null);
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [quickAddProduct, setQuickAddProduct] = useState<Product | null>(null);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [addresses, setAddresses] = useState<SavedAddress[]>([]);
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [lastOrder, setLastOrder] = useState<OrderRecord | null>(null);
  const [vouchers, setVouchers] = useState<UserVoucher[]>(DEFAULT_VOUCHERS);
  const [notifications, setNotifications] = useState<NotificationItem[]>(DEFAULT_NOTIFICATIONS);

  useEffect(() => {
    setMounted(true);
    try {
      const savedTheme = localStorage.getItem('shiksho_theme') as 'light' | 'dark' | null;
      const prefersDark =
        typeof window !== 'undefined' &&
        window.matchMedia &&
        window.matchMedia('(prefers-color-scheme: dark)').matches;
      const resolved = savedTheme || (prefersDark ? 'dark' : 'light');
      setTheme(resolved);
      if (resolved === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
      } else {
        document.documentElement.removeAttribute('data-theme');
      }

      const rawCart = localStorage.getItem('shiksho_cart');
      if (rawCart) {
        const parsed = JSON.parse(rawCart);
        if (Array.isArray(parsed)) {
          const restored: CartItem[] = [];
          for (const row of parsed) {
            const p = getProductBySlug(row.slug);
            if (p) {
              restored.push({
                key: row.key,
                product: p,
                color: row.color,
                size: row.size,
                quantity: Math.max(1, Number(row.quantity) || 1),
                gift: row.gift,
              });
            }
          }
          setCart(restored);
        }
      }

      const rawWish = localStorage.getItem('shiksho_wishlist');
      if (rawWish) setWishlist(JSON.parse(rawWish));

      const rawRecent = localStorage.getItem('shiksho_recent');
      if (rawRecent) setRecentSlugs(JSON.parse(rawRecent));

      const rawUser = localStorage.getItem('shiksho_user');
      if (rawUser) setUser(JSON.parse(rawUser));

      const rawAddr = localStorage.getItem('shiksho_addresses');
      if (rawAddr) setAddresses(JSON.parse(rawAddr));

      const rawOrders = localStorage.getItem('shiksho_orders');
      if (rawOrders) {
        const list = JSON.parse(rawOrders);
        setOrders(list);
        if (list[0]) setLastOrder(list[0]);
      }

      const rawVouchers = localStorage.getItem('shiksho_vouchers');
      if (rawVouchers) setVouchers(JSON.parse(rawVouchers));

      const rawNotifs = localStorage.getItem('shiksho_notifications');
      if (rawNotifs) setNotifications(JSON.parse(rawNotifs));
    } catch {
      // Ignore storage errors cleanly
    }
  }, []);

  useEffect(() => {
    if (!mounted) return;
    try {
      const compact = cart.map((c) => ({
        key: c.key,
        slug: c.product.slug,
        color: c.color,
        size: c.size,
        quantity: c.quantity,
        gift: c.gift,
      }));
      localStorage.setItem('shiksho_cart', JSON.stringify(compact));
    } catch {
      // ignore
    }
  }, [cart, mounted]);

  const showToast = useCallback((message: string) => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setToasts((prev) => [...prev.slice(-2), { id, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2800);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'light' ? 'dark' : 'light';
      if (next === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
      } else {
        document.documentElement.removeAttribute('data-theme');
      }
      try {
        localStorage.setItem('shiksho_theme', next);
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const addToCart = useCallback(
    (
      product: Product,
      opts?: { color?: string; size?: string; quantity?: number; gift?: CartGift; openDrawer?: boolean }
    ) => {
      const color = opts?.color;
      const size = opts?.size;
      const qty = Math.max(1, opts?.quantity ?? 1);
      const key = `${product.slug}__${color || 'default'}__${size || 'default'}`;

      setCart((prev) => {
        const idx = prev.findIndex((i) => i.key === key);
        if (idx >= 0) {
          const next = [...prev];
          next[idx] = {
            ...next[idx],
            quantity: next[idx].quantity + qty,
            gift: opts?.gift ?? next[idx].gift,
          };
          return next;
        }
        return [
          ...prev,
          {
            key,
            product,
            color,
            size,
            quantity: qty,
            gift: opts?.gift,
          },
        ];
      });

      if (opts?.openDrawer !== false) {
        setCartDrawerOpen(true);
      } else {
        showToast(`${product.title} به سبد خرید اضافه شد`);
      }
    },
    [showToast]
  );

  const updateCartQuantity = useCallback((key: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((i) => i.key !== key));
      return;
    }
    setCart((prev) => prev.map((i) => (i.key === key ? { ...i, quantity } : i)));
  }, []);

  const removeFromCart = useCallback((key: string) => {
    setCart((prev) => prev.filter((i) => i.key !== key));
  }, []);

  const attachGiftToCartItem = useCallback((key: string, gift?: CartGift) => {
    setCart((prev) => prev.map((i) => (i.key === key ? { ...i, gift } : i)));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
    setAppliedVoucher(null);
  }, []);

  const applyPromoCode = useCallback(
    (codeInput: string): { ok: boolean; message: string } => {
      const clean = codeInput.trim().toUpperCase();
      if (!clean) return { ok: false, message: 'لطفاً کد تخفیف را وارد کنید.' };
      const match = vouchers.find((v) => v.code.toUpperCase() === clean && !v.used);
      if (match) {
        setAppliedVoucher(match);
        return { ok: true, message: `کد ${match.code} اعمال شد (${match.amountLabel}).` };
      }
      if (clean === 'SHIKSHO15' || clean === 'SHIKSHO20' || clean === 'OFF500') {
        const adhoc: UserVoucher =
          clean === 'OFF500'
            ? {
                code: clean,
                title: 'کد هدیه ۵۰۰ هزار تومانی',
                amountLabel: '۵۰۰٬۰۰۰ تومان تخفیف',
                discountFixed: 500_000,
                expiresAt: 'معتبر',
                source: 'gift',
              }
            : {
                code: clean,
                title: `کد تخفیف ${clean}`,
                amountLabel: clean === 'SHIKSHO20' ? '۲۰٪ تخفیف' : '۱۵٪ تخفیف',
                discountPercent: clean === 'SHIKSHO20' ? 20 : 15,
                expiresAt: 'معتبر',
                source: 'gift',
              };
        setAppliedVoucher(adhoc);
        return { ok: true, message: `کد ${clean} با موفقیت اعمال شد.` };
      }
      return { ok: false, message: 'کد تخفیف معتبر نیست یا منقضی شده است.' };
    },
    [vouchers]
  );

  const clearPromoCode = useCallback(() => {
    setAppliedVoucher(null);
  }, []);

  const isWishlisted = useCallback((slug: string) => wishlist.includes(slug), [wishlist]);

  const toggleWishlist = useCallback(
    (slug: string, title?: string) => {
      setWishlist((prev) => {
        const exists = prev.includes(slug);
        const next = exists ? prev.filter((s) => s !== slug) : [slug, ...prev];
        try {
          localStorage.setItem('shiksho_wishlist', JSON.stringify(next));
        } catch {
          // ignore
        }
        showToast(
          exists
            ? `${title || 'محصول'} از علاقه‌مندی‌ها حذف شد`
            : `${title || 'محصول'} به علاقه‌مندی‌ها اضافه شد`
        );
        return next;
      });
    },
    [showToast]
  );

  const recordRecentView = useCallback((slug: string) => {
    setRecentSlugs((prev) => {
      const next = [slug, ...prev.filter((s) => s !== slug)].slice(0, 12);
      try {
        localStorage.setItem('shiksho_recent', JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const loginUser = useCallback((profile: Partial<UserProfile> & { mobile: string }) => {
    const full: UserProfile = {
      mobile: profile.mobile,
      firstName: profile.firstName || 'کاربر',
      lastName: profile.lastName || 'شیک‌شو',
      avatarId: profile.avatarId ?? 1,
      birthdayShamsi: profile.birthdayShamsi,
    };
    setUser(full);
    try {
      localStorage.setItem('shiksho_user', JSON.stringify(full));
    } catch {
      // ignore
    }
  }, []);

  const logoutUser = useCallback(() => {
    setUser(null);
    try {
      localStorage.removeItem('shiksho_user');
    } catch {
      // ignore
    }
  }, []);

  const updateUserProfile = useCallback((patch: Partial<UserProfile>) => {
    setUser((prev) => {
      if (!prev) return prev;
      const next = { ...prev, ...patch };
      try {
        localStorage.setItem('shiksho_user', JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const addAddress = useCallback((addr: Omit<SavedAddress, 'id'>) => {
    const newAddr: SavedAddress = { ...addr, id: `addr_${Date.now()}` };
    setAddresses((prev) => {
      const next = [newAddr, ...prev];
      try {
        localStorage.setItem('shiksho_addresses', JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
    return newAddr;
  }, []);

  const removeAddress = useCallback((id: string) => {
    setAddresses((prev) => {
      const next = prev.filter((a) => a.id !== id);
      try {
        localStorage.setItem('shiksho_addresses', JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const cartCount = cart.reduce((acc, i) => acc + i.quantity, 0);
  const subtotal = cart.reduce(
    (acc, i) => acc + (i.product.price + (i.gift?.price || 0)) * i.quantity,
    0
  );
  const discountAmount = appliedVoucher
    ? appliedVoucher.discountFixed
      ? Math.min(subtotal, appliedVoucher.discountFixed)
      : Math.round((subtotal * (appliedVoucher.discountPercent || 0)) / 100)
    : 0;
  const afterDiscount = Math.max(0, subtotal - discountAmount);
  const shippingCost =
    cart.length === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
  const freeShippingProgress = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
  const freeShippingRemaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const total = afterDiscount + shippingCost;

  const placeOrder = useCallback(
    (address: SavedAddress): OrderRecord => {
      const randNum = Math.floor(100000 + Math.random() * 899999);
      const token = `SHK-${randNum}`;
      const record: OrderRecord = {
        id: String(randNum),
        token,
        createdAtFa: '۱۴۰۵/۰۹/۱۳',
        status: 'processing',
        statusLabel: 'در حال آماده‌سازی',
        items: cart.map((c) => ({
          slug: c.product.slug,
          title: c.product.title,
          image: c.product.image,
          color: c.color,
          size: c.size,
          quantity: c.quantity,
          price: c.product.price + (c.gift?.price || 0),
        })),
        subtotal,
        discountAmount,
        shippingCost,
        total,
        address,
      };
      setOrders((prev) => {
        const next = [record, ...prev];
        try {
          localStorage.setItem('shiksho_orders', JSON.stringify(next));
        } catch {
          // ignore
        }
        return next;
      });
      setLastOrder(record);
      if (appliedVoucher) {
        setVouchers((prev) =>
          prev.map((v) => (v.code === appliedVoucher.code ? { ...v, used: true } : v))
        );
      }
      setCart([]);
      setAppliedVoucher(null);
      return record;
    },
    [cart, subtotal, discountAmount, shippingCost, total, appliedVoucher]
  );

  const claimGamePrize = useCallback((prize: UserVoucher) => {
    setVouchers((prev) => {
      const next = [prize, ...prev.filter((v) => v.code !== prize.code)];
      try {
        localStorage.setItem('shiksho_vouchers', JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => {
      const next = prev.map((n) => ({ ...n, read: true }));
      try {
        localStorage.setItem('shiksho_notifications', JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  return (
    <StoreContext.Provider
      value={{
        mounted,
        theme,
        toggleTheme,
        cart,
        cartCount,
        subtotal,
        discountAmount,
        shippingCost,
        freeShippingProgress,
        freeShippingRemaining,
        total,
        appliedVoucher,
        cartDrawerOpen,
        setCartDrawerOpen,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        attachGiftToCartItem,
        applyPromoCode,
        clearPromoCode,
        clearCart,
        wishlist,
        isWishlisted,
        toggleWishlist,
        recentSlugs,
        recordRecentView,
        quickAddProduct,
        setQuickAddProduct,
        toasts,
        showToast,
        user,
        loginUser,
        logoutUser,
        updateUserProfile,
        addresses,
        addAddress,
        removeAddress,
        orders,
        lastOrder,
        placeOrder,
        vouchers,
        claimGamePrize,
        notifications,
        markAllNotificationsRead,
      }}
    >
      {children}
      {/* Global Live Toast Stack */}
      <div
        className="pointer-events-none fixed inset-x-0 z-[150] flex flex-col items-center gap-2 px-3"
        style={{ top: 'calc(var(--safe-top, 0px) + 12px)' }}
        aria-live="polite"
        aria-atomic="true"
      >
        {toasts.map((t) => (
          <div
            key={t.id}
            className="toast-enter pointer-events-auto rounded-full bg-[var(--brand)] px-4 py-2 text-xs font-medium text-[var(--bg-primary)] shadow-lg"
          >
            {t.message}
          </div>
        ))}
      </div>
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}

export { formatToman, toPersianDigits };
