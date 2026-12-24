"use client";

import React from "react";
import Link from "next/link";
import { PRODUCTS, VALUE_TIERS } from "@/data/home-data";

export function LitterHygieneBanner() {
  const hygieneItems = [
    PRODUCTS.find((p) => p.id === "pawland-fresh-wipes")!,
    PRODUCTS.find((p) => p.id === "virbac-epiotic")!,
    PRODUCTS.find((p) => p.id === "malaseb-shampoo")!,
  ];

  return (
    <section className="mx-auto w-full max-w-[1440px] px-3.5 sm:px-6 pt-8 sm:pt-13">
      {/* 09 Litter & Hygiene Banner */}
      <div className="relative flex flex-col lg:flex-row items-center justify-between gap-4 sm:gap-6 overflow-hidden rounded-[12px] bg-[#1250B5] px-4 py-5 sm:px-12 sm:py-7 lg:px-14 lg:h-[188px] shadow-sm">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-36 hidden lg:block size-[500px] rounded-full bg-[#FF6B00]"
        />

        <div className="relative z-10 flex w-full lg:w-auto items-center justify-between gap-3 lg:block max-w-xl text-left text-white">
          <div>
            <h2 className="text-[18px] sm:text-[30px] font-extrabold leading-tight tracking-tight">
              Pasir &amp; Perawatan Higienis
            </h2>
            <p className="mt-1 text-[12px] sm:text-[15px] font-medium text-white/90">
              Bebas bau, minim debu &amp; ramah kulit sensitif. Mulai Rp 35rb!
            </p>
          </div>
          <Link
            href="/kesehatan"
            className="shrink-0 lg:mt-4 inline-flex items-center justify-center rounded-full bg-white px-4 sm:px-6 py-2 text-[12px] sm:text-[13px] font-extrabold text-[#1250B5] shadow-xs transition hover:scale-[1.03] hover:bg-[#EBF3FF]"
          >
            Cek Promo
          </Link>
        </div>

        <div className="relative z-10 grid w-full sm:w-auto grid-cols-3 gap-2.5 sm:gap-3.5">
          <Link
            href="/kesehatan"
            className="group flex h-[96px] sm:h-[142px] sm:w-[122px] items-center justify-center rounded-[10px] bg-white p-2 sm:p-2.5 shadow-md transition hover:-translate-y-1"
            aria-label="Lihat Pasir Tofu Higienis"
          >
            <img
              src="/images/prod-cat-litter.svg"
              alt="Pasir Tofu & Bak Pasir"
              className="max-h-full w-auto object-contain transition group-hover:scale-105"
            />
          </Link>
          {hygieneItems.slice(1, 3).map((item) => (
            <Link
              key={item.id}
              href={`/produk/${item.slug}`}
              className="group flex h-[96px] sm:h-[142px] sm:w-[122px] items-center justify-center rounded-[10px] bg-white p-2 sm:p-2.5 shadow-md transition hover:-translate-y-1"
              aria-label={`Lihat ${item.name}`}
            >
              <img
                src={item.image}
                alt={item.name}
                className="max-h-full w-auto object-contain transition group-hover:scale-105"
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SmartValueAndJuniorSection() {
  return (
    <div className="mx-auto w-full max-w-[1440px] px-3.5 sm:px-6">
      {/* 11 Smart Value Picks ("Pilihan Hemat Cerdas") — 2x2 on ALL phones! */}
      <section className="pt-8 sm:pt-14">
        <h2 className="mb-4 sm:mb-7 text-left sm:text-center text-[18px] sm:text-[26px] font-extrabold tracking-tight text-[#111827]">
          Pilihan Hemat Cerdas
        </h2>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
          {VALUE_TIERS.map((tier) => (
            <Link
              key={tier.id}
              href={`/promo?maxPrice=${tier.maxPrice}`}
              className="group relative flex h-[112px] sm:h-[176px] flex-col items-center justify-center overflow-hidden rounded-[12px] bg-gradient-to-br from-[#EA580C] to-[#C84300] px-3 sm:px-5 text-center text-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg focus:outline-none"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-9 -top-9 size-20 sm:size-28 rounded-full bg-[#1250B5] transition-transform duration-300 group-hover:scale-110"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-10 -left-10 size-16 sm:size-24 rounded-full bg-white/10"
              />

              <div className="relative z-10">
                <p className="text-[11px] sm:text-[14px] font-bold text-white/95">
                  {tier.topLabel}
                </p>
                <p className="mt-0.5 sm:mt-1 font-display text-[26px] xs:text-[30px] sm:text-[42px] font-extrabold leading-none tracking-tight text-white drop-shadow-2xs">
                  {tier.priceLabel}
                </p>
                <p className="mt-1 sm:mt-2.5 line-clamp-1 text-[10.5px] sm:text-[12.5px] font-medium text-white/90">
                  {tier.subtitle}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 12 Split Puppy & Kitten Banners — Sleek Horizontal Cards on Mobile & Desktop */}
      <section className="pt-5 sm:pt-11">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5 sm:gap-6">
          {/* Dunia Anak Anjing */}
          <div className="group relative flex flex-row items-center justify-between gap-3 overflow-hidden rounded-[14px] bg-[#EBF3FF] p-4 sm:px-10 sm:py-7 min-h-[148px] sm:min-h-[248px] border border-[#1250B5]/10">
            <div className="relative z-10 max-w-[220px] sm:max-w-[320px] text-left">
              <h3 className="text-[19px] sm:text-[30px] font-extrabold leading-[1.15] tracking-tight text-[#111827]">
                Dunia Anak Anjing
              </h3>
              <p className="mt-1.5 sm:mt-2.5 text-[11.5px] sm:text-[14px] leading-snug sm:leading-relaxed text-[#4B5563]">
                Nutrisi tumbuh kembang, susu, &amp; mainan gigit lembut.
              </p>
              <Link
                href="/anjing"
                className="mt-3 sm:mt-5 inline-flex items-center justify-center rounded-full bg-[#FF6B00] px-4 sm:px-6 py-1.5 sm:py-2.5 text-[11.5px] sm:text-[13px] font-extrabold text-white shadow-xs transition hover:scale-[1.03] hover:bg-[#D94E00]"
              >
                Belanja Sekarang
              </Link>
            </div>

            <div className="relative shrink-0">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-4 -top-4 sm:-right-6 sm:-top-6 size-[122px] xs:size-[140px] sm:size-[248px] rounded-full bg-[#1250B5]"
              />
              <div className="relative z-10 size-[104px] xs:size-[120px] sm:size-[214px] overflow-hidden rounded-full border-[3px] sm:border-4 border-white bg-white shadow-md sm:shadow-lg">
                <img
                  src="/images/banner-puppy.jpg"
                  alt="Dunia Anak Anjing"
                  loading="lazy"
                  className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
            </div>
          </div>

          {/* Dunia Anak Kucing */}
          <div className="group relative flex flex-row items-center justify-between gap-3 overflow-hidden rounded-[14px] bg-[#FFF1E6] p-4 sm:px-10 sm:py-7 min-h-[148px] sm:min-h-[248px] border border-[#FF6B00]/15">
            <div className="relative z-10 max-w-[220px] sm:max-w-[320px] text-left">
              <h3 className="text-[19px] sm:text-[30px] font-extrabold leading-[1.15] tracking-tight text-[#111827]">
                Dunia Anak Kucing
              </h3>
              <p className="mt-1.5 sm:mt-2.5 text-[11.5px] sm:text-[14px] leading-snug sm:leading-relaxed text-[#4B5563]">
                Formula lembut bulu berkilau &amp; camilan favorit si kecil.
              </p>
              <Link
                href="/kucing"
                className="mt-3 sm:mt-5 inline-flex items-center justify-center rounded-full bg-[#1250B5] px-4 sm:px-6 py-1.5 sm:py-2.5 text-[11.5px] sm:text-[13px] font-extrabold text-white shadow-xs transition hover:scale-[1.03] hover:bg-[#0C3B8A]"
              >
                Belanja Sekarang
              </Link>
            </div>

            <div className="relative shrink-0">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-4 -top-4 sm:-right-6 sm:-top-6 size-[122px] xs:size-[140px] sm:size-[248px] rounded-full bg-[#FF6B00]"
              />
              <div className="relative z-10 size-[104px] xs:size-[120px] sm:size-[214px] overflow-hidden rounded-full border-[3px] sm:border-4 border-white bg-[#FFF7ED] shadow-md sm:shadow-lg">
                <img
                  src="/images/banner-kitten.svg"
                  alt="Dunia Anak Kucing"
                  loading="lazy"
                  className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
