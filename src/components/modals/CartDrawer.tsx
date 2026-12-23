"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Minus,
  Plus,
  RefreshCw,
  ShoppingBag,
  Sparkles,
  Trash2,
  Truck,
  X,
} from "lucide-react";
import { formatRupiah, getTierDiscountRate } from "@/lib/format";
import { useHydrated } from "@/hooks/use-hydrated";
import { useShopStore } from "@/store/use-shop-store";

const FREE_SHIPPING_THRESHOLD = 250_000;

export default function CartDrawer() {
  const {
    cart,
    isCartOpen,
    selectedCity,
    tierPromoClaimed,
    pawClubJoined,
    setCartOpen,
    updateCartQty,
    toggleCartItemSubscribe,
    removeFromCart,
    clearCart,
    claimTierPromo,
  } = useShopStore();

  const mounted = useHydrated();

  if (!mounted || !isCartOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discountRate = getTierDiscountRate(subtotal, tierPromoClaimed);
  const discountAmount = Math.round(subtotal * discountRate);
  const isFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const shippingProgress = Math.min(
    100,
    Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100)
  );
  const finalTotal = Math.max(0, subtotal - discountAmount);
  const cashbackPreview = Math.round(finalTotal * 0.03);

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        onClick={() => setCartOpen(false)}
        className="fixed inset-0 bg-[#0A1D42]/60 backdrop-blur-xs transition-opacity"
      />

      {/* Drawer Panel */}
      <aside className="relative z-10 flex h-full w-full max-w-[430px] flex-col bg-white shadow-2xl">
        {/* Top Bar */}
        <div className="flex items-center justify-between bg-[#1250B5] px-5 py-4 text-white">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="size-5 text-[#FF8A3D]" />
            <div>
              <h2 className="text-[16px] font-extrabold leading-tight">
                Keranjang Anabul
              </h2>
              <p className="text-[11px] text-white/80">
                Kirim Instan 2 Jam ke <strong>{selectedCity}</strong>
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setCartOpen(false)}
            className="rounded-full bg-white/10 p-1.5 text-white hover:bg-white/20 transition"
            aria-label="Tutup keranjang"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Free Shipping Progress Strip */}
        <div className="border-b border-[#E5E7EB] bg-[#EBF3FF] px-5 py-3">
          <div className="flex items-center justify-between text-[12px] font-bold">
            <span className="flex items-center gap-1.5 text-[#1250B5]">
              <Truck className="size-4" />
              {isFreeShipping ? (
                <span>Selamat! Kamu dapat Gratis Ongkir Instan!</span>
              ) : (
                <span>
                  Tambah <strong>{formatRupiah(remainingForFreeShipping)}</strong>{" "}
                  lagi untuk Gratis Ongkir
                </span>
              )}
            </span>
            <span className="text-[#1250B5]">{shippingProgress}%</span>
          </div>
          <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-white">
            <div
              className={`h-full rounded-full transition-all duration-300 ${
                isFreeShipping ? "bg-emerald-500" : "bg-[#FF6B00]"
              }`}
              style={{ width: `${shippingProgress}%` }}
            />
          </div>
        </div>

        {/* Items List */}
        {cart.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <div className="mb-4 flex size-16 items-center justify-center rounded-full bg-[#EBF3FF] text-[#1250B5]">
              <ShoppingBag className="size-8" />
            </div>
            <p className="text-[16px] font-extrabold text-[#111827]">
              Keranjang Masih Kosong
            </p>
            <p className="mt-1 text-[13px] text-[#6B7280]">
              Yuk pilih makanan, camilan, atau vitamin favorit anabul kamu!
            </p>
            <button
              type="button"
              onClick={() => setCartOpen(false)}
              className="mt-5 rounded-full bg-[#FF6B00] px-6 py-2.5 text-[13px] font-extrabold text-white shadow hover:bg-[#D94E00]"
            >
              Mulai Belanja
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 divide-y divide-[#F3F4F6] overflow-y-auto px-5 py-2">
              {cart.map((item) => (
                <div key={item.key} className="flex gap-3.5 py-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="size-16 shrink-0 rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] object-contain p-1.5"
                  />
                  <div className="flex flex-1 flex-col justify-between min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <Link
                          href={item.slug ? `/produk/${item.slug}` : "/"}
                          onClick={() => setCartOpen(false)}
                          className="line-clamp-2 text-[13px] font-bold leading-snug text-[#111827] hover:text-[#1250B5]"
                        >
                          {item.name}
                        </Link>
                        <div className="mt-1 flex flex-wrap items-center gap-1.5">
                          <span className="inline-block rounded bg-[#0A1D42] px-2 py-0.5 text-[10px] font-extrabold text-white">
                            {item.variantLabel}
                          </span>
                          <button
                            type="button"
                            onClick={() => toggleCartItemSubscribe(item.key)}
                            className={`inline-flex items-center gap-1 rounded px-2 py-0.5 text-[10px] font-extrabold transition ${
                              item.purchaseMode === "subscribe"
                                ? "bg-[#FF6B00] text-white"
                                : "border border-[#1250B5]/30 bg-[#EBF3FF] text-[#1250B5] hover:bg-[#1250B5] hover:text-white"
                            }`}
                          >
                            <RefreshCw className="size-2.5" />
                            <span>
                              {item.purchaseMode === "subscribe"
                                ? `Auto-Restock -5% (${(
                                    item.subInterval ?? "4-minggu"
                                  ).replace("-", " ")})`
                                : "Ubah Auto-Restock -5%"}
                            </span>
                          </button>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.key)}
                        className="p-1 text-[#9CA3AF] hover:text-red-600 transition"
                        aria-label={`Hapus ${item.name}`}
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>

                    <div className="mt-2.5 flex items-center justify-between">
                      <div>
                        <span className="text-[14px] font-extrabold text-[#FF6B00]">
                          {formatRupiah(item.price * item.quantity)}
                        </span>
                        {item.originalPrice && (
                          <span className="ml-1.5 text-[11px] text-[#9CA3AF] line-through">
                            {formatRupiah(item.originalPrice * item.quantity)}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center rounded-full border border-[#E5E7EB] bg-[#F8FAFC]">
                        <button
                          type="button"
                          onClick={() => updateCartQty(item.key, -1)}
                          className="flex size-7 items-center justify-center text-[#111827] hover:text-[#1250B5]"
                          aria-label="Kurangi jumlah"
                        >
                          <Minus className="size-3.5" />
                        </button>
                        <span className="min-w-[26px] text-center text-[12.5px] font-extrabold text-[#111827]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateCartQty(item.key, 1)}
                          className="flex size-7 items-center justify-center text-[#111827] hover:text-[#1250B5]"
                          aria-label="Tambah jumlah"
                        >
                          <Plus className="size-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Tiered Promo Helper Banner */}
            <div className="border-t border-[#E5E7EB] bg-[#FFF8F2] px-5 py-2.5">
              {!tierPromoClaimed ? (
                <div className="flex items-center justify-between gap-2 text-[12px]">
                  <span className="font-semibold text-[#9A3412]">
                    Aktifkan Diskon Bertingkat s/d 10%?
                  </span>
                  <button
                    type="button"
                    onClick={claimTierPromo}
                    className="rounded-full bg-[#FF6B00] px-3 py-1 text-[11px] font-extrabold text-white hover:bg-[#D94E00]"
                  >
                    Aktifkan
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-1.5 text-[12px] font-bold text-emerald-700">
                  <CheckCircle2 className="size-4 shrink-0" />
                  <span>
                    {discountRate > 0
                      ? `Promo Aktif! Hemat ekstra ${Math.round(
                          discountRate * 100
                        )}% (${formatRupiah(discountAmount)})`
                      : `Promo Aktif! Belanja min. Rp 500rb otomatis diskon 5%`}
                  </span>
                </div>
              )}
            </div>

            {/* Summary & Checkout */}
            <div className="border-t border-[#E5E7EB] bg-white p-5 space-y-2.5">
              <div className="flex justify-between text-[13px] text-[#4B5563]">
                <span>Subtotal</span>
                <span className="font-bold text-[#111827]">
                  {formatRupiah(subtotal)}
                </span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-[13px] text-emerald-600 font-bold">
                  <span>Diskon Belanja Hemat ({Math.round(discountRate * 100)}%)</span>
                  <span>- {formatRupiah(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between text-[12px] text-[#1250B5] font-semibold">
                <span className="flex items-center gap-1">
                  <Sparkles className="size-3.5" />
                  Estimasi Cashback PawClub (3%)
                </span>
                <span>
                  + {formatRupiah(cashbackPreview)}{" "}
                  {!pawClubJoined && "(Daftar Gratis)"}
                </span>
              </div>

              <div className="flex items-baseline justify-between border-t border-[#E5E7EB] pt-2.5">
                <span className="text-[14px] font-extrabold text-[#111827]">
                  Total Pembayaran
                </span>
                <span className="text-[20px] font-extrabold text-[#FF6B00]">
                  {formatRupiah(finalTotal)}
                </span>
              </div>

              <div className="flex gap-2 pt-1">
                <button
                  type="button"
                  onClick={clearCart}
                  className="rounded-full border border-[#E5E7EB] px-4 py-3 text-[12px] font-bold text-[#6B7280] hover:bg-gray-50"
                >
                  Kosongkan
                </button>
                <Link
                  href="/checkout"
                  onClick={() => setCartOpen(false)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#FF6B00] px-5 py-3 text-[14px] font-extrabold text-white shadow-md transition hover:bg-[#D94E00]"
                >
                  <span>Lanjut Checkout</span>
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
