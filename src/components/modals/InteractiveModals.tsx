"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Heart,
  MapPin,
  ShoppingCart,
  Sparkles,
  Star,
  Stethoscope,
  Truck,
  X,
  Zap,
} from "lucide-react";
import { JABODETABEK_AREAS } from "@/data/home-data";
import { formatRupiah } from "@/lib/format";
import { useHydrated } from "@/hooks/use-hydrated";
import { useShopStore } from "@/store/use-shop-store";
import ProductCard from "@/components/product/ProductCard";

export default function InteractiveModals() {
  const {
    selectedCity,
    setSelectedCity,
    isLocationModalOpen,
    setLocationModalOpen,
    isPawClubModalOpen,
    setPawClubModalOpen,
    pawClubJoined,
    pawClubEmail,
    joinPawClub,
    bookingModalMode,
    closeBookingModal,
    quickViewProduct,
    closeQuickView,
    activeArticle,
    closeArticle,
    filterModalTitle,
    filterModalProducts,
    closeProductCollection,
    addToCart,
    wishlist,
    toggleWishlist,
    toastMessage,
    clearToast,
    showToast,
  } = useShopStore();

  const mounted = useHydrated();
  const [qvVariantIdx, setQvVariantIdx] = useState(0);
  const [qvQty, setQvQty] = useState(1);
  const [prevQvId, setPrevQvId] = useState<string | null>(null);
  const [emailInput, setEmailInput] = useState("");

  // Booking form state
  const [serviceTab, setServiceTab] = useState<"grooming" | "vet">("grooming");
  const [prevBookingMode, setPrevBookingMode] = useState<
    "grooming" | "vet" | null
  >(null);
  const [petName, setPetName] = useState("");
  const [petKind, setPetKind] = useState("Kucing");
  const [selectedPackage, setSelectedPackage] = useState("Basic Grooming (Rp 120.000)");
  const [visitDate, setVisitDate] = useState("Besok, 10:00 WIB");

  // React 19 render-phase state sync (avoids setState inside useEffect)
  const currentQvId = quickViewProduct?.id ?? null;
  if (currentQvId !== prevQvId) {
    setPrevQvId(currentQvId);
    setQvVariantIdx(0);
    setQvQty(1);
  }

  if (bookingModalMode !== prevBookingMode) {
    setPrevBookingMode(bookingModalMode);
    if (bookingModalMode) {
      setServiceTab(bookingModalMode);
      setSelectedPackage(
        bookingModalMode === "grooming"
          ? "Basic Grooming (Rp 120.000)"
          : "Konsultasi Nutrisi & Kulit (Rp 85.000)"
      );
    }
  }

  if (!mounted) return null;

  return (
    <>
      {/* 1. Product Quick-View Modal */}
      {quickViewProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={closeQuickView}
            className="fixed inset-0 bg-[#0A1D42]/65 backdrop-blur-xs"
          />
          <div className="relative z-10 grid w-full max-w-2xl grid-cols-1 md:grid-cols-2 overflow-hidden rounded-2xl bg-white shadow-2xl">
            <button
              type="button"
              onClick={closeQuickView}
              className="absolute right-3.5 top-3.5 z-20 rounded-full bg-gray-100 p-1.5 text-[#4B5563] hover:bg-gray-200"
              aria-label="Tutup detail produk"
            >
              <X className="size-5" />
            </button>

            {/* Left Packshot */}
            <div className="flex items-center justify-center bg-[#F8FAFC] p-8">
              <img
                src={quickViewProduct.image}
                alt={quickViewProduct.name}
                className="max-h-[250px] w-auto object-contain"
              />
            </div>

            {/* Right Specs & Add to Cart */}
            <div className="flex flex-col justify-between p-6">
              <div>
                <div className="flex items-center gap-2">
                  <span className="rounded bg-[#1250B5] px-2 py-0.5 text-[10.5px] font-extrabold text-white">
                    {quickViewProduct.brand}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[12px] font-bold text-[#4B5563]">
                    <Star className="size-3.5 fill-[#FACC15] text-[#FACC15]" />
                    {quickViewProduct.rating.toFixed(1)} ({quickViewProduct.reviewCount} ulasan)
                  </span>
                </div>

                <h3 className="mt-2 text-[18px] font-extrabold leading-snug text-[#111827]">
                  {quickViewProduct.name}
                </h3>

                <div className="mt-3 flex items-baseline gap-2.5">
                  <span className="text-[22px] font-extrabold text-[#FF6B00]">
                    {formatRupiah(
                      (
                        quickViewProduct.variants[qvVariantIdx] ??
                        quickViewProduct.variants[0]
                      ).price
                    )}
                  </span>
                  {(
                    quickViewProduct.variants[qvVariantIdx] ??
                    quickViewProduct.variants[0]
                  ).originalPrice && (
                    <span className="text-[13px] text-[#9CA3AF] line-through">
                      {formatRupiah(
                        (
                          quickViewProduct.variants[qvVariantIdx] ??
                          quickViewProduct.variants[0]
                        ).originalPrice!
                      )}
                    </span>
                  )}
                </div>

                <p className="mt-3 text-[13px] leading-relaxed text-[#4B5563]">
                  {quickViewProduct.description}
                </p>

                <ul className="mt-3 space-y-1">
                  {quickViewProduct.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-center gap-1.5 text-[12px] font-semibold text-[#111827]"
                    >
                      <CheckCircle2 className="size-3.5 text-emerald-600 shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                {/* Variant Selector */}
                <div className="mt-4">
                  <p className="mb-1.5 text-[11.5px] font-bold uppercase tracking-wider text-[#6B7280]">
                    Pilih Kemasan:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {quickViewProduct.variants.map((v, idx) => (
                      <button
                        key={v.label}
                        type="button"
                        onClick={() => setQvVariantIdx(idx)}
                        className={`rounded-lg px-3 py-1.5 text-[12px] font-extrabold transition ${
                          idx === qvVariantIdx
                            ? "bg-[#0A1D42] text-white"
                            : "border border-[#E5E7EB] bg-[#F8FAFC] text-[#374151] hover:border-[#1250B5]"
                        }`}
                      >
                        {v.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 space-y-2.5 border-t border-[#E5E7EB] pt-4">
                <div className="flex items-center gap-1.5 text-[12px] font-bold text-[#1250B5]">
                  {quickViewProduct.deliveryLabel === "Kirim Instan 2 Jam" ? (
                    <Zap className="size-3.5 fill-[#1250B5]" />
                  ) : (
                    <Truck className="size-3.5" />
                  )}
                  <span>
                    {quickViewProduct.deliveryLabel} ke {selectedCity}
                  </span>
                </div>

                <div className="flex items-center gap-2.5">
                  <div className="flex items-center rounded-full border border-[#E5E7EB] px-2 py-1">
                    <button
                      type="button"
                      onClick={() => setQvQty((q) => Math.max(1, q - 1))}
                      className="px-2 text-sm font-extrabold"
                    >
                      −
                    </button>
                    <span className="min-w-[24px] text-center text-[13px] font-extrabold">
                      {qvQty}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQvQty((q) => q + 1)}
                      className="px-2 text-sm font-extrabold"
                    >
                      +
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      addToCart(quickViewProduct, qvVariantIdx, qvQty);
                      closeQuickView();
                    }}
                    className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#FF6B00] py-2.5 text-[13.5px] font-extrabold text-white shadow hover:bg-[#D94E00]"
                  >
                    <ShoppingCart className="size-4" />
                    <span>+ Keranjang</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleWishlist(quickViewProduct.id)}
                    aria-label="Wishlist"
                    className="flex size-10 items-center justify-center rounded-full border border-[#E5E7EB] text-[#4B5563] hover:text-[#FF6B00]"
                  >
                    <Heart
                      className={`size-4 ${
                        wishlist.includes(quickViewProduct.id)
                          ? "fill-[#FF6B00] text-[#FF6B00]"
                          : ""
                      }`}
                    />
                  </button>
                </div>

                <Link
                  href={`/produk/${quickViewProduct.slug}`}
                  onClick={closeQuickView}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-[#1250B5]/25 bg-[#EBF3FF]/60 py-2 text-[12.5px] font-extrabold text-[#1250B5] hover:bg-[#1250B5] hover:text-white transition"
                >
                  <span>Lihat Halaman Detail &amp; Kalkulator Pakan</span>
                  <ArrowRight className="size-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. Filtered Product Collection Modal (Categories / Brands / Budget Tiers / Wishlist) */}
      {filterModalTitle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6">
          <div
            onClick={closeProductCollection}
            className="fixed inset-0 bg-[#0A1D42]/65 backdrop-blur-xs"
          />
          <div className="relative z-10 flex max-h-[88vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E5E7EB] bg-[#1250B5] px-6 py-4 text-white">
              <div>
                <h3 className="text-[17px] sm:text-[19px] font-extrabold">
                  {filterModalTitle}
                </h3>
                <p className="text-[12px] text-white/80">
                  Menampilkan {filterModalProducts.length} produk pilihan Pawland
                </p>
              </div>
              <button
                type="button"
                onClick={closeProductCollection}
                className="rounded-full bg-white/10 p-1.5 text-white hover:bg-white/20"
                aria-label="Tutup koleksi"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto bg-[#F8FAFC] p-4 sm:p-6">
              {filterModalProducts.length === 0 ? (
                <div className="py-12 text-center text-[#6B7280]">
                  Belum ada produk dalam daftar ini. Klik ikon hati pada produk untuk
                  menyimpan ke Wishlist!
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                  {filterModalProducts.map((item) => (
                    <ProductCard key={item.id} product={item} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 3. Jabodetabek Instant Delivery Location Modal */}
      {isLocationModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setLocationModalOpen(false)}
            className="fixed inset-0 bg-[#0A1D42]/65 backdrop-blur-xs"
          />
          <div className="relative z-10 w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between bg-[#1250B5] px-5 py-4 text-white">
              <div className="flex items-center gap-2">
                <MapPin className="size-5 text-[#FF8A3D]" />
                <h3 className="text-[16px] font-extrabold">
                  Pilih Area Pengiriman Instan
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLocationModalOpen(false)}
                className="rounded-full bg-white/10 p-1 text-white"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="p-5">
              <p className="mb-3 text-[12.5px] text-[#4B5563]">
                Kurir GoSend &amp; GrabExpress Instant 2 Jam tersedia setiap hari
                pukul 08.00 – 19.00 WIB di seluruh wilayah berikut:
              </p>
              <div className="grid grid-cols-2 gap-2">
                {JABODETABEK_AREAS.map((area) => {
                  const active = area === selectedCity;
                  return (
                    <button
                      key={area}
                      type="button"
                      onClick={() => setSelectedCity(area)}
                      className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-[12.5px] font-bold transition ${
                        active
                          ? "border-[#1250B5] bg-[#EBF3FF] text-[#1250B5]"
                          : "border-[#E5E7EB] hover:border-[#1250B5]/50 text-[#111827]"
                      }`}
                    >
                      <span>{area}</span>
                      {active && <CheckCircle2 className="size-4 text-[#1250B5]" />}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4. Booking Home Grooming & Vet Consultation Modal */}
      {bookingModalMode && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={closeBookingModal}
            className="fixed inset-0 bg-[#0A1D42]/65 backdrop-blur-xs"
          />
          <div className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between bg-[#0A1D42] px-6 py-4 text-white">
              <div className="flex items-center gap-2">
                <Stethoscope className="size-5 text-[#FF6B00]" />
                <h3 className="text-[17px] font-extrabold">
                  Jadwalkan Layanan Pawland Care
                </h3>
              </div>
              <button
                type="button"
                onClick={closeBookingModal}
                className="rounded-full bg-white/10 p-1.5 text-white"
              >
                <X className="size-5" />
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                closeBookingModal();
                showToast(
                  `Jadwal ${selectedPackage} untuk ${
                    petName || petKind
                  } (${visitDate}) berhasil diajukan!`
                );
              }}
              className="p-6 space-y-4"
            >
              {/* Toggle Home Grooming vs Vet */}
              <div className="grid grid-cols-2 gap-2 rounded-full bg-[#F3F4F6] p-1">
                <button
                  type="button"
                  onClick={() => {
                    setServiceTab("grooming");
                    setSelectedPackage("Basic Grooming (Rp 120.000)");
                  }}
                  className={`rounded-full py-2 text-[12.5px] font-extrabold transition ${
                    serviceTab === "grooming"
                      ? "bg-[#1250B5] text-white shadow"
                      : "text-[#4B5563]"
                  }`}
                >
                  Home Grooming
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setServiceTab("vet");
                    setSelectedPackage("Konsultasi Nutrisi & Kulit (Rp 85.000)");
                  }}
                  className={`rounded-full py-2 text-[12.5px] font-extrabold transition ${
                    serviceTab === "vet"
                      ? "bg-[#FF6B00] text-white shadow"
                      : "text-[#4B5563]"
                  }`}
                >
                  Tanya Dokter Hewan
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-[12px] font-bold text-[#374151]">
                    Nama Anabul
                  </label>
                  <input
                    type="text"
                    value={petName}
                    onChange={(e) => setPetName(e.target.value)}
                    placeholder="Contoh: Mochi"
                    className="w-full rounded-xl border border-[#E5E7EB] px-3.5 py-2 text-[13px] focus:border-[#1250B5] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[12px] font-bold text-[#374151]">
                    Jenis Hewan
                  </label>
                  <select
                    value={petKind}
                    onChange={(e) => setPetKind(e.target.value)}
                    className="w-full rounded-xl border border-[#E5E7EB] px-3.5 py-2 text-[13px] focus:border-[#1250B5] focus:outline-none"
                  >
                    <option>Kucing</option>
                    <option>Anjing Ras Kecil</option>
                    <option>Anjing Ras Sedang</option>
                    <option>Anjing Ras Besar</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-[12px] font-bold text-[#374151]">
                  Pilih Paket Layanan ({selectedCity})
                </label>
                <div className="space-y-2">
                  {(serviceTab === "grooming"
                    ? [
                        "Basic Grooming (Rp 120.000)",
                        "Medicated Anti-Jamur & Kutu (Rp 175.000)",
                        "Full Spa Bulu Lembut + Styling (Rp 220.000)",
                      ]
                    : [
                        "Konsultasi Nutrisi & Kulit (Rp 85.000)",
                        "Kunjungan Dokter Hewan ke Rumah (Rp 250.000)",
                        "Vaksinasi Tahunan & Cek Fisik Lengkap (Rp 320.000)",
                      ]
                  ).map((pkg) => (
                    <button
                      key={pkg}
                      type="button"
                      onClick={() => setSelectedPackage(pkg)}
                      className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-[12.5px] font-bold transition ${
                        selectedPackage === pkg
                          ? "border-[#1250B5] bg-[#EBF3FF] text-[#1250B5]"
                          : "border-[#E5E7EB] text-[#111827] hover:bg-gray-50"
                      }`}
                    >
                      <span>{pkg}</span>
                      {selectedPackage === pkg && (
                        <CheckCircle2 className="size-4 text-[#1250B5]" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-1 block text-[12px] font-bold text-[#374151]">
                  Pilih Slot Jadwal
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    "Besok, 10:00 WIB",
                    "Besok, 14:00 WIB",
                    "Sabtu, 09:30 WIB",
                  ].map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setVisitDate(slot)}
                      className={`flex items-center justify-center gap-1 rounded-xl border px-2 py-2 text-[11.5px] font-bold transition ${
                        visitDate === slot
                          ? "border-[#FF6B00] bg-[#FFF1E6] text-[#CC4B00]"
                          : "border-[#E5E7EB] text-[#4B5563]"
                      }`}
                    >
                      <Calendar className="size-3.5 shrink-0" />
                      <span>{slot}</span>
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-[#FF6B00] py-3 text-[14px] font-extrabold text-white shadow-md hover:bg-[#D94E00] transition"
              >
                Konfirmasi Jadwal Sekarang
              </button>
            </form>
          </div>
        </div>
      )}

      {/* 5. PawClub Loyalty Modal */}
      {isPawClubModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setPawClubModalOpen(false)}
            className="fixed inset-0 bg-[#0A1D42]/65 backdrop-blur-xs"
          />
          <div className="relative z-10 w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="bg-gradient-to-r from-[#1250B5] to-[#0C3B8A] p-6 text-white">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FF6B00] px-3 py-1 text-[11px] font-extrabold">
                  <Sparkles className="size-3.5" />
                  PAWCLUB REWARDS
                </span>
                <button
                  type="button"
                  onClick={() => setPawClubModalOpen(false)}
                  className="rounded-full bg-white/10 p-1 text-white"
                >
                  <X className="size-5" />
                </button>
              </div>
              <h3 className="mt-3 text-[21px] font-extrabold leading-tight">
                Cashback 3% Tiap Belanja &amp; Kejutan Ulang Tahun Anabul!
              </h3>
            </div>

            <div className="p-6">
              {pawClubJoined ? (
                <div className="space-y-3 text-center">
                  <CheckCircle2 className="mx-auto size-12 text-emerald-600" />
                  <p className="text-[15px] font-extrabold text-[#111827]">
                    Keanggotaan PawClub Kamu Aktif!
                  </p>
                  <p className="text-[13px] text-[#4B5563]">
                    Terdaftar dengan email <strong>{pawClubEmail}</strong>. Setiap
                    transaksi otomatis mengumpulkan 3% PawPoints.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (emailInput.trim()) joinPawClub(emailInput.trim());
                  }}
                  className="space-y-4"
                >
                  <ul className="space-y-2 text-[13px] text-[#374151]">
                    <li className="flex items-center gap-2 font-semibold">
                      <CheckCircle2 className="size-4 text-[#1250B5]" />
                      Gratis pendaftaran tanpa biaya tahunan
                    </li>
                    <li className="flex items-center gap-2 font-semibold">
                      <CheckCircle2 className="size-4 text-[#1250B5]" />
                      Cashback 3% otomatis untuk semua produk &amp; grooming
                    </li>
                    <li className="flex items-center gap-2 font-semibold">
                      <CheckCircle2 className="size-4 text-[#1250B5]" />
                      Pengingat pintar saat stok pakan/pasir anabul hampir habis
                    </li>
                  </ul>
                  <input
                    type="email"
                    required
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="Masukkan email aktif kamu..."
                    className="w-full rounded-xl border border-[#E5E7EB] px-4 py-2.5 text-[13.5px] focus:border-[#1250B5] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#FF6B00] py-3 text-[13.5px] font-extrabold text-white shadow hover:bg-[#D94E00]"
                  >
                    Aktifkan PawClub Gratis
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 6. Expert Article Reader Modal */}
      {activeArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={closeArticle}
            className="fixed inset-0 bg-[#0A1D42]/65 backdrop-blur-xs"
          />
          <div className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="relative h-52 w-full">
              <img
                src={activeArticle.image}
                alt={activeArticle.title}
                className="size-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A1D42]/90 via-[#0A1D42]/30 to-transparent" />
              <button
                type="button"
                onClick={closeArticle}
                className="absolute right-3.5 top-3.5 rounded-full bg-black/40 p-1.5 text-white hover:bg-black/60"
              >
                <X className="size-5" />
              </button>
              <div className="absolute bottom-4 left-5 right-5 text-white">
                <span className="rounded-full bg-[#FF6B00] px-3 py-0.5 text-[11px] font-extrabold">
                  {activeArticle.tag}
                </span>
                <h3 className="mt-2 text-[18px] font-extrabold leading-snug">
                  {activeArticle.title}
                </h3>
                <p className="mt-1 text-[11.5px] text-white/80">
                  Oleh {activeArticle.author} • {activeArticle.readTime}
                </p>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <p className="text-[13.5px] leading-relaxed text-[#374151]">
                {activeArticle.summary}
              </p>
              <div className="rounded-xl bg-[#EBF3FF] p-4">
                <p className="mb-2 text-[12px] font-extrabold uppercase tracking-wider text-[#1250B5]">
                  3 Langkah Praktis dari Ahli:
                </p>
                <ul className="space-y-2">
                  {activeArticle.tips.map((tip, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-[12.5px] font-medium text-[#111827]"
                    >
                      <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-[#1250B5] text-[10.5px] font-extrabold text-white">
                        {i + 1}
                      </span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 7. Floating Toast Feedback (Top-Right below sticky Header — zero collision with Bottom Help/Compare!) */}
      {toastMessage && (
        <div className="fixed top-[152px] lg:top-[196px] right-4 sm:right-6 z-50 flex max-w-sm items-center gap-2.5 rounded-full bg-[#0A1D42] px-4 py-3 text-[12.5px] font-bold text-white shadow-2xl ring-1 ring-white/15">
          <CheckCircle2 className="size-4 shrink-0 text-[#FF6B00]" />
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={clearToast}
            className="ml-1 rounded-full p-0.5 text-white/70 hover:text-white"
            aria-label="Tutup notifikasi"
          >
            <X className="size-3.5" />
          </button>
        </div>
      )}
    </>
  );
}
