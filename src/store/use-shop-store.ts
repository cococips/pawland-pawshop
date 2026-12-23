"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { PRODUCTS, type ExpertArticle, type ProductItem } from "@/data/home-data";
import type { PetProfile } from "@/lib/pet-matching";

export interface CartEntry {
  key: string; // `${productId}__${variantLabel}`
  productId: string;
  slug: string;
  name: string;
  brand: string;
  image: string;
  variantLabel: string;
  basePrice: number;
  price: number;
  originalPrice?: number;
  quantity: number;
  purchaseMode: "once" | "subscribe";
  subInterval: "2-minggu" | "4-minggu";
}

export interface OrderRecord {
  id: string;
  createdAtLabel: string;
  recipientName: string;
  phone: string;
  city: string;
  address: string;
  shippingMethod: string;
  shippingCost: number;
  paymentMethod: string;
  voucherCode?: string;
  subtotal: number;
  discountTotal: number;
  grandTotal: number;
  cashbackEarned: number;
  statusStep: 1 | 2 | 3 | 4 | 5;
  courierName: string;
  etaLabel: string;
  items: CartEntry[];
}

interface ShopState {
  // Persisted commerce & pet profile state
  cart: CartEntry[];
  orders: OrderRecord[];
  wishlist: string[];
  compareIds: string[];
  pets: PetProfile[];
  activePetId: string | null;
  selectedCity: string;
  tierPromoClaimed: boolean;
  pawClubJoined: boolean;
  pawClubEmail: string;

  // Ephemeral UI modals / drawers / filters
  isCartOpen: boolean;
  isLocationModalOpen: boolean;
  isPawClubModalOpen: boolean;
  isPetProfileModalOpen: boolean;
  isFoodFinderOpen: boolean;
  isCompareModalOpen: boolean;
  bookingModalMode: "grooming" | "vet" | null;
  quickViewProduct: ProductItem | null;
  activeArticle: ExpertArticle | null;
  filterModalTitle: string | null;
  filterModalProducts: ProductItem[];
  toastMessage: string | null;

  // Commerce Actions
  setSelectedCity: (city: string) => void;
  addToCart: (
    product: ProductItem,
    variantIndex?: number,
    qty?: number,
    options?: {
      purchaseMode?: "once" | "subscribe";
      subInterval?: "2-minggu" | "4-minggu";
    }
  ) => void;
  updateCartQty: (key: string, delta: number) => void;
  toggleCartItemSubscribe: (
    key: string,
    interval?: "2-minggu" | "4-minggu"
  ) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;
  placeOrder: (order: OrderRecord) => void;
  advanceOrderStatus: (orderId: string) => void;
  toggleWishlist: (productId: string) => void;
  claimTierPromo: () => void;
  joinPawClub: (email: string) => void;

  // Pet Profile Actions
  addOrUpdatePet: (pet: PetProfile) => void;
  setActivePet: (petId: string | null) => void;
  removePet: (petId: string) => void;

  // Compare Actions
  toggleCompare: (productId: string) => void;
  clearCompare: () => void;

  // UI Modal Actions
  setCartOpen: (open: boolean) => void;
  setLocationModalOpen: (open: boolean) => void;
  setPawClubModalOpen: (open: boolean) => void;
  setPetProfileModalOpen: (open: boolean) => void;
  setFoodFinderOpen: (open: boolean) => void;
  setCompareModalOpen: (open: boolean) => void;
  openBookingModal: (mode: "grooming" | "vet") => void;
  closeBookingModal: () => void;
  openQuickView: (product: ProductItem) => void;
  closeQuickView: () => void;
  openArticle: (article: ExpertArticle) => void;
  closeArticle: () => void;
  openProductCollection: (title: string, items: ProductItem[]) => void;
  closeProductCollection: () => void;
  showToast: (msg: string) => void;
  clearToast: () => void;
}

