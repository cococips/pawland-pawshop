"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Award,
  Flame,
  Grid2x2,
  HeartPulse,
  Home,
  MapPin,
  Package,
  PawPrint,
  ShoppingCart,
  Sparkles,
  Stethoscope,
  X,
} from "lucide-react";
import { useHydrated } from "@/hooks/use-hydrated";
import { useShopStore } from "@/store/use-shop-store";

const SHEET_CATEGORIES = [
  {
    title: "Toko Anjing",
    sub: "Kibble, treats & mainan",
    href: "/anjing",
    emoji: "🐶",
    bg: "bg-[#EBF3FF] border-[#1250B5]/20 text-[#1250B5]",
  },
  {
    title: "Toko Kucing",
    sub: "Dry, wet food & pasir",
    href: "/kucing",
    emoji: "🐱",
    bg: "bg-[#FFF1E6] border-[#FF6B00]/25 text-[#CC4B00]",
  },
  {
    title: "Kesehatan & Vitamin",
    sub: "Sampo medis, gigi & telinga",
    href: "/kesehatan",
    icon: HeartPulse,
    bg: "bg-emerald-50 border-emerald-200 text-emerald-800",
  },
  {
    title: "Promo Spesial",
    sub: "Voucher & hemat s/d 25%",
    href: "/promo",
    icon: Flame,
    bg: "bg-orange-50 border-orange-200 text-[#D94E00]",
  },
  {
    title: "Produk Terbaru",
    sub: "Stok segar minggu ini",
    href: "/produk-baru",
    icon: Sparkles,
    bg: "bg-indigo-50 border-indigo-200 text-indigo-800",
  },
  {
    title: "Brand Resmi",
    sub: "12 mitra 100% original",
    href: "/brand",
    icon: Award,
    bg: "bg-slate-50 border-slate-200 text-[#0A1D42]",
  },
] as const;

