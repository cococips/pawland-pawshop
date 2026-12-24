"use client";

import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { FEATURED_CATEGORIES, OFFICIAL_BRANDS } from "@/data/home-data";

export function OfficialBrandsSection() {
  return (
    <section
      id="brand-resmi"
      className="mx-auto w-full max-w-[1440px] px-3.5 sm:px-6 pt-8 sm:pt-14"
    >
      {/* 13 Top Brands Circles ("Brand Resmi Pilihan") */}
      <div className="mb-4 sm:mb-8 flex items-center justify-between sm:justify-center">
        <h2 className="text-[18px] sm:text-[26px] font-extrabold tracking-tight text-[#111827] sm:text-center">
          Brand Resmi Pilihan
        </h2>
        <span className="inline-flex sm:hidden items-center gap-0.5 rounded-full bg-[#EBF3FF] px-2.5 py-1 text-[10.5px] font-extrabold text-[#1250B5]">
          <span>Geser</span>
          <ChevronRight className="size-3" />
        </span>
      </div>

      {/* Mobile: 2-row horizontal swipe rail with 4th-column peek; Tablet/Desktop: 4-col / 6-col grid */}
      <div className="mx-auto grid max-w-[1188px] grid-flow-col grid-rows-2 auto-cols-[26.5%] overflow-x-auto no-scrollbar snap-x snap-mandatory gap-2.5 pb-1 sm:grid-flow-row sm:grid-rows-none sm:auto-cols-auto sm:overflow-visible sm:grid-cols-4 lg:grid-cols-6 sm:gap-7">
        {OFFICIAL_BRANDS.map((brand) => (
          <Link
            key={brand.name}
            href={`/brand?brand=${encodeURIComponent(brand.name)}`}
            className="group snap-start flex size-[76px] xs:size-[88px] sm:size-auto sm:aspect-square sm:w-full sm:max-w-[164px] mx-auto flex-col items-center justify-center rounded-full border-[1.5px] border-[#1250B5] bg-white p-2 sm:p-3 text-center shadow-2xs transition-all duration-200 hover:-translate-y-1 hover:border-[#FF6B00] hover:bg-[#F8FAFC] hover:shadow-md focus:outline-none"
          >
            <span
              className={`text-[10.5px] xs:text-[11.5px] sm:text-[15.5px] font-extrabold leading-tight tracking-wide ${
                brand.accent === "orange" ? "text-[#CC4B00]" : "text-[#1250B5]"
              }`}
            >
              {brand.name}
            </span>
            <span className="mt-1 hidden sm:block text-[10px] font-semibold text-[#6B7280] opacity-80 group-hover:opacity-100">
              100% Original
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function FeaturedCategoriesSection() {
  const getCategoryHref = (filter: string) => {
    if (filter === "Snack & Treats") return "/anjing?cat=Snack%20%26%20Treats";
    if (filter === "Pasir & Higienis") return "/kucing";
    return "/kesehatan";
  };

  return (
    <section
      id="kategori-unggulan"
      className="mx-auto w-full max-w-[1440px] px-3.5 sm:px-6 pt-8 sm:pt-14"
    >
      {/* 15 Featured Categories ("Kategori Unggulan") */}
      <h2 className="mb-4 sm:mb-7 text-left sm:text-center text-[18px] sm:text-[26px] font-extrabold tracking-tight text-[#111827]">
        Kategori Unggulan
      </h2>

      {/* Mobile: Compact 3x2 grid showing all 6 categories cleanly; Desktop: 6-col */}
      <div className="grid grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-4">
        {FEATURED_CATEGORIES.map((cat) => (
          <Link
            key={cat.title}
            href={getCategoryHref(cat.filter)}
            className="group flex h-[156px] sm:h-[248px] flex-col justify-between rounded-[10px] sm:rounded-[12px] bg-[#1250B5] p-2.5 sm:p-4 text-center text-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:bg-[#0C3B8A] hover:shadow-lg focus:outline-none"
          >
            <div className="flex min-h-[34px] sm:min-h-[44px] items-center justify-center px-0.5">
              <h3 className="text-[12px] sm:text-[17px] font-extrabold leading-tight sm:leading-snug">
                {cat.title}
              </h3>
            </div>

            <div className="flex h-[96px] sm:h-[152px] w-full items-center justify-center overflow-hidden rounded-[8px] sm:rounded-[10px] bg-white p-2 sm:p-3 shadow-inner">
              <img
                src={cat.image}
                alt={cat.title}
                loading="lazy"
                className="max-h-[76px] sm:max-h-[118px] w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