const INITIAL_CART: CartEntry[] = [
  {
    key: "chester-cat-800__800 GR",
    productId: "chester-cat-800",
    slug: "chester-cat-food-tuna-salmon-800gr",
    name: "Chester Cat Food Tuna & Salmon 800gr",
    brand: "Chester",
    image: "/images/prod-chester.png",
    variantLabel: "800 GR",
    basePrice: 16_500,
    price: 16_500,
    originalPrice: 19_000,
    quantity: 1,
    purchaseMode: "once",
    subInterval: "4-minggu",
  },
  {
    key: "pawland-fresh-wipes__100 LBR",
    productId: "pawland-fresh-wipes",
    slug: "pawland-fresh-wipes-ekstrak-chamomile",
    name: "Pawland Fresh Wipes Ekstrak Chamomile",
    brand: "Pawland Care",
    image: "/images/prod-pet-wipes.jpg",
    variantLabel: "100 LBR",
    basePrice: 35_000,
    price: 35_000,
    originalPrice: 45_000,
    quantity: 1,
    purchaseMode: "once",
    subInterval: "4-minggu",
  },
  {
    key: "rc-indoor-27__2 KG",
    productId: "rc-indoor-27",
    slug: "royal-canin-indoor-27-pakan-kucing-dewasa",
    name: "Royal Canin Indoor 27 Pakan Kucing Dewasa",
    brand: "ROYAL CANIN",
    image: "/images/prod-rc-indoor.svg",
    variantLabel: "2 KG",
    basePrice: 240_000,
    price: 240_000,
    originalPrice: 300_000,
    quantity: 1,
    purchaseMode: "once",
    subInterval: "4-minggu",
  },
];

const INITIAL_ORDERS: OrderRecord[] = [
  {
    id: "PWL-2026-7901",
    createdAtLabel: "Hari ini, 11:15 WIB",
    recipientName: "Sahabat Bulu Pawland",
    phone: "0812-8899-3344",
    city: "Jakarta Selatan",
    address: "Jl. Kemang Utara No. 18, Mampang Prapatan, Jakarta Selatan",
    shippingMethod: "GoSend Instant (1–2 Jam)",
    shippingCost: 0,
    paymentMethod: "QRIS Instan (Lunas)",
    voucherCode: "PAWFEST25",
    subtotal: 317_000,
    discountTotal: 45_000,
    grandTotal: 272_000,
    cashbackEarned: 8_160,
    statusStep: 4,
    courierName: "Budi Santoso (GoSend • B 4821 KPL)",
    etaLabel: "Estimasi tiba ± 18 menit lagi",
    items: [
      {
        key: "rc-kitten__2 KG",
        productId: "rc-kitten",
        slug: "royal-canin-kitten-makanan-kering-anak-kucing",
        name: "Royal Canin Kitten Makanan Kering Anak Kucing",
        brand: "ROYAL CANIN",
        image: "/images/prod-kitten-kibble.jpg",
        variantLabel: "2 KG",
        basePrice: 285_000,
        price: 285_000,
        originalPrice: 360_000,
        quantity: 1,
        purchaseMode: "once",
        subInterval: "4-minggu",
      },
      {
        key: "whiskas-pouch-tuna__4 POUCH",
        productId: "whiskas-pouch-tuna",
        slug: "whiskas-pouch-wet-food-tuna-salmon-80gr",
        name: "Whiskas Pouch Wet Food Tuna & Salmon 80gr",
        brand: "whiskas",
        image: "/images/prod-wet-pouch.jpg",
        variantLabel: "4 POUCH",
        basePrice: 32_000,
        price: 32_000,
        originalPrice: 40_000,
        quantity: 1,
        purchaseMode: "once",
        subInterval: "4-minggu",
      },
    ],
  },
];

let toastTimer: ReturnType<typeof setTimeout> | null = null;