export default function MobileBottomNav() {
  const pathname = usePathname();
  const {
    cart,
    orders,
    pets,
    activePetId,
    selectedCity,
    setCartOpen,
    setPetProfileModalOpen,
    setFoodFinderOpen,
    setLocationModalOpen,
  } = useShopStore();
  const mounted = useHydrated();
  const [sheetOpen, setSheetOpen] = useState(false);

  // Hide on Product Detail Pages & Checkout where primary action bars need full bottom clearance
  if (pathname.startsWith("/produk/") || pathname.startsWith("/checkout")) {
    return null;
  }

  const totalCartItems = mounted
    ? cart.reduce((acc, item) => acc + item.quantity, 0)
    : 3;
  const activeOrdersCount = mounted
    ? orders.filter((o) => o.statusStep < 5).length
    : 1;
  const activePet = mounted
    ? pets.find((p) => p.id === activePetId) ?? null
    : null;
  const cityLabel = mounted ? selectedCity : "Jakarta Selatan";

  const isCatalog =
    sheetOpen ||
    pathname.startsWith("/anjing") ||
    pathname.startsWith("/kucing") ||
    pathname.startsWith("/kesehatan") ||
    pathname.startsWith("/brand") ||
    pathname.startsWith("/promo") ||
    pathname.startsWith("/produk-baru");

  return (
    <>
      {/* Quick Category & Shortcuts Bottom Sheet when tapping 'Katalog' */}
      {sheetOpen && (
        <div className="fixed inset-0 z-50 flex flex-col justify-end lg:hidden">
          <div
            onClick={() => setSheetOpen(false)}
            className="fixed inset-0 bg-[#0A1D42]/60 backdrop-blur-xs"
          />
          <div className="relative z-10 max-h-[82vh] overflow-y-auto rounded-t-3xl bg-white px-4 pt-3 pb-24 shadow-2xl">
            <div className="mx-auto mb-3 h-1.5 w-11 rounded-full bg-gray-300" />

            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-[16px] font-extrabold text-[#111827]">
                  Jelajahi Kategori Pawland
                </h2>
                <p className="text-[11.5px] text-[#6B7280]">
                  Pilih halaman tujuan dengan cepat dalam 1 sentuhan
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSheetOpen(false)}
                className="rounded-full bg-gray-100 p-1.5 text-[#4B5563]"
                aria-label="Tutup pilihan kategori"
              >
                <X className="size-4.5" />
              </button>
            </div>

            {/* 2x3 Visual Category Grid */}
            <div className="grid grid-cols-2 gap-2.5">
              {SHEET_CATEGORIES.map((cat) => {
                const active =
                  pathname === cat.href || pathname.startsWith(`${cat.href}/`);
                const IconComp = "icon" in cat ? cat.icon : null;
                return (
                  <Link
                    key={cat.href}
                    href={cat.href}
                    onClick={() => setSheetOpen(false)}
                    className={`flex items-center gap-3 rounded-2xl border p-3 transition ${
                      active
                        ? "border-[#FF6B00] bg-[#FFF1E6] ring-2 ring-[#FF6B00]/20"
                        : cat.bg
                    }`}
                  >
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white text-[20px] shadow-2xs">
                      {"emoji" in cat ? (
                        cat.emoji
                      ) : IconComp ? (
                        <IconComp className="size-5" />
                      ) : null}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-[13px] font-extrabold text-[#111827]">
                        {cat.title}
                      </p>
                      <p className="truncate text-[10.5px] font-medium text-[#4B5563]">
                        {cat.sub}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>

            {/* Quick Action Pills Row */}
            <div className="mt-3.5 grid grid-cols-2 gap-2 border-t border-[#F3F4F6] pt-3.5">
              <button
                type="button"
                onClick={() => {
                  setSheetOpen(false);
                  setFoodFinderOpen(true);
                }}
                className="flex items-center justify-center gap-1.5 rounded-xl bg-[#FF6B00] py-2.5 text-[12px] font-extrabold text-white shadow-xs"
              >
                <Sparkles className="size-3.5" />
                <span>Tes Pakan 30 Detik</span>
              </button>

              <Link
                href="/lacak-pesanan"
                onClick={() => setSheetOpen(false)}
                className="flex items-center justify-center gap-1.5 rounded-xl bg-[#0A1D42] py-2.5 text-[12px] font-extrabold text-white shadow-xs"
              >
                <Package className="size-3.5 text-[#FF8A3D]" />
                <span>
                  Lacak Pesanan {activeOrdersCount > 0 ? `(${activeOrdersCount})` : ""}
                </span>
              </Link>
            </div>

            <button
              type="button"
              onClick={() => {
                setSheetOpen(false);
                setLocationModalOpen(true);
              }}
              className="mt-2.5 flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] py-2 text-[11.5px] font-bold text-[#1250B5]"
            >
              <MapPin className="size-3.5 text-[#FF6B00]" />
              <span>Area Kirim Instan 2 Jam: {cityLabel} (Ubah)</span>
            </button>
          </div>
        </div>
      )}

      {/* Fixed Bottom Tab Bar */}
      <nav
        aria-label="Navigasi Cepat Mobile"
        className="fixed bottom-0 left-0 right-0 z-50 border-t border-[#E5E7EB] bg-white/98 shadow-[0_-6px_22px_rgba(10,29,66,0.08)] backdrop-blur-md lg:hidden"
      >
        <div className="mx-auto grid h-15 max-w-lg grid-cols-5 items-center px-1">
          {/* 1. Beranda */}
          <Link
            href="/"
            onClick={() => setSheetOpen(false)}
            className={`flex flex-col items-center justify-center gap-0.5 py-1 transition ${
              pathname === "/" && !sheetOpen ? "text-[#1250B5]" : "text-[#6B7280]"
            }`}
          >
            <span
              className={`flex h-6.5 w-10 items-center justify-center rounded-full transition ${
                pathname === "/" && !sheetOpen ? "bg-[#EBF3FF]" : ""
              }`}
            >
              <Home className="size-[18px] stroke-[2.2]" />
            </span>
            <span className="text-[10px] font-extrabold">Beranda</span>
          </Link>

          {/* 2. Katalog (Opens Quick Category Bottom Sheet!) */}
          <button
            type="button"
            onClick={() => setSheetOpen((prev) => !prev)}
            className={`flex flex-col items-center justify-center gap-0.5 py-1 transition ${
              isCatalog ? "text-[#1250B5]" : "text-[#6B7280]"
            }`}
          >
            <span
              className={`flex h-6.5 w-10 items-center justify-center rounded-full transition ${
                isCatalog ? "bg-[#EBF3FF]" : ""
              }`}
            >
              <Grid2x2 className="size-[18px] stroke-[2.2]" />
            </span>
            <span className="text-[10px] font-extrabold">Katalog</span>
          </button>

          {/* 3. Grooming & Vet (Sleek Balanced Center Action) */}
          <Link
            href="/layanan"
            onClick={() => setSheetOpen(false)}
            className="flex flex-col items-center justify-center gap-0.5 py-1"
          >
            <span
              className={`flex h-8 w-11 -mt-1 items-center justify-center rounded-full text-white shadow-sm transition ${
                pathname.startsWith("/layanan")
                  ? "bg-[#0A1D42] ring-2 ring-[#FF6B00]"
                  : "bg-gradient-to-r from-[#FF6B00] to-[#EA580C]"
              }`}
            >
              <Stethoscope className="size-[17px] stroke-[2.3]" />
            </span>
            <span
              className={`text-[10px] font-extrabold ${
                pathname.startsWith("/layanan")
                  ? "text-[#0A1D42]"
                  : "text-[#CC4B00]"
              }`}
            >
              Layanan
            </span>
          </Link>

          {/* 4. Profil Anabul */}
          <button
            type="button"
            onClick={() => {
              setSheetOpen(false);
              setPetProfileModalOpen(true);
            }}
            className={`flex flex-col items-center justify-center gap-0.5 py-1 transition ${
              activePet ? "text-emerald-700" : "text-[#6B7280]"
            }`}
          >
            <span
              className={`flex h-6.5 w-10 items-center justify-center rounded-full ${
                activePet ? "bg-emerald-50" : ""
              }`}
            >
              {activePet ? (
                <span className="text-[15px]">
                  {activePet.species === "kucing" ? "🐱" : "🐶"}
                </span>
              ) : (
                <PawPrint className="size-[18px] stroke-[2.2]" />
              )}
            </span>
            <span className="max-w-[60px] truncate text-[10px] font-extrabold">
              {activePet ? activePet.name : "Anabul"}
            </span>
          </button>

          {/* 5. Keranjang */}
          <button
            type="button"
            onClick={() => {
              setSheetOpen(false);
              setCartOpen(true);
            }}
            className="relative flex flex-col items-center justify-center gap-0.5 py-1 text-[#6B7280] hover:text-[#1250B5]"
          >
            <span className="relative flex h-6.5 w-10 items-center justify-center">
              <ShoppingCart className="size-[18px] stroke-[2.2]" />
              <span
                key={totalCartItems}
                className="animate-badge-pop absolute right-0 -top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#FF6B00] px-1 text-[9.5px] font-extrabold text-white"
              >
                {totalCartItems}
              </span>
            </span>
            <span className="text-[10px] font-extrabold">Keranjang</span>
          </button>
        </div>
      </nav>
    </>
  );
}
