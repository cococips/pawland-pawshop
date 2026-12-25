"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Heart,
  MapPin,
  Menu,
  Package,
  PawPrint,
  Search,
  ShoppingCart,
  Sparkles,
  Stethoscope,
  TrendingUp,
  X,
} from "lucide-react";
import { NAV_ITEMS, PRODUCTS, type ProductItem } from "@/data/home-data";
import { formatRupiah } from "@/lib/format";
import { useHydrated } from "@/hooks/use-hydrated";
import { useShopStore } from "@/store/use-shop-store";

export default function Header() {
  const pathname = usePathname();
  const {
    cart,
    orders,
    wishlist,
    pets,
    activePetId,
    selectedCity,
    pawClubJoined,
    setCartOpen,
    setLocationModalOpen,
    setPawClubModalOpen,
    setPetProfileModalOpen,
    setFoodFinderOpen,
    openProductCollection,
  } = useShopStore();

  const mounted = useHydrated();
  const [query, setQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredMenu, setHoveredMenu] = useState<string | null>(null);
  const [canNavLeft, setCanNavLeft] = useState(false);
  const [canNavRight, setCanNavRight] = useState(false);

  const searchRef = useRef<HTMLDivElement>(null);
  const navScrollRef = useRef<HTMLDivElement>(null);

  const updateNavOverflow = useCallback(() => {
    const el = navScrollRef.current;
    if (!el) return;
    setCanNavLeft(el.scrollLeft > 8);
    setCanNavRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  }, []);

  useEffect(() => {
    const el = navScrollRef.current;
    if (!el) return;
    const raf = requestAnimationFrame(updateNavOverflow);
    const ro = new ResizeObserver(updateNavOverflow);
    ro.observe(el);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [updateNavOverflow]);

  // Auto-center active category chip on mobile route transitions
  useEffect(() => {
    const container = navScrollRef.current;
    if (!container) return;
    const activeEl = container.querySelector<HTMLElement>('[data-active="true"]');
    if (activeEl) {
      activeEl.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
    }
    const t = setTimeout(updateNavOverflow, 260);
    return () => clearTimeout(t);
  }, [pathname, updateNavOverflow]);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const totalCartItems = mounted
    ? cart.reduce((acc, item) => acc + item.quantity, 0)
    : 3;

  const wishlistCount = mounted ? wishlist.length : 0;
  const activeOrdersCount = mounted
    ? orders.filter((o) => o.statusStep < 5).length
    : 1;
  const cityLabel = mounted ? selectedCity : "Jakarta Selatan";
  const activePet = mounted
    ? pets.find((p) => p.id === activePetId) ?? null
    : null;

  const isLayananActive =
    pathname === "/layanan" || pathname.startsWith("/layanan/");
  const isOrdersActive =
    pathname === "/lacak-pesanan" || pathname.startsWith("/lacak-pesanan/");

  const allSearchMatches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      // Curated 3 diverse recommendations: Cat, Dog, & Care/Health
      const catPick = PRODUCTS.find((p) => p.petType === "kucing");
      const dogPick = PRODUCTS.find((p) => p.petType === "anjing");
      const carePick = PRODUCTS.find(
        (p) => p.category === "Grooming" || p.category === "Kesehatan"
      );
      const curated = [catPick, dogPick, carePick].filter(
        (item): item is ProductItem => Boolean(item)
      );
      return curated.length === 3 ? curated : PRODUCTS.slice(0, 3);
    }
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
  }, [query]);

  const searchResults = useMemo(() => {
    return query.trim() ? allSearchMatches.slice(0, 4) : allSearchMatches;
  }, [allSearchMatches, query]);

  const handleOpenWishlist = () => {
    const items = PRODUCTS.filter((p) => wishlist.includes(p.id));
    openProductCollection("Wishlist Anabul Saya", items);
  };

  const nudgeNav = (dir: "left" | "right") => {
    const el = navScrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir === "right" ? 150 : -150, behavior: "smooth" });
  };

  return (
    <>
      {/* 01 Top Utility Bar — Scrolls away naturally so mobile sticky header stays slim! */}
      <div className="bg-[#0A1D42] text-white">
        <div className="mx-auto flex h-8 sm:h-10 max-w-[1440px] items-center justify-between px-3.5 sm:px-6 text-[11px] sm:text-[12px]">
          <div className="hidden lg:block w-16 shrink-0" aria-hidden="true" />

          <div className="flex items-center gap-4 md:gap-9 overflow-x-auto no-scrollbar py-1">
            <div className="flex items-center gap-1.5 shrink-0">
              <img
                src="/images/icons/util-shipping.svg"
                alt=""
                className="size-3.5 shrink-0"
              />
              <span className="font-semibold whitespace-nowrap">
                Gratis Ongkir Min. Rp 250rb
              </span>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <img
                src="/images/icons/util-instant.svg"
                alt=""
                className="size-3.5 shrink-0"
              />
              <span className="font-semibold whitespace-nowrap">
                Kirim Instan 2 Jam
              </span>
            </div>
            <div className="hidden sm:flex items-center gap-1.5 shrink-0">
              <img
                src="/images/icons/util-cashback.svg"
                alt=""
                className="size-3.5 shrink-0"
              />
              <span className="font-semibold whitespace-nowrap">
                Cashback 3% Tiap Belanja
              </span>
            </div>
            <div className="hidden md:flex items-center gap-1.5 shrink-0">
              <img
                src="/images/icons/util-products.svg"
                alt=""
                className="size-3.5 shrink-0"
              />
              <span className="font-semibold whitespace-nowrap">
                12.000+ Produk Lengkap
              </span>
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-3.5 shrink-0 pl-3">
            <Link
              href="/lacak-pesanan"
              className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-0.5 text-[11.5px] font-bold text-[#FFD3B0] hover:bg-white/20 hover:text-white transition"
            >
              <Package className="size-3.5" />
              <span>Pesanan &amp; Lacak</span>
              {activeOrdersCount > 0 && (
                <span className="rounded-full bg-[#FF6B00] px-1.5 text-[10px] font-extrabold text-white">
                  {activeOrdersCount}
                </span>
              )}
            </Link>
            <div className="flex items-center gap-1.5">
              <span
                className="inline-flex size-4 overflow-hidden rounded-full border border-white/30 shrink-0 flex-col"
                aria-hidden="true"
              >
                <span className="h-1/2 w-full bg-[#EF4444]" />
                <span className="h-1/2 w-full bg-white" />
              </span>
              <span className="font-bold text-[12px] tracking-wide">IDN</span>
              <ChevronDown className="size-3 text-white/80" />
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Main Header + Category Navigation */}
      <header className="sticky top-0 z-40 w-full bg-white shadow-[0_4px_18px_rgba(10,29,66,0.08)]">
        {/* 02 Main Brand Header */}
        <div className="bg-[#1250B5]">
          <div className="mx-auto flex max-w-[1440px] flex-wrap lg:flex-nowrap items-center justify-between gap-x-1.5 gap-y-2 sm:gap-4 lg:gap-6 px-3 sm:px-6 py-2 sm:py-2.5 lg:h-[86px] lg:py-0">
            {/* Brand Logo + Mobile Hamburger */}
            <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="inline-flex lg:hidden size-9 items-center justify-center rounded-full bg-[#0C3B8A] text-white hover:bg-[#0A1D42] active:scale-95 transition touch-manipulation"
                aria-label="Buka menu navigasi"
              >
                <Menu className="size-[19px] pointer-events-none" />
              </button>

              <Link
                href="/"
                className="group relative flex h-[36px] w-[96px] xs:h-[40px] xs:w-[108px] sm:h-[54px] sm:w-[146px] items-center justify-center overflow-hidden rounded-[9px] sm:rounded-[10px] bg-white shadow-sm ring-1 ring-white/20 transition-transform hover:scale-[1.02]"
              >
                <Image
                  src="/images/pawland-logo.png"
                  alt="Pawland Petshop"
                  width={126}
                  height={84}
                  preload
                  className="h-[52px] xs:h-[58px] sm:h-[80px] w-auto object-contain"
                />
              </Link>
            </div>

            {/* Search Bar Pill with Live Instant Results */}
            <div
              ref={searchRef}
              className="order-3 lg:order-2 relative w-full lg:flex-1 lg:max-w-[760px]"
            >
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (query.trim()) {
                    openProductCollection(
                      `Hasil Pencarian: "${query.trim()}"`,
                      allSearchMatches
                    );
                    setSearchFocused(false);
                  }
                }}
                className="relative flex h-9.5 sm:h-11 lg:h-12 w-full items-center rounded-full bg-white pl-4 sm:pl-5 pr-2.5 sm:pr-3 shadow-inner ring-2 ring-transparent focus-within:ring-[#FF6B00] transition"
              >
                <input
                  type="text"
                  value={query}
                  onFocus={() => setSearchFocused(true)}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setSearchFocused(true);
                  }}
                  placeholder="Cari makanan, vitamin, atau kebutuhan anabul..."
                  className="w-full bg-transparent text-[12.5px] sm:text-[14px] text-[#111827] placeholder:text-[#6B7280] focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    className="mr-1 rounded-full p-1 text-[#6B7280] hover:bg-gray-100 hover:text-[#111827]"
                    aria-label="Bersihkan pencarian"
                  >
                    <X className="size-3.5 sm:size-4" />
                  </button>
                )}
                <button
                  type="submit"
                  className="flex size-7 sm:size-9 shrink-0 items-center justify-center rounded-full text-[#1250B5] hover:bg-[#EBF3FF] transition"
                  aria-label="Cari produk"
                >
                  <Search className="size-4 sm:size-5 stroke-[2.3]" />
                </button>
              </form>

              {/* Instant Search Autocomplete Dropdown (Clean, No Price, Compact 3-Item Recs) */}
              {searchFocused && (
                <div className="absolute left-0 right-0 top-[calc(100%+8px)] z-50 overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_16px_38px_rgba(10,29,66,0.14)]">
                  {/* Keyword Chips Bar */}
                  <div className="border-b border-[#F3F4F6] bg-[#F8FAFC] px-3.5 sm:px-4 py-2.5">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[10.5px] font-extrabold uppercase tracking-wider text-[#6B7280]">
                        <TrendingUp className="size-3.5 text-[#FF6B00]" />
                        {query.trim()
                          ? `Ditemukan ${allSearchMatches.length} Produk`
                          : "Pencarian Populer"}
                      </span>
                      <div className="flex flex-wrap items-center gap-1.5">
                        {["Royal Canin", "Whiskas", "Shampoo", "Puppy"].map((chip) => (
                          <button
                            key={chip}
                            type="button"
                            onClick={() => setQuery(chip)}
                            className="rounded-full border border-[#1250B5]/15 bg-white px-2.5 py-0.5 text-[11px] font-bold text-[#1250B5] hover:border-[#1250B5] hover:bg-[#1250B5] hover:text-white transition"
                          >
                            {chip}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Recommendations / Search Results */}
                  {searchResults.length === 0 ? (
                    <div className="px-4 py-6 text-center text-[13px] text-[#6B7280]">
                      Belum ada produk untuk kata kunci{" "}
                      <strong className="text-[#111827]">&ldquo;{query}&rdquo;</strong>.
                    </div>
                  ) : (
                    <div className="divide-y divide-[#F3F4F6]">
                      {!query.trim() && (
                        <div className="px-3.5 sm:px-4 pt-2.5 pb-1">
                          <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#9CA3AF]">
                            Rekomendasi Pilihan
                          </span>
                        </div>
                      )}

                      {searchResults.map((item: ProductItem) => {
                        const petBadge =
                          item.petType === "kucing"
                            ? "Kucing"
                            : item.petType === "anjing"
                            ? "Anjing"
                            : "Anjing & Kucing";

                        return (
                          <Link
                            key={item.id}
                            href={`/produk/${item.slug}`}
                            onClick={() => setSearchFocused(false)}
                            className="group flex items-center justify-between gap-3 px-3.5 sm:px-4 py-2.5 hover:bg-[#F8FAFC] transition"
                          >
                            <div className="flex flex-1 items-center gap-3 min-w-0">
                              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-[#E5E7EB]/80 bg-[#F8FAFC] p-1 group-hover:border-[#1250B5]/30 transition">
                                <img
                                  src={item.image}
                                  alt={item.name}
                                  className="size-full object-contain"
                                />
                              </div>
                              <div className="min-w-0">
                                <p className="truncate text-[12.5px] sm:text-[13px] font-bold text-[#111827] group-hover:text-[#1250B5] transition">
                                  {item.name}
                                </p>
                                <div className="mt-0.5 flex items-center gap-1.5 text-[11px] text-[#6B7280]">
                                  <span className="font-bold text-[#4B5563]">
                                    {item.brand}
                                  </span>
                                  <span aria-hidden="true">•</span>
                                  <span className="truncate">{item.category}</span>
                                  <span className="hidden xs:inline-block rounded-full bg-[#EBF3FF] px-2 py-0.5 text-[10px] font-bold text-[#1250B5]">
                                    {petBadge}
                                  </span>
                                </div>
                              </div>
                            </div>

                            <ArrowUpRight className="size-4 shrink-0 text-[#9CA3AF] group-hover:text-[#1250B5] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
                          </Link>
                        );
                      })}

                      {/* Show All Matches Footer when typing returns > 4 results */}
                      {query.trim() && allSearchMatches.length > searchResults.length && (
                        <button
                          type="button"
                          onClick={() => {
                            openProductCollection(
                              `Hasil Pencarian: "${query.trim()}"`,
                              allSearchMatches
                            );
                            setSearchFocused(false);
                          }}
                          className="flex w-full items-center justify-center gap-1.5 bg-[#F8FAFC] py-2.5 text-[12px] font-extrabold text-[#1250B5] hover:bg-[#EBF3FF] transition"
                        >
                          <span>
                            Lihat semua {allSearchMatches.length} hasil untuk &ldquo;
                            {query.trim()}&rdquo;
                          </span>
                          <ChevronRight className="size-3.5" />
                        </button>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Header Actions */}
            <div className="order-2 lg:order-3 relative z-10 flex items-center gap-0.5 xs:gap-1 sm:gap-3.5 lg:gap-5 shrink-0">
              {/* Mobile Compact Location Pill */}
              <button
                type="button"
                onClick={() => setLocationModalOpen(true)}
                className="inline-flex sm:hidden items-center gap-1 rounded-full bg-[#0C3B8A] px-2 py-1 text-[10px] xs:text-[10.5px] font-bold text-white ring-1 ring-white/15 active:scale-95 touch-manipulation"
                aria-label="Pilih area pengiriman"
              >
                <MapPin className="size-3 text-[#FF8A3D] shrink-0 pointer-events-none" />
                <span className="max-w-[64px] xs:max-w-[78px] truncate">
                  {cityLabel.replace("Jakarta ", "Jkt ")}
                </span>
              </button>

              {/* Tablet/Desktop Location Pill */}
              <button
                type="button"
                onClick={() => setLocationModalOpen(true)}
                className="hidden sm:flex items-center gap-2 rounded-full bg-[#0C3B8A] px-3.5 py-2 text-left text-white hover:bg-[#092E6E] transition ring-1 ring-white/10"
              >
                <MapPin className="size-4 text-[#FF8A3D] shrink-0" />
                <div className="leading-tight">
                  <p className="text-[10.5px] font-normal text-white/85">
                    Kirim Instan 2 Jam:
                  </p>
                  <p className="flex items-center gap-0.5 text-[12.5px] font-bold">
                    <span>{cityLabel}</span>
                    <ChevronRight className="size-3.5" />
                  </p>
                </div>
              </button>

              {/* Desktop Pet Profile Button */}
              <button
                type="button"
                onClick={() => setPetProfileModalOpen(true)}
                className={`hidden md:flex items-center gap-2 rounded-full px-3 py-1.5 text-left text-white transition ${
                  activePet
                    ? "bg-emerald-600/90 hover:bg-emerald-600 ring-1 ring-white/25"
                    : "hover:bg-white/10"
                }`}
              >
                <div className="flex size-8 items-center justify-center rounded-full bg-white/15">
                  {activePet ? (
                    <span className="text-[16px]">
                      {activePet.species === "kucing" ? "🐱" : "🐶"}
                    </span>
                  ) : (
                    <PawPrint className="size-[17px]" />
                  )}
                </div>
                <div className="leading-tight">
                  <p className="text-[10px] text-white/85">
                    {activePet ? "Anabul Aktif" : "Profil Anabul"}
                  </p>
                  <p className="text-[12.5px] font-bold">
                    {activePet ? activePet.name : "Buat Kartu"}
                  </p>
                </div>
              </button>

              {/* Orders / Track Shipment Icon Button */}
              <Link
                href="/lacak-pesanan"
                prefetch={true}
                onClick={() => {
                  setSearchFocused(false);
                  setHoveredMenu(null);
                  setMobileMenuOpen(false);
                }}
                title="Pesanan Saya & Cek Pengiriman"
                aria-label="Pesanan Saya & Cek Pengiriman"
                aria-current={isOrdersActive ? "page" : undefined}
                className={`relative z-10 flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-white transition active:scale-95 touch-manipulation ${
                  isOrdersActive
                    ? "bg-white/25 ring-2 ring-emerald-400"
                    : "hover:bg-white/10 active:bg-white/20"
                }`}
              >
                <Package className="size-[20px] sm:size-[22px] pointer-events-none" />
                {activeOrdersCount > 0 && (
                  <span className="pointer-events-none absolute right-0 top-0.5 flex h-4 min-w-[16px] sm:h-[18px] sm:min-w-[18px] items-center justify-center rounded-full bg-emerald-500 px-1 text-[9.5px] sm:text-[10px] font-extrabold text-white shadow ring-2 ring-[#1250B5]">
                    {activeOrdersCount}
                  </span>
                )}
              </Link>

              {/* Wishlist Icon Button */}
              <button
                type="button"
                onClick={handleOpenWishlist}
                className="relative z-10 flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-white hover:bg-white/10 active:scale-95 active:bg-white/20 transition touch-manipulation"
                aria-label="Lihat Wishlist"
              >
                <Heart
                  className={`size-[20px] sm:size-[22px] pointer-events-none ${
                    wishlistCount > 0 ? "fill-[#FF6B00] text-[#FF6B00]" : ""
                  }`}
                />
                {wishlistCount > 0 && (
                  <span className="pointer-events-none absolute right-0 top-0.5 flex h-4 min-w-[16px] sm:h-[18px] sm:min-w-[18px] items-center justify-center rounded-full bg-white px-1 text-[9.5px] sm:text-[10px] font-extrabold text-[#1250B5] shadow">
                    {wishlistCount}
                  </span>
                )}
              </button>

              {/* Cart Icon Button (Desktop primary; also accessible on mobile top-right) */}
              <button
                type="button"
                onClick={() => setCartOpen(true)}
                className="relative hidden sm:flex size-10 items-center justify-center rounded-full bg-white/10 lg:bg-transparent text-white hover:bg-white/15 transition"
                aria-label="Buka Keranjang Belanja"
              >
                <ShoppingCart className="size-[23px]" />
                <span
                  key={totalCartItems}
                  className="animate-badge-pop absolute -right-1 -top-0.5 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#FF6B00] px-1.5 text-[11px] font-extrabold leading-none text-white shadow-sm ring-2 ring-[#1250B5]"
                >
                  {totalCartItems}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* 03 Navigation Bar — Full-Width Scrollable Chips with Fade Cue on Mobile, Full Nav + Grooming CTA on Desktop */}
        <nav
          aria-label="Navigasi Utama"
          onMouseLeave={() => setHoveredMenu(null)}
          className="relative border-b border-[#E5E7EB] bg-white"
        >
          <div className="mx-auto flex h-10 sm:h-11 lg:h-[52px] max-w-[1440px] items-stretch justify-between gap-4 px-2.5 sm:px-6">
            {/* Scrollable Category Strip Wrapper with Visual Scroll Affordance */}
            <div className="relative flex flex-1 items-stretch min-w-0">
              {/* Left Fade + Tap Arrow on Mobile when scrolled right */}
              {canNavLeft && (
                <div className="pointer-events-none absolute bottom-0 left-0 top-0 z-10 flex w-10 items-center bg-gradient-to-r from-white via-white/90 to-transparent lg:hidden">
                  <button
                    type="button"
                    onClick={() => nudgeNav("left")}
                    aria-label="Geser menu ke kiri"
                    className="pointer-events-auto flex size-6 items-center justify-center rounded-full border border-[#E5E7EB] bg-white text-[#1250B5] shadow-xs"
                  >
                    <ChevronLeft className="size-3.5 stroke-[2.5]" />
                  </button>
                </div>
              )}

              <div
                ref={navScrollRef}
                onScroll={updateNavOverflow}
                className="flex w-full items-stretch gap-1.5 sm:gap-5 lg:gap-8 overflow-x-auto no-scrollbar pr-8 lg:pr-0"
              >
                {NAV_ITEMS.map((item) => {
                  const isActive =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname === item.href ||
                        pathname.startsWith(`${item.href}/`);
                  const hasMega =
                    item.href === "/anjing" ||
                    item.href === "/kucing" ||
                    item.href === "/kesehatan";

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      data-active={isActive ? "true" : undefined}
                      onMouseEnter={() => setHoveredMenu(hasMega ? item.href : null)}
                      onClick={() => setHoveredMenu(null)}
                      aria-current={isActive ? "page" : undefined}
                      className={`relative flex shrink-0 items-center gap-1 px-2.5 lg:px-0 text-[12px] lg:text-[12.5px] font-extrabold tracking-[0.2px] lg:tracking-[0.35px] transition whitespace-nowrap ${
                        isActive
                          ? "text-[#1250B5]"
                          : "text-[#374151] lg:text-[#111827] hover:text-[#1250B5]"
                      }`}
                    >
                      {/* Concise label on Mobile/Tablet, full uppercase label on Desktop */}
                      <span className="lg:hidden">{item.mobileLabel}</span>
                      <span className="hidden lg:inline">{item.label}</span>

                      {hasMega && (
                        <ChevronDown
                          className={`hidden lg:inline size-3.5 transition-transform ${
                            hoveredMenu === item.href
                              ? "rotate-180 text-[#FF6B00]"
                              : "text-[#9CA3AF]"
                          }`}
                        />
                      )}

                      {/* Active Bottom Orange Accent Bar */}
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute bottom-0 left-2 right-2 lg:left-0 lg:right-0 h-[3px] rounded-t-full transition-all duration-200 ${
                          isActive
                            ? "bg-[#FF6B00] opacity-100 scale-x-100"
                            : hoveredMenu === item.href
                            ? "bg-[#1250B5]/40 opacity-100 scale-x-100"
                            : "bg-[#1250B5]/30 opacity-0 scale-x-50"
                        }`}
                      />
                    </Link>
                  );
                })}
              </div>

              {/* Right Fade + Clickable Scroll Cue Arrow on Mobile/Tablet when more items exist */}
              {canNavRight && (
                <div className="pointer-events-none absolute bottom-0 right-0 top-0 z-10 flex w-12 items-center justify-end bg-gradient-to-l from-white via-white/95 to-transparent lg:hidden">
                  <button
                    type="button"
                    onClick={() => nudgeNav("right")}
                    aria-label="Geser untuk menu lainnya"
                    className="pointer-events-auto flex size-6 items-center justify-center rounded-full border border-[#1250B5]/25 bg-[#EBF3FF] text-[#1250B5] shadow-xs"
                  >
                    <ChevronRight className="size-3.5 stroke-[2.6]" />
                  </button>
                </div>
              )}
            </div>

            {/* Right: Dedicated Grooming & Vet CTA — DESKTOP ONLY (on mobile, lives in Bottom Nav 'Layanan'!) */}
            <div className="hidden lg:flex items-center shrink-0 pl-4 border-l border-[#E5E7EB] py-1.5">
              <Link
                href="/layanan"
                onMouseEnter={() => setHoveredMenu(null)}
                aria-current={isLayananActive ? "page" : undefined}
                className={`group relative inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-white transition-all active:scale-95 ${
                  isLayananActive
                    ? "bg-[#0A1D42] ring-2 ring-[#FF6B00] ring-offset-2 shadow-md"
                    : "bg-gradient-to-r from-[#FF6B00] to-[#EA580C] shadow-[0_3px_12px_rgba(255,107,0,0.28)] hover:-translate-y-0.5 hover:from-[#EA580C] hover:to-[#C84300] hover:shadow-[0_6px_16px_rgba(255,107,0,0.38)]"
                }`}
              >
                <span
                  className={`flex size-6 items-center justify-center rounded-full ${
                    isLayananActive ? "bg-[#FF6B00]" : "bg-white/20"
                  }`}
                >
                  <Stethoscope className="size-3.5 text-white stroke-[2.3]" />
                </span>
                <span className="text-[12.5px] font-extrabold tracking-wide whitespace-nowrap">
                  Grooming &amp; Dokter
                </span>
                <span
                  className={`hidden xl:inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider ${
                    isLayananActive
                      ? "bg-[#FF6B00] text-white"
                      : "bg-[#0A1D42] text-white"
                  }`}
                >
                  {isLayananActive ? "Aktif" : "Booking"}
                </span>
                <ChevronRight className="size-3.5 text-white/90 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>

          {/* Desktop Hover Mega-Menu Panel */}
          {hoveredMenu && (
            <div className="hidden lg:block absolute left-0 right-0 top-full z-50 border-b border-[#E5E7EB] bg-white shadow-[0_20px_40px_rgba(10,29,66,0.14)]">
              <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-6 px-6 py-6">
                <div className="col-span-4 border-r border-[#F3F4F6] pr-6">
                  <p className="mb-3 text-[11px] font-extrabold uppercase tracking-wider text-[#6B7280]">
                    {hoveredMenu === "/anjing"
                      ? "Kategori Populer Anjing"
                      : hoveredMenu === "/kucing"
                      ? "Kategori Populer Kucing"
                      : "Fokus Kesehatan & Higienis"}
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {(hoveredMenu === "/anjing"
                      ? [
                          { label: "Makanan Kering", href: "/anjing?cat=Makanan%20Kering" },
                          { label: "Snack & Treats", href: "/anjing?cat=Snack%20%26%20Treats" },
                          { label: "Mainan Gigit", href: "/anjing?cat=Mainan" },
                          { label: "Perawatan Gigi", href: "/kesehatan" },
                          { label: "Sampo & Grooming", href: "/anjing?cat=Grooming" },
                          { label: "Semua Produk Anjing", href: "/anjing" },
                        ]
                      : hoveredMenu === "/kucing"
                      ? [
                          { label: "Dry Food Kucing", href: "/kucing?cat=Makanan%20Kering" },
                          { label: "Wet Food & Kaleng", href: "/kucing?cat=Makanan%20Basah" },
                          { label: "Perawatan Bulu", href: "/kucing?cat=Grooming" },
                          { label: "Kesehatan & Telinga", href: "/kucing?cat=Kesehatan" },
                          { label: "Brand Royal Canin", href: "/brand?brand=ROYAL%20CANIN" },
                          { label: "Semua Produk Kucing", href: "/kucing" },
                        ]
                      : [
                          { label: "Sampo Medis Anti-Jamur", href: "/kesehatan?cat=Grooming" },
                          { label: "Pembersih Telinga", href: "/kesehatan?cat=Kesehatan" },
                          { label: "Perawatan Gigi & Mulut", href: "/kesehatan?cat=Kesehatan" },
                          { label: "Tisu Basah Hypoallergenic", href: "/kesehatan?cat=Grooming" },
                          { label: "Booking Dokter Hewan", href: "/layanan?tab=vet" },
                          { label: "Semua Kesehatan", href: "/kesehatan" },
                        ]
                    ).map((sub) => (
                      <Link
                        key={sub.label}
                        href={sub.href}
                        onClick={() => setHoveredMenu(null)}
                        className="flex items-center justify-between rounded-xl px-3 py-2 text-[12.5px] font-bold text-[#111827] hover:bg-[#EBF3FF] hover:text-[#1250B5] transition"
                      >
                        <span>{sub.label}</span>
                        <ChevronRight className="size-3.5 text-[#9CA3AF]" />
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="col-span-5">
                  <p className="mb-3 text-[11px] font-extrabold uppercase tracking-wider text-[#6B7280]">
                    Terlaris Minggu Ini
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    {PRODUCTS.filter((p) =>
                      hoveredMenu === "/anjing"
                        ? p.petType === "anjing"
                        : hoveredMenu === "/kucing"
                        ? p.petType === "kucing"
                        : p.category === "Kesehatan" || p.category === "Grooming"
                    )
                      .slice(0, 2)
                      .map((prod) => (
                        <Link
                          key={prod.id}
                          href={`/produk/${prod.slug}`}
                          onClick={() => setHoveredMenu(null)}
                          className="flex items-center gap-3 rounded-xl border border-[#E5E7EB] p-2.5 hover:border-[#1250B5] hover:bg-[#F8FAFC] transition"
                        >
                          <img
                            src={prod.image}
                            alt={prod.name}
                            className="size-14 shrink-0 rounded-lg bg-white object-contain p-1 border border-[#F3F4F6]"
                          />
                          <div className="min-w-0">
                            <p className="text-[10.5px] font-extrabold text-[#1250B5]">
                              {prod.brand}
                            </p>
                            <p className="line-clamp-2 text-[12px] font-bold leading-snug text-[#111827]">
                              {prod.name}
                            </p>
                            <p className="mt-0.5 text-[12.5px] font-extrabold text-[#FF6B00]">
                              {formatRupiah(prod.variants[0].price)}
                            </p>
                          </div>
                        </Link>
                      ))}
                  </div>
                </div>

                <div className="col-span-3 flex flex-col justify-between rounded-2xl bg-gradient-to-br from-[#FFF1E6] to-[#FFE4CC] p-4 border border-[#FF6B00]/20">
                  <div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#FF6B00] px-2.5 py-0.5 text-[10px] font-extrabold text-white">
                      <Sparkles className="size-3" />
                      TES 30 DETIK
                    </span>
                    <p className="mt-2 text-[14px] font-extrabold leading-snug text-[#0A1D42]">
                      Bingung Pilih Formula yang Paling Cocok?
                    </p>
                    <p className="mt-1 text-[11.5px] text-[#4B5563]">
                      Jawab 3 langkah singkat untuk rekomendasi personal anabulmu.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setHoveredMenu(null);
                      setFoodFinderOpen(true);
                    }}
                    className="mt-3 w-full rounded-full bg-[#0A1D42] py-2 text-[12px] font-extrabold text-white hover:bg-[#1250B5] transition"
                  >
                    Mulai Tes 30 Detik →
                  </button>
                </div>
              </div>
            </div>
          )}
        </nav>

        {/* Mobile Slide-Out Hamburger Drawer */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            <div
              className="fixed inset-0 bg-[#0A1D42]/60 backdrop-blur-xs"
              onClick={() => setMobileMenuOpen(false)}
            />
            <div className="relative z-10 flex w-[84%] max-w-[330px] flex-col bg-white shadow-2xl">
              <div className="flex items-center justify-between bg-[#1250B5] px-5 py-4 text-white">
                <div className="flex items-center gap-2">
                  <Sparkles className="size-5 text-[#FF8A3D]" />
                  <span className="text-[15px] font-extrabold">Menu Pawland</span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-full bg-white/10 p-1.5 text-white"
                  aria-label="Tutup menu"
                >
                  <X className="size-5" />
                </button>
              </div>

              <div className="border-b border-[#E5E7EB] bg-[#EBF3FF] px-5 py-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setLocationModalOpen(true);
                  }}
                  className="flex w-full items-center justify-between text-left"
                >
                  <div className="flex items-center gap-2">
                    <MapPin className="size-4 text-[#1250B5]" />
                    <div>
                      <p className="text-[11px] text-[#4B5563]">Kirim Instan 2 Jam:</p>
                      <p className="text-[13px] font-extrabold text-[#1250B5]">
                        {cityLabel}
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="size-4 text-[#1250B5]" />
                </button>
              </div>

              <div className="px-4 pt-4 pb-2 space-y-2.5">
                <Link
                  href="/layanan"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex w-full items-center justify-between gap-3 rounded-2xl p-3.5 text-left text-white shadow-md transition ${
                    isLayananActive
                      ? "bg-[#0A1D42] ring-2 ring-[#FF6B00]"
                      : "bg-gradient-to-r from-[#0A1D42] to-[#1250B5]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#FF6B00] text-white shadow-xs">
                      <Stethoscope className="size-5" />
                    </span>
                    <div>
                      <span className="inline-block rounded-full bg-white/15 px-2 py-0.5 text-[9.5px] font-extrabold uppercase tracking-wider text-[#FFD3B0]">
                        {isLayananActive ? "Sedang Dibuka" : "Layanan Khusus"}
                      </span>
                      <p className="mt-0.5 text-[13.5px] font-extrabold leading-tight">
                        Booking Grooming &amp; Dokter
                      </p>
                      <p className="text-[11px] text-white/80">
                        Home Service &amp; Konsultasi Vet
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="size-4 shrink-0 text-white/80" />
                </Link>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setPetProfileModalOpen(true);
                    }}
                    className="flex items-center justify-center gap-1.5 rounded-xl border border-[#1250B5]/20 bg-[#EBF3FF] py-2.5 text-[11.5px] font-extrabold text-[#1250B5]"
                  >
                    <PawPrint className="size-3.5" />
                    <span>{activePet ? `🐾 ${activePet.name}` : "Profil Anabul"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setFoodFinderOpen(true);
                    }}
                    className="flex items-center justify-center gap-1.5 rounded-xl border border-[#FF6B00]/25 bg-[#FFF1E6] py-2.5 text-[11.5px] font-extrabold text-[#CC4B00]"
                  >
                    <Sparkles className="size-3.5" />
                    <span>Tes 30 Detik</span>
                  </button>
                </div>

                <Link
                  href="/lacak-pesanan"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex w-full items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-[12px] font-extrabold text-emerald-800"
                >
                  <span className="flex items-center gap-2">
                    <Package className="size-4 text-emerald-600" />
                    <span>Pesanan Saya &amp; Cek Pengiriman</span>
                  </span>
                  {activeOrdersCount > 0 && (
                    <span className="rounded-full bg-emerald-600 px-2 py-0.5 text-[10.5px] text-white">
                      {activeOrdersCount} aktif
                    </span>
                  )}
                </Link>
              </div>

              <div className="flex-1 divide-y divide-[#F3F4F6] overflow-y-auto px-3 py-2">
                {NAV_ITEMS.map((item) => {
                  const isActive =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname === item.href ||
                        pathname.startsWith(`${item.href}/`);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center justify-between rounded-xl px-3 py-3 text-[13px] font-extrabold transition ${
                        isActive
                          ? "border-l-4 border-[#FF6B00] bg-[#EBF3FF] text-[#1250B5]"
                          : "text-[#111827] hover:bg-gray-50"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronRight
                        className={`size-4 ${
                          isActive ? "text-[#FF6B00]" : "text-[#9CA3AF]"
                        }`}
                      />
                    </Link>
                  );
                })}
              </div>

              <div className="border-t border-[#E5E7EB] p-4">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setPawClubModalOpen(true);
                  }}
                  className="w-full rounded-full bg-[#FF6B00] py-2.5 text-[13px] font-extrabold text-white shadow hover:bg-[#D94E00]"
                >
                  {mounted && pawClubJoined
                    ? "Member PawClub Aktif (Cashback 3%)"
                    : "Gabung PawClub Gratis (Cashback 3%)"}
                </button>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
