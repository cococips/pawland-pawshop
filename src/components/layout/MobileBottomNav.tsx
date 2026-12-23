"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Grid2x2,
  Home,
  PawPrint,
  ShoppingCart,
  Stethoscope,
} from "lucide-react";
import { useHydrated } from "@/hooks/use-hydrated";
import { useShopStore } from "@/store/use-shop-store";

export default function MobileBottomNav() {
  const pathname = usePathname();
  const { cart, pets, activePetId, setCartOpen, setPetProfileModalOpen } =
    useShopStore();
  const mounted = useHydrated();

  // Hide on Product Detail Pages & Checkout where primary action bars need full bottom clearance
  if (pathname.startsWith("/produk/") || pathname.startsWith("/checkout")) {
    return null;
  }

  const totalCartItems = mounted
    ? cart.reduce((acc, item) => acc + item.quantity, 0)
    : 3;
  const activePet = mounted
    ? pets.find((p) => p.id === activePetId) ?? null
    : null;

  const isCatalog =
    pathname.startsWith("/anjing") ||
    pathname.startsWith("/kucing") ||
    pathname.startsWith("/kesehatan") ||
    pathname.startsWith("/brand") ||
    pathname.startsWith("/promo") ||
    pathname.startsWith("/produk-baru");

  return (
    <nav
      aria-label="Navigasi Cepat Mobile"
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-[#E5E7EB] bg-white/95 shadow-[0_-6px_22px_rgba(10,29,66,0.08)] backdrop-blur-md lg:hidden"
    >
      <div className="mx-auto grid h-16 max-w-lg grid-cols-5 items-center px-1">
        {/* 1. Beranda */}
        <Link
          href="/"
          className={`flex flex-col items-center justify-center gap-0.5 py-1 transition ${
            pathname === "/" ? "text-[#1250B5]" : "text-[#6B7280]"
          }`}
        >
          <span
            className={`flex h-7 w-11 items-center justify-center rounded-full transition ${
              pathname === "/" ? "bg-[#EBF3FF]" : ""
            }`}
          >
            <Home className="size-[19px] stroke-[2.2]" />
          </span>
          <span className="text-[10px] font-extrabold">Beranda</span>
        </Link>

        {/* 2. Katalog */}
        <Link
          href="/kucing"
          className={`flex flex-col items-center justify-center gap-0.5 py-1 transition ${
            isCatalog ? "text-[#1250B5]" : "text-[#6B7280]"
          }`}
        >
          <span
            className={`flex h-7 w-11 items-center justify-center rounded-full transition ${
              isCatalog ? "bg-[#EBF3FF]" : ""
            }`}
          >
            <Grid2x2 className="size-[19px] stroke-[2.2]" />
          </span>
          <span className="text-[10px] font-extrabold">Katalog</span>
        </Link>

        {/* 3. Grooming & Vet (Center Highlighted Pill) */}
        <Link
          href="/layanan"
          className="flex flex-col items-center justify-center gap-0.5 py-1"
        >
          <span
            className={`flex size-10 -mt-3 items-center justify-center rounded-full text-white shadow-md ring-4 ring-white transition ${
              pathname.startsWith("/layanan")
                ? "bg-[#0A1D42] ring-[#FF6B00]/30"
                : "bg-gradient-to-r from-[#FF6B00] to-[#EA580C]"
            }`}
          >
            <Stethoscope className="size-[19px] stroke-[2.3]" />
          </span>
          <span
            className={`text-[10px] font-extrabold ${
              pathname.startsWith("/layanan") ? "text-[#0A1D42]" : "text-[#CC4B00]"
            }`}
          >
            Layanan
          </span>
        </Link>

        {/* 4. Profil Anabul */}
        <button
          type="button"
          onClick={() => setPetProfileModalOpen(true)}
          className={`flex flex-col items-center justify-center gap-0.5 py-1 transition ${
            activePet ? "text-emerald-700" : "text-[#6B7280]"
          }`}
        >
          <span
            className={`flex h-7 w-11 items-center justify-center rounded-full ${
              activePet ? "bg-emerald-50" : ""
            }`}
          >
            {activePet ? (
              <span className="text-[16px]">
                {activePet.species === "kucing" ? "🐱" : "🐶"}
              </span>
            ) : (
              <PawPrint className="size-[19px] stroke-[2.2]" />
            )}
          </span>
          <span className="max-w-[64px] truncate text-[10px] font-extrabold">
            {activePet ? activePet.name : "Anabul"}
          </span>
        </button>

        {/* 5. Keranjang */}
        <button
          type="button"
          onClick={() => setCartOpen(true)}
          className="relative flex flex-col items-center justify-center gap-0.5 py-1 text-[#6B7280] hover:text-[#1250B5]"
        >
          <span className="relative flex h-7 w-11 items-center justify-center">
            <ShoppingCart className="size-[19px] stroke-[2.2]" />
            <span className="absolute right-0.5 -top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#FF6B00] px-1 text-[9.5px] font-extrabold text-white">
              {totalCartItems}
            </span>
          </span>
          <span className="text-[10px] font-extrabold">Keranjang</span>
        </button>
      </div>
    </nav>
  );
}
