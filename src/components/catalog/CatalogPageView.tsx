"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  ChevronRight,
  PawPrint,
  RotateCcw,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Stethoscope,
  X,
  Zap,
} from "lucide-react";
import type { ProductItem } from "@/data/home-data";
import { scoreProductForPet } from "@/lib/pet-matching";
import { formatRupiah } from "@/lib/format";
import { useHydrated } from "@/hooks/use-hydrated";
import { useShopStore } from "@/store/use-shop-store";
import ProductCard from "@/components/product/ProductCard";

export interface CatalogPageConfig {
  breadcrumbLabel: string;
  badgeLabel: string;
  title: string;
  subtitle: string;
  heroImage: string;
  heroTheme: "blue" | "orange" | "navy" | "teal";
  showPetFilter?: boolean;
  products: ProductItem[];
}

export default function CatalogPageView({ config }: { config: CatalogPageConfig }) {
  const searchParams = useSearchParams();
  const urlCat = searchParams.get("cat") ?? "Semua";

  const { pets, activePetId, setPetProfileModalOpen, setFoodFinderOpen } =
    useShopStore();
  const mounted = useHydrated();

  const [selectedCategory, setSelectedCategory] = useState<string>(urlCat);
  const [prevUrlCat, setPrevUrlCat] = useState<string>(urlCat);
  const [selectedPet, setSelectedPet] = useState<"semua" | "anjing" | "kucing">("semua");
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState<number>(1_500_000);
  const [onlyInstant, setOnlyInstant] = useState<boolean>(false);
  const [onlyForMyPet, setOnlyForMyPet] = useState<boolean>(false);
  const [localQuery, setLocalQuery] = useState<string>("");
  const [sortBy, setSortBy] = useState<
    "popular" | "price-asc" | "price-desc" | "discount"
  >("popular");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  if (urlCat !== prevUrlCat) {
    setPrevUrlCat(urlCat);
    setSelectedCategory(urlCat);
  }

  const activePet = mounted
    ? pets.find((p) => p.id === activePetId) ?? null
    : null;

  const availableCategories = useMemo(() => {
    const counts = new Map<string, number>();
    config.products.forEach((p) => {
      counts.set(p.category, (counts.get(p.category) ?? 0) + 1);
    });
    return Array.from(counts.entries());
  }, [config.products]);

  const availableBrands = useMemo(() => {
    const counts = new Map<string, number>();
    config.products.forEach((p) => {
      counts.set(p.brand, (counts.get(p.brand) ?? 0) + 1);
    });
    return Array.from(counts.entries());
  }, [config.products]);

  const toggleBrand = (brand: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  const resetFilters = () => {
    setSelectedCategory("Semua");
    setSelectedPet("semua");
    setSelectedBrands([]);
    setMaxPrice(1_500_000);
    setOnlyInstant(false);
    setOnlyForMyPet(false);
    setLocalQuery("");
    setSortBy("popular");
  };

  const filteredProducts = useMemo(() => {
    const q = localQuery.trim().toLowerCase();

    const list = config.products.filter((p) => {
      if (selectedCategory !== "Semua" && p.category !== selectedCategory) {
        return false;
      }
      if (
        config.showPetFilter &&
        selectedPet !== "semua" &&
        p.petType !== selectedPet &&
        p.petType !== "semua"
      ) {
        return false;
      }
      if (selectedBrands.length > 0 && !selectedBrands.includes(p.brand)) {
        return false;
      }
      if (p.variants[0].price > maxPrice) {
        return false;
      }
      if (onlyInstant && p.deliveryLabel !== "Kirim Instan 2 Jam") {
        return false;
      }
      if (onlyForMyPet && activePet && !scoreProductForPet(p, activePet).matched) {
        return false;
      }
      if (
        q &&
        !p.name.toLowerCase().includes(q) &&
        !p.brand.toLowerCase().includes(q) &&
        !p.category.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sortBy === "price-asc") {
      sorted.sort((a, b) => a.variants[0].price - b.variants[0].price);
    } else if (sortBy === "price-desc") {
      sorted.sort((a, b) => b.variants[0].price - a.variants[0].price);
    } else if (sortBy === "discount") {
      sorted.sort((a, b) => b.discountPercent - a.discountPercent);
    } else {
      sorted.sort((a, b) => b.reviewCount - a.reviewCount);
    }
    return sorted;
  }, [
    config.products,
    config.showPetFilter,
    selectedCategory,
    selectedPet,
    selectedBrands,
    maxPrice,
    onlyInstant,
    onlyForMyPet,
    activePet,
    localQuery,
    sortBy,
  ]);

  const activeFilterCount =
    (selectedCategory !== "Semua" ? 1 : 0) +
    (selectedPet !== "semua" ? 1 : 0) +
    selectedBrands.length +
    (maxPrice < 1_500_000 ? 1 : 0) +
    (onlyInstant ? 1 : 0) +
    (onlyForMyPet ? 1 : 0);

  const heroGradient =
    config.heroTheme === "orange"
      ? "from-[#EA580C] via-[#FF6B00] to-[#1250B5]"
      : config.heroTheme === "navy"
      ? "from-[#0A1D42] via-[#0C3B8A] to-[#1250B5]"
      : config.heroTheme === "teal"
      ? "from-[#0C3B8A] via-[#1250B5] to-[#0D9488]"
      : "from-[#1250B5] via-[#175FD4] to-[#0C3B8A]";

  const FilterControls = (
    <div className="space-y-5">
      <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-3">
        <h2 className="flex items-center gap-2 text-[15px] font-extrabold text-[#111827]">
          <SlidersHorizontal className="size-4 text-[#1250B5]" />
          <span>Filter Pilihan</span>
        </h2>
        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1 text-[12px] font-bold text-[#CC4B00] hover:underline"
          >
            <RotateCcw className="size-3.5" />
            <span>Atur Ulang</span>
          </button>
        )}
      </div>

      {/* Category Filter */}
      <div>
        <p className="mb-2.5 text-[12px] font-extrabold uppercase tracking-wider text-[#4B5563]">
          Kategori Produk
        </p>
        <div className="space-y-1.5">
          <button
            type="button"
            onClick={() => setSelectedCategory("Semua")}
            className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-[13px] font-bold transition ${
              selectedCategory === "Semua"
                ? "bg-[#EBF3FF] text-[#1250B5]"
                : "text-[#374151] hover:bg-[#F8FAFC]"
            }`}
          >
            <span>Semua Kategori</span>
            <span className="text-[11.5px] font-semibold opacity-75">
              {config.products.length}
            </span>
          </button>
          {availableCategories.map(([cat, count]) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-[13px] font-bold transition ${
                selectedCategory === cat
                  ? "bg-[#EBF3FF] text-[#1250B5]"
                  : "text-[#374151] hover:bg-[#F8FAFC]"
              }`}
            >
              <span>{cat}</span>
              <span className="text-[11.5px] font-semibold opacity-75">{count}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Pet Filter for Shared Catalogs */}
      {config.showPetFilter && (
        <div className="border-t border-[#F3F4F6] pt-4">
          <p className="mb-2.5 text-[12px] font-extrabold uppercase tracking-wider text-[#4B5563]">
            Untuk Anabul
          </p>
          <div className="grid grid-cols-3 gap-1.5">
            {(
              [
                { id: "semua", label: "Semua" },
                { id: "anjing", label: "Anjing" },
                { id: "kucing", label: "Kucing" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setSelectedPet(opt.id)}
                className={`rounded-lg py-2 text-[12px] font-extrabold transition ${
                  selectedPet === opt.id
                    ? "bg-[#1250B5] text-white shadow-xs"
                    : "border border-[#E5E7EB] bg-white text-[#4B5563] hover:border-[#1250B5]"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Price Ceiling Slider & Presets */}
      <div className="border-t border-[#F3F4F6] pt-4">
        <div className="mb-2 flex items-center justify-between">
          <p className="text-[12px] font-extrabold uppercase tracking-wider text-[#4B5563]">
            Batas Harga
          </p>
          <span className="text-[12px] font-extrabold text-[#FF6B00]">
            {maxPrice >= 1_500_000 ? "Semua" : `≤ ${formatRupiah(maxPrice)}`}
          </span>
        </div>
        <input
          type="range"
          min={25_000}
          max={1_500_000}
          step={25_000}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-[#1250B5] cursor-pointer"
        />
        <div className="mt-2 flex flex-wrap gap-1.5">
          {[50_000, 150_000, 350_000, 1_500_000].map((val) => (
            <button
              key={val}
              type="button"
              onClick={() => setMaxPrice(val)}
              className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition ${
                maxPrice === val
                  ? "bg-[#FF6B00] text-white"
                  : "bg-[#F3F4F6] text-[#4B5563] hover:bg-[#EBF3FF] hover:text-[#1250B5]"
              }`}
            >
              {val >= 1_500_000 ? "Semua" : `≤ ${val / 1000}rb`}
            </button>
          ))}
        </div>
      </div>

      {/* Delivery Filter */}
      <div className="border-t border-[#F3F4F6] pt-4">
        <label className="flex cursor-pointer items-center justify-between rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] px-3.5 py-2.5 hover:border-[#1250B5]/50">
          <span className="flex items-center gap-2 text-[12.5px] font-bold text-[#111827]">
            <Zap className="size-4 fill-[#1250B5] text-[#1250B5]" />
            <span>Kirim Instan 2 Jam</span>
          </span>
          <input
            type="checkbox"
            checked={onlyInstant}
            onChange={(e) => setOnlyInstant(e.target.checked)}
            className="size-4 accent-[#1250B5]"
          />
        </label>
      </div>

      {/* Brand Checkboxes */}
      <div className="border-t border-[#F3F4F6] pt-4">
        <p className="mb-2.5 text-[12px] font-extrabold uppercase tracking-wider text-[#4B5563]">
          Merek Pilihan Resmi
        </p>
        <div className="space-y-2 max-h-[210px] overflow-y-auto pr-1">
          {availableBrands.map(([brand, count]) => {
            const checked = selectedBrands.includes(brand);
            return (
              <label
                key={brand}
                className="flex cursor-pointer items-center justify-between text-[13px]"
              >
                <span className="flex items-center gap-2.5">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleBrand(brand)}
                    className="size-4 rounded accent-[#1250B5]"
                  />
                  <span
                    className={`font-semibold ${
                      checked ? "text-[#1250B5]" : "text-[#374151]"
                    }`}
                  >
                    {brand}
                  </span>
                </span>
                <span className="text-[11.5px] font-semibold text-[#9CA3AF]">
                  {count}
                </span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Vet Care & Food Finder Sidebar Helper Card */}
      <div className="rounded-xl bg-[#EBF3FF] p-4 border border-[#1250B5]/15 space-y-2.5">
        <div className="flex items-center gap-2 text-[#1250B5]">
          <Sparkles className="size-4 text-[#FF6B00]" />
          <p className="text-[13px] font-extrabold">Bingung Pilih Pakan?</p>
        </div>
        <p className="text-[12px] leading-relaxed text-[#4B5563]">
          Coba tes 30 detik atau konsultasi langsung ke Dokter Hewan Pawland.
        </p>
        <button
          type="button"
          onClick={() => setFoodFinderOpen(true)}
          className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#FF6B00] py-2 text-[12px] font-extrabold text-white hover:bg-[#D94E00] transition"
        >
          <Sparkles className="size-3.5" />
          <span>Tes 30 Detik Cari Pakan</span>
        </button>
        <Link
          href="/layanan?tab=vet"
          className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#1250B5] py-2 text-[12px] font-extrabold text-white hover:bg-[#0C3B8A] transition"
        >
          <Stethoscope className="size-3.5" />
          <span>Tanya Dokter Hewan</span>
        </Link>
      </div>
    </div>
  );

  return (
    <div className="mx-auto w-full max-w-[1440px] px-3.5 sm:px-6 py-4 sm:py-7">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-3 sm:mb-4 flex items-center gap-1.5 text-[12px] sm:text-[12.5px]">
        <Link href="/" className="font-semibold text-[#6B7280] hover:text-[#1250B5]">
          Beranda
        </Link>
        <ChevronRight className="size-3.5 text-[#9CA3AF]" />
        <span className="font-extrabold text-[#1250B5]">{config.breadcrumbLabel}</span>
      </nav>

      {/* Category Hero Banner */}
      <section
        className={`relative mb-4 sm:mb-7 flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-6 overflow-hidden rounded-[14px] bg-gradient-to-r ${heroGradient} px-4 py-5 sm:px-11 sm:py-8 text-white shadow-md`}
      >
        <div className="relative z-10 max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-0.5 sm:px-3.5 sm:py-1 text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider text-[#FFD3B0] backdrop-blur-xs">
            <CheckCircle2 className="size-3 sm:size-3.5" />
            {config.badgeLabel}
          </span>
          <h1 className="mt-2 sm:mt-3 text-[21px] sm:text-[34px] font-extrabold leading-tight tracking-tight">
            {config.title}
          </h1>
          <p className="mt-1.5 sm:mt-2 max-w-xl text-[12.5px] sm:text-[15px] leading-relaxed text-white/90">
            {config.subtitle}
          </p>

          <div className="mt-3 sm:mt-4 flex flex-wrap gap-2 sm:gap-2.5 text-[11px] sm:text-[12px] font-bold">
            <span className="inline-flex items-center gap-1 sm:gap-1.5 rounded-full bg-white/15 px-3 py-1 sm:px-3.5 sm:py-1.5 backdrop-blur-xs">
              <Zap className="size-3 sm:size-3.5 fill-[#FFD3B0] text-[#FFD3B0]" />
              Kirim Instan 2 Jam
            </span>
            <span className="inline-flex items-center gap-1 sm:gap-1.5 rounded-full bg-white/15 px-3 py-1 sm:px-3.5 sm:py-1.5 backdrop-blur-xs">
              <ShieldCheck className="size-3 sm:size-3.5 text-[#FFD3B0]" />
              100% Asli Bergaransi
            </span>
          </div>
        </div>

        <div className="relative z-10 hidden sm:flex size-[160px] lg:size-[180px] shrink-0 items-center justify-center overflow-hidden rounded-full border-4 border-white/30 bg-white shadow-xl">
          <img
            src={config.heroImage}
            alt={config.title}
            className="size-full object-cover"
          />
        </div>
      </section>

      {/* Mobile Instant Category Pill Strip (1-tap category filter without opening drawer!) */}
      <div className="mb-3.5 flex lg:hidden items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
        <button
          type="button"
          onClick={() => setSelectedCategory("Semua")}
          className={`shrink-0 rounded-full px-3.5 py-1.5 text-[12px] font-extrabold transition ${
            selectedCategory === "Semua"
              ? "bg-[#1250B5] text-white shadow-2xs"
              : "border border-[#E5E7EB] bg-white text-[#4B5563]"
          }`}
        >
          Semua ({config.products.length})
        </button>
        {availableCategories.map(([cat, count]) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`shrink-0 rounded-full px-3.5 py-1.5 text-[12px] font-extrabold transition ${
              selectedCategory === cat
                ? "bg-[#1250B5] text-white shadow-2xs"
                : "border border-[#E5E7EB] bg-white text-[#4B5563]"
            }`}
          >
            {cat} ({count})
          </button>
        ))}
      </div>

      {/* Main Content: Sidebar + Product Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Desktop Left Sidebar */}
        <aside className="hidden lg:block lg:col-span-3 rounded-[12px] border border-[#E5E7EB] bg-white p-5 shadow-2xs sticky top-[192px]">
          {FilterControls}
        </aside>

        {/* Right Catalog Column */}
        <div className="lg:col-span-9">
          {/* 1-Click My Pet Profile Personalization Bar */}
          <div className="mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-[12px] border border-[#1250B5]/15 bg-gradient-to-r from-[#EBF3FF] via-white to-[#FFF8F2] px-4 py-3">
            {activePet ? (
              <>
                <div className="flex items-center gap-2.5">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white text-[18px] shadow-2xs">
                    {activePet.species === "kucing" ? "🐱" : "🐶"}
                  </span>
                  <div>
                    <p className="text-[13px] font-extrabold text-[#111827]">
                      Profil Aktif: {activePet.name} ({activePet.breed} •{" "}
                      {activePet.weightKg} kg)
                    </p>
                    <p className="text-[11.5px] text-[#4B5563]">
                      Aktifkan filter 1-klik untuk menampilkan produk paling cocok
                      untuk {activePet.name}.
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setOnlyForMyPet((prev) => !prev)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[12px] font-extrabold transition ${
                      onlyForMyPet
                        ? "bg-emerald-600 text-white shadow-sm"
                        : "bg-[#1250B5] text-white hover:bg-[#0C3B8A]"
                    }`}
                  >
                    <PawPrint className="size-3.5" />
                    <span>
                      {onlyForMyPet
                        ? `✓ Khusus ${activePet.name}`
                        : `Cocok untuk ${activePet.name}`}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPetProfileModalOpen(true)}
                    className="rounded-full border border-[#E5E7EB] bg-white px-3 py-2 text-[11.5px] font-bold text-[#4B5563] hover:text-[#1250B5]"
                  >
                    Ubah
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="flex items-center gap-2.5">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#1250B5] text-white">
                    <PawPrint className="size-4.5" />
                  </span>
                  <p className="text-[12.5px] font-bold text-[#111827]">
                    Punya anabul? Buat{" "}
                    <span className="text-[#1250B5]">Profil Anabul</span> untuk
                    filter 1-klik sesuai ras, umur, &amp; keluhannya!
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setPetProfileModalOpen(true)}
                    className="rounded-full bg-[#1250B5] px-4 py-1.5 text-[12px] font-extrabold text-white hover:bg-[#0C3B8A] transition"
                  >
                    + Buat Profil
                  </button>
                  <button
                    type="button"
                    onClick={() => setFoodFinderOpen(true)}
                    className="rounded-full bg-[#FF6B00] px-4 py-1.5 text-[12px] font-extrabold text-white hover:bg-[#D94E00] transition"
                  >
                    Tes 30 Detik
                  </button>
                </div>
              </>
            )}
          </div>

          {/* Toolbar: Search, Mobile Filter Trigger, Result Count & Sort */}
          <div className="mb-5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 rounded-[12px] border border-[#E5E7EB] bg-[#F8FAFC] px-4 py-3">
            <div className="flex items-center gap-2.5 flex-1">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(true)}
                className="inline-flex lg:hidden items-center gap-1.5 rounded-full bg-[#1250B5] px-4 py-2 text-[12px] font-extrabold text-white"
              >
                <SlidersHorizontal className="size-3.5" />
                <span>Filter {activeFilterCount > 0 ? `(${activeFilterCount})` : ""}</span>
              </button>

              <div className="relative flex-1 max-w-xs">
                <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#9CA3AF]" />
                <input
                  type="text"
                  value={localQuery}
                  onChange={(e) => setLocalQuery(e.target.value)}
                  placeholder={`Cari di ${config.breadcrumbLabel}...`}
                  className="w-full rounded-full border border-[#E5E7EB] bg-white py-1.5 pl-9 pr-3 text-[13px] focus:border-[#1250B5] focus:outline-none"
                />
              </div>

              <span className="hidden md:inline text-[12.5px] font-semibold text-[#6B7280]">
                Menampilkan <strong className="text-[#111827]">{filteredProducts.length}</strong>{" "}
                produk
              </span>
            </div>

            <div className="flex items-center gap-2">
              <label
                htmlFor="catalog-sort"
                className="text-[12px] font-bold text-[#6B7280] shrink-0"
              >
                Urutkan:
              </label>
              <select
                id="catalog-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="rounded-full border border-[#E5E7EB] bg-white px-3.5 py-1.5 text-[12.5px] font-bold text-[#111827] focus:border-[#1250B5] focus:outline-none"
              >
                <option value="popular">Paling Populer</option>
                <option value="discount">Diskon Terbesar</option>
                <option value="price-asc">Harga Terendah</option>
                <option value="price-desc">Harga Tertinggi</option>
              </select>
            </div>
          </div>

          {/* Removable Active Filter Chips */}
          {(activeFilterCount > 0 || localQuery.trim().length > 0) && (
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <span className="text-[11.5px] font-bold text-[#6B7280]">
                Filter aktif:
              </span>

              {onlyForMyPet && activePet && (
                <button
                  type="button"
                  onClick={() => setOnlyForMyPet(false)}
                  className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-[11.5px] font-extrabold text-emerald-800 hover:bg-emerald-200 transition"
                >
                  <span>🐾 Khusus {activePet.name}</span>
                  <X className="size-3" />
                </button>
              )}

              {selectedCategory !== "Semua" && (
                <button
                  type="button"
                  onClick={() => setSelectedCategory("Semua")}
                  className="inline-flex items-center gap-1 rounded-full bg-[#EBF3FF] px-3 py-1 text-[11.5px] font-extrabold text-[#1250B5] hover:bg-[#DBEAFE] transition"
                >
                  <span>{selectedCategory}</span>
                  <X className="size-3" />
                </button>
              )}

              {selectedPet !== "semua" && (
                <button
                  type="button"
                  onClick={() => setSelectedPet("semua")}
                  className="inline-flex items-center gap-1 rounded-full bg-[#EBF3FF] px-3 py-1 text-[11.5px] font-extrabold text-[#1250B5] hover:bg-[#DBEAFE] transition"
                >
                  <span>Untuk {selectedPet === "anjing" ? "Anjing" : "Kucing"}</span>
                  <X className="size-3" />
                </button>
              )}

              {maxPrice < 1_500_000 && (
                <button
                  type="button"
                  onClick={() => setMaxPrice(1_500_000)}
                  className="inline-flex items-center gap-1 rounded-full bg-[#FFF1E6] px-3 py-1 text-[11.5px] font-extrabold text-[#CC4B00] hover:bg-[#FFE4CC] transition"
                >
                  <span>≤ {formatRupiah(maxPrice)}</span>
                  <X className="size-3" />
                </button>
              )}

              {onlyInstant && (
                <button
                  type="button"
                  onClick={() => setOnlyInstant(false)}
                  className="inline-flex items-center gap-1 rounded-full bg-[#EBF3FF] px-3 py-1 text-[11.5px] font-extrabold text-[#1250B5] hover:bg-[#DBEAFE] transition"
                >
                  <span>⚡ Instan 2 Jam</span>
                  <X className="size-3" />
                </button>
              )}

              {selectedBrands.map((brand) => (
                <button
                  key={brand}
                  type="button"
                  onClick={() => toggleBrand(brand)}
                  className="inline-flex items-center gap-1 rounded-full bg-[#0A1D42] px-3 py-1 text-[11.5px] font-extrabold text-white hover:bg-[#1250B5] transition"
                >
                  <span>{brand}</span>
                  <X className="size-3" />
                </button>
              ))}

              {localQuery.trim() && (
                <button
                  type="button"
                  onClick={() => setLocalQuery("")}
                  className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-3 py-1 text-[11.5px] font-bold text-[#374151] hover:bg-gray-200 transition"
                >
                  <span>&ldquo;{localQuery.trim()}&rdquo;</span>
                  <X className="size-3" />
                </button>
              )}

              <button
                type="button"
                onClick={resetFilters}
                className="ml-1 text-[11.5px] font-extrabold text-[#CC4B00] hover:underline"
              >
                Hapus Semua
              </button>
            </div>
          )}

          {/* Product Grid */}
          {filteredProducts.length === 0 ? (
            <div className="rounded-[14px] border border-[#E5E7EB] bg-white py-16 px-6 text-center">
              <p className="text-[17px] font-extrabold text-[#111827]">
                Tidak ada produk yang cocok dengan filter ini
              </p>
              <p className="mt-1.5 text-[13.5px] text-[#6B7280]">
                Coba longgarkan batas harga atau reset filter untuk melihat semua
                produk {config.breadcrumbLabel}.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#FF6B00] px-6 py-2.5 text-[13px] font-extrabold text-white shadow hover:bg-[#D94E00]"
              >
                <RotateCcw className="size-4" />
                <span>Reset Semua Filter</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-2.5 sm:gap-4">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            onClick={() => setMobileFiltersOpen(false)}
            className="fixed inset-0 bg-[#0A1D42]/60 backdrop-blur-xs"
          />
          <div className="relative z-10 flex h-full w-[86%] max-w-[340px] flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between bg-[#1250B5] px-5 py-4 text-white">
              <span className="text-[15px] font-extrabold">Filter Katalog</span>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="rounded-full bg-white/10 p-1.5"
              >
                <X className="size-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5">{FilterControls}</div>
            <div className="border-t border-[#E5E7EB] p-4">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="w-full rounded-full bg-[#FF6B00] py-2.5 text-[13.5px] font-extrabold text-white"
              >
                Tampilkan {filteredProducts.length} Produk
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
