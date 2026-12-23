"use client";

import React from "react";
import Link from "next/link";
import { FEATURED_CATEGORIES, OFFICIAL_BRANDS } from "@/data/home-data";

export function OfficialBrandsSection() {
  return (
    <section
      id="brand-resmi"
      className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 pt-11 sm:pt-14"
    >
      {/* 13 Top Brands Circles ("Brand Resmi Pilihan") */}
      <h2 className="mb-8 text-center text-[21px] sm:text-[26px] font-extrabold tracking-tight text-[#111827]">
        Brand Resmi Pilihan
      </h2>

      <div className="mx-auto grid max-w-[1188px] grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-7">
        {OFFICIAL_BRANDS.map((brand) => (
          <Link
            key={brand.name}
            href={`/brand?brand=${encodeURIComponent(brand.name)}`}
            className="group flex aspect-square w-full max-w-[164px] mx-auto flex-col items-center justify-center rounded-full border-[1.5px] border-[#1250B5] bg-white p-3 text-center shadow-2xs transition-all duration-200 hover:-translate-y-1 hover:border-[#FF6B00] hover:bg-[#F8FAFC] hover:shadow-md focus:outline-none"
          >
            <span
              className={`text-[13px] sm:text-[15.5px] font-extrabold leading-tight tracking-wide ${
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
      className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 pt-11 sm:pt-14"
    >
      {/* 15 Featured Categories ("Kategori Unggulan") */}
      <h2 className="mb-7 text-center text-[21px] sm:text-[26px] font-extrabold tracking-tight text-[#111827]">
        Kategori Unggulan
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-4">
        {FEATURED_CATEGORIES.map((cat) => (
          <Link
            key={cat.title}
            href={getCategoryHref(cat.filter)}
            className="group flex h-[226px] sm:h-[248px] flex-col justify-between rounded-[12px] bg-[#1250B5] p-3.5 sm:p-4 text-center text-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:bg-[#0C3B8A] hover:shadow-lg focus:outline-none"
          >
            <div className="flex min-h-[44px] items-center justify-center px-1">
              <h3 className="text-[15px] sm:text-[17px] font-extrabold leading-snug">
                {cat.title}
              </h3>
            </div>

            <div className="flex h-[142px] sm:h-[152px] w-full items-center justify-center overflow-hidden rounded-[10px] bg-white p-3 shadow-inner">
              <img
                src={cat.image}
                alt={cat.title}
                loading="lazy"
                className="max-h-[118px] w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