export const useShopStore = create<ShopState>()(
  persist(
    (set, get) => ({
      cart: INITIAL_CART,
      orders: INITIAL_ORDERS,
      wishlist: ["rc-kitten"],
      compareIds: [],
      pets: [],
      activePetId: null,
      selectedCity: "Jakarta Selatan",
      tierPromoClaimed: false,
      pawClubJoined: false,
      pawClubEmail: "",

      isCartOpen: false,
      isLocationModalOpen: false,
      isPawClubModalOpen: false,
      isPetProfileModalOpen: false,
      isFoodFinderOpen: false,
      isCompareModalOpen: false,
      bookingModalMode: null,
      quickViewProduct: null,
      activeArticle: null,
      filterModalTitle: null,
      filterModalProducts: [],
      toastMessage: null,

      setSelectedCity: (city) => {
        set({ selectedCity: city, isLocationModalOpen: false });
        get().showToast(`Area pengiriman instan diubah ke ${city}`);
      },

      addToCart: (product, variantIndex = 0, qty = 1, options) => {
        const variant = product.variants[variantIndex] ?? product.variants[0];
        const purchaseMode = options?.purchaseMode ?? "once";
        const subInterval = options?.subInterval ?? "4-minggu";
        const basePrice = variant.price;
        const effectivePrice =
          purchaseMode === "subscribe" ? Math.round(basePrice * 0.95) : basePrice;

        const key = `${product.id}__${variant.label}`;
        const existing = get().cart.find((item) => item.key === key);

        if (existing) {
          set({
            cart: get().cart.map((item) =>
              item.key === key
                ? {
                    ...item,
                    quantity: item.quantity + qty,
                    purchaseMode,
                    subInterval,
                    basePrice,
                    price: effectivePrice,
                  }
                : item
            ),
          });
        } else {
          set({
            cart: [
              ...get().cart,
              {
                key,
                productId: product.id,
                slug: product.slug,
                name: product.name,
                brand: product.brand,
                image: product.image,
                variantLabel: variant.label,
                basePrice,
                price: effectivePrice,
                originalPrice: variant.originalPrice,
                quantity: qty,
                purchaseMode,
                subInterval,
              },
            ],
          });
        }
        get().showToast(
          purchaseMode === "subscribe"
            ? `🔄 ${product.name} (${variant.label}) masuk keranjang (Auto-Restock -5%)!`
            : `+ ${product.name} (${variant.label}) masuk keranjang!`
        );
      },

      updateCartQty: (key, delta) => {
        const updated = get()
          .cart.map((item) =>
            item.key === key ? { ...item, quantity: item.quantity + delta } : item
          )
          .filter((item) => item.quantity > 0);
        set({ cart: updated });
      },

      toggleCartItemSubscribe: (key, interval) => {
        set({
          cart: get().cart.map((item) => {
            if (item.key !== key) return item;
            const nextMode =
              interval && item.purchaseMode === "subscribe"
                ? "subscribe"
                : item.purchaseMode === "subscribe"
                ? "once"
                : "subscribe";
            const nextInterval = interval ?? item.subInterval ?? "4-minggu";
            const base = item.basePrice ?? item.price;
            return {
              ...item,
              basePrice: base,
              purchaseMode: nextMode,
              subInterval: nextInterval,
              price: nextMode === "subscribe" ? Math.round(base * 0.95) : base,
            };
          }),
        });
      },

      removeFromCart: (key) => {
        set({ cart: get().cart.filter((item) => item.key !== key) });
      },

      clearCart: () => set({ cart: [] }),

      placeOrder: (order) => {
        set({
          orders: [order, ...get().orders],
          cart: [],
        });
        get().showToast(`🎉 Pesanan ${order.id} berhasil dibuat!`);
      },

      advanceOrderStatus: (orderId) => {
        set({
          orders: get().orders.map((ord) => {
            if (ord.id !== orderId) return ord;
            const nextStep = Math.min(5, ord.statusStep + 1) as 1 | 2 | 3 | 4 | 5;
            const nextEta =
              nextStep === 5
                ? "Pesanan telah diterima di tujuan"
                : nextStep === 4
                ? "Kurir sedang menuju alamat kamu (± 15 menit)"
                : nextStep === 3
                ? "Kurir menjemput paket di Gudang Kemang"
                : "Pesanan sedang dikemas aman dengan bubble wrap";
            return { ...ord, statusStep: nextStep, etaLabel: nextEta };
          }),
        });
      },

      toggleWishlist: (productId) => {
        const exists = get().wishlist.includes(productId);
        const product = PRODUCTS.find((p) => p.id === productId);
        set({
          wishlist: exists
            ? get().wishlist.filter((id) => id !== productId)
            : [...get().wishlist, productId],
        });
        get().showToast(
          exists
            ? `${product?.name ?? "Produk"} dihapus dari Wishlist`
            : `♥ ${product?.name ?? "Produk"} disimpan ke Wishlist`
        );
      },

      claimTierPromo: () => {
        set({ tierPromoClaimed: true });
        get().showToast(
          "Promo Tiered Diskon 5% / 8% / 10% aktif! Otomatis memotong total keranjang."
        );
      },

      joinPawClub: (email) => {
        set({ pawClubJoined: true, pawClubEmail: email, isPawClubModalOpen: false });
        get().showToast("Selamat bergabung di PawClub! Cashback 3% aktif di akunmu.");
      },

      addOrUpdatePet: (pet) => {
        const exists = get().pets.some((p) => p.id === pet.id);
        const nextPets = exists
          ? get().pets.map((p) => (p.id === pet.id ? pet : p))
          : [...get().pets, pet];
        set({ pets: nextPets, activePetId: pet.id });
        get().showToast(
          `🐾 Profil ${pet.name} aktif! Rekomendasi produk kini disesuaikan untuk ${pet.name}.`
        );
      },

      setActivePet: (petId) => {
        set({ activePetId: petId });
        const pet = get().pets.find((p) => p.id === petId);
        if (pet) {
          get().showToast(`🐾 Filter personalisasi dialihkan ke ${pet.name}`);
        } else {
          get().showToast("Mode personalisasi anabul dimatikan sementara.");
        }
      },

      removePet: (petId) => {
        const remaining = get().pets.filter((p) => p.id !== petId);
        const nextActive =
          get().activePetId === petId ? remaining[0]?.id ?? null : get().activePetId;
        set({ pets: remaining, activePetId: nextActive });
        get().showToast("Profil anabul dihapus.");
      },

      toggleCompare: (productId) => {
        const current = get().compareIds;
        const product = PRODUCTS.find((p) => p.id === productId);
        if (current.includes(productId)) {
          set({ compareIds: current.filter((id) => id !== productId) });
          return;
        }
        if (current.length >= 3) {
          get().showToast(
            "Maksimal 3 produk untuk dibandingkan bersamaan. Hapus 1 produk di bar bawah dulu ya!"
          );
          return;
        }
        set({ compareIds: [...current, productId] });
        get().showToast(
          `⚖️ ${product?.name ?? "Produk"} ditambahkan ke Perbandingan (${current.length + 1}/3)`
        );
      },

      clearCompare: () => set({ compareIds: [], isCompareModalOpen: false }),

      setCartOpen: (open) => set({ isCartOpen: open }),
      setLocationModalOpen: (open) => set({ isLocationModalOpen: open }),
      setPawClubModalOpen: (open) => set({ isPawClubModalOpen: open }),
      setPetProfileModalOpen: (open) => set({ isPetProfileModalOpen: open }),
      setFoodFinderOpen: (open) => set({ isFoodFinderOpen: open }),
      setCompareModalOpen: (open) => set({ isCompareModalOpen: open }),
      openBookingModal: (mode) => set({ bookingModalMode: mode }),
      closeBookingModal: () => set({ bookingModalMode: null }),
      openQuickView: (product) => set({ quickViewProduct: product }),
      closeQuickView: () => set({ quickViewProduct: null }),
      openArticle: (article) => set({ activeArticle: article }),
      closeArticle: () => set({ activeArticle: null }),
      openProductCollection: (title, items) =>
        set({ filterModalTitle: title, filterModalProducts: items }),
      closeProductCollection: () =>
        set({ filterModalTitle: null, filterModalProducts: [] }),

      showToast: (msg) => {
        if (toastTimer) clearTimeout(toastTimer);
        set({ toastMessage: msg });
        toastTimer = setTimeout(() => {
          set({ toastMessage: null });
        }, 3200);
      },
      clearToast: () => set({ toastMessage: null }),
    }),
    {
      name: "pawland-shop-storage-v2",
      partialize: (state) => ({
        cart: state.cart,
        orders: state.orders,
        wishlist: state.wishlist,
        compareIds: state.compareIds,
        pets: state.pets,
        activePetId: state.activePetId,
        selectedCity: state.selectedCity,
        tierPromoClaimed: state.tierPromoClaimed,
        pawClubJoined: state.pawClubJoined,
        pawClubEmail: state.pawClubEmail,
      }),
    }
  )
);
