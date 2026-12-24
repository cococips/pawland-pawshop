"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, ChevronRight, Search, ShieldCheck } from "lucide-react";
import { OFFICIAL_BRANDS, PRODUCTS } from "@/data/home-data";
import ProductCard from "@/components/product/ProductCard";

export default function BrandDirectoryView() {
  const searchParams = useSearchParams();
  const urlBrand = searchParams.get("brand") ?? "ALL";

  const [selectedBrand, setSelectedBrand] = useState<string>(urlBrand);
  const [prevUrlBrand, setPrevUrlBrand] = useState<string>(urlBrand);
  const [brandQuery, setBrandQuery] = useState("");

  if (urlBrand !== prevUrlBrand) {
    setPrevUrlBrand(urlBrand);
    setSelectedBrand(urlBrand);
  }

  const visibleBrands = useMemo(() => {
    const q = brandQuery.trim().toLowerCase();
    if (!q) return OFFICIAL_BRANDS;
    return OFFICIAL_BRANDS.filter(
      (b) =>
        b.name.toLowerCase().includes(q) || b.tagline.toLowerCase().includes(q)
    );
  }, [brandQuery]);

  const filteredProducts = useMemo(() => {
    if (selectedBrand === "ALL") return PRODUCTS;
    const exact = PRODUCTS.filter(
      (p) => p.brand.toLowerCase() === selectedBrand.toLowerCase()
    );
    return exact;
  }, [selectedBrand]);

  return (
    <div className="mx-auto w-full max-w-[1440px] px-3.5 sm:px-6 py-4 sm:py-7">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-3 sm:mb-4 flex items-center gap-1.5 text-[12px] sm:text-[12.5px]">
        <Link href="/" className="font-semibold text-[#6B7280] hover:text-[#1250B5]">
          Beranda
        </Link>
        <ChevronRight className="size-3.5 text-[#9CA3AF]" />
        <span className="font-extrabold text-[#1250B5]">Brand Resmi</span>
      </nav>

      {/* Hero Strip */}
      <section className="mb-5 sm:mb-8 rounded-[14px] bg-gradient-to-r from-[#0A1D42] via-[#1250B5] to-[#1E63D4] px-4 py-5 sm:px-12 sm:py-8 text-white shadow-md">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 sm:gap-6">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FF6B00] px-3 py-0.5 sm:px-3.5 sm:py-1 text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider">
              <ShieldCheck className="size-3 sm:size-3.5" />
              DISTRIBUTOR RESMI BERSERTIFIKASI
            </span>
            <h1 className="mt-2 sm:mt-3 text-[21px] sm:text-[34px] font-extrabold leading-tight">
              Direktori Mitra Brand Resmi Pawland
            </h1>
            <p className="mt-1.5 sm:mt-2 text-[12.5px] sm:text-[15px] text-white/85">
              Semua produk pakan, vitamin, dan perawatan di Pawland 100% original,
              segel pabrik utuh, dan masa kedaluwarsa panjang.
            </p>
          </div>

          <div className="relative w-full lg:w-[340px]">
            <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-[#6B7280]" />
            <input
              type="text"
              value={brandQuery}
              onChange={(e) => setBrandQuery(e.target.value)}
              placeholder="Cari nama brand (Royal Canin, Virbac...)"
              className="w-full rounded-full bg-white py-2.5 sm:py-3 pl-10 sm:pl-11 pr-4 text-[13px] sm:text-[13.5px] text-[#111827] shadow-md focus:outline-none focus:ring-2 focus:ring-[#FF6B00]"
            />
          </div>
        </div>
      </section>

      {/* Brand Selector Grid */}
      <section className="mb-7 sm:mb-10">
        <div className="mb-3 sm:mb-4 flex items-center justify-between">
          <h2 className="text-[17px] sm:text-[21px] font-extrabold text-[#111827]">
            Pilih Brand Favorit Anabul
          </h2>
          {selectedBrand !== "ALL" && (
            <button
              type="button"
              onClick={() => setSelectedBrand("ALL")}
              className="text-[12px] sm:text-[12.5px] font-extrabold text-[#FF6B00] hover:underline"
            >
              Semua Brand
            </button>
          )}
        </div>

        <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => setSelectedBrand("ALL")}
            className={`flex flex-col items-center justify-center rounded-[10px] sm:rounded-[12px] border p-2.5 sm:p-4 text-center transition ${
              selectedBrand === "ALL"
                ? "border-[#FF6B00] bg-[#FFF1E6] ring-2 ring-[#FF6B00]/25"
                : "border-[#E5E7EB] bg-white hover:border-[#1250B5]"
            }`}
          >
            <span className="text-[11.5px] sm:text-[14px] font-extrabold text-[#1250B5]">
              SEMUA BRAND
            </span>
            <span className="mt-0.5 sm:mt-1 text-[10px] sm:text-[11px] font-semibold text-[#6B7280]">
              {PRODUCTS.length} Produk
            </span>
          </button>

          {visibleBrands.map((brand) => {
            const isSelected =
              selectedBrand.toLowerCase() === brand.name.toLowerCase();
            return (
              <button
                key={brand.name}
                type="button"
                onClick={() => setSelectedBrand(brand.name)}
                className={`group flex flex-col items-center justify-center rounded-[10px] sm:rounded-[12px] border p-2.5 sm:p-4 text-center transition ${
                  isSelected
                    ? "border-[#1250B5] bg-[#EBF3FF] ring-2 ring-[#1250B5]/25"
                    : "border-[#E5E7EB] bg-white hover:border-[#1250B5]"
                }`}
              >
                <span
                  className={`text-[11.5px] sm:text-[14px] font-extrabold leading-tight ${
                    brand.accent === "orange" ? "text-[#CC4B00]" : "text-[#1250B5]"
                  }`}
                >
                  {brand.name}
                </span>
                <span className="mt-1 hidden sm:block line-clamp-1 text-[10.5px] font-semibold text-[#6B7280]">
                  {brand.tagline}
                </span>
                {isSelected && (
                  <span className="mt-1 inline-flex items-center gap-0.5 text-[9.5px] sm:text-[10px] font-extrabold text-[#1250B5]">
                    <CheckCircle2 className="size-3" /> Terpilih
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Filtered Products */}
      <section>
        <div className="mb-5 flex items-center justify-between border-b border-[#E5E7EB] pb-3">
          <h2 className="text-[18px] sm:text-[22px] font-extrabold text-[#111827]">
            {selectedBrand === "ALL"
              ? "Semua Katalog Brand Resmi"
              : `Produk Resmi ${selectedBrand}`}
          </h2>
          <span className="text-[13px] font-bold text-[#6B7280]">
            {filteredProducts.length} produk tersedia
          </span>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="rounded-[14px] border border-[#E5E7EB] bg-[#F8FAFC] p-12 text-center">
            <p className="text-[16px] font-extrabold text-[#111827]">
              Stok online untuk {selectedBrand} sedang disiapkan gudang kami
            </p>
            <p className="mt-1 text-[13px] text-[#6B7280]">
              Sementara itu, lihat seluruh katalog resmi dari mitra brand lainnya.
            </p>
            <button
              type="button"
              onClick={() => setSelectedBrand("ALL")}
              className="mt-4 rounded-full bg-[#1250B5] px-6 py-2.5 text-[13px] font-extrabold text-white"
            >
              Lihat Semua Brand
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6 gap-2.5 sm:gap-4">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
