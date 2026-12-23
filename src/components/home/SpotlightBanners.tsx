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
    <section className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 pt-11 sm:pt-13">
      {/* 09 Litter & Hygiene Banner */}
      <div className="relative flex flex-col lg:flex-row items-center justify-between gap-6 overflow-hidden rounded-[12px] bg-[#1250B5] px-6 py-7 sm:px-12 lg:px-14 lg:h-[188px] shadow-sm">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-36 hidden lg:block size-[500px] rounded-full bg-[#FF6B00]"
        />

        <div className="relative z-10 max-w-xl text-center lg:text-left text-white">
          <h2 className="text-[23px] sm:text-[30px] font-extrabold leading-tight tracking-tight">
            Pasir &amp; Perawatan Higienis
          </h2>
          <p className="mt-1.5 text-[13.5px] sm:text-[15px] font-medium text-white/90">
            Bebas bau, minim debu, &amp; ramah kulit sensitif anabul. Mulai Rp 35.000!
          </p>
          <Link
            href="/kesehatan"
            className="mt-4 inline-flex items-center justify-center rounded-full bg-white px-6 py-2 text-[13px] font-extrabold text-[#1250B5] shadow-xs transition hover:scale-[1.03] hover:bg-[#EBF3FF]"
          >
            Cek Promo
          </Link>
        </div>

        <div className="relative z-10 grid grid-cols-3 gap-3 sm:gap-3.5">
          <Link
            href="/kesehatan"
            className="group flex h-[126px] w-[98px] sm:h-[142px] sm:w-[122px] items-center justify-center rounded-[10px] bg-white p-2.5 shadow-md transition hover:-translate-y-1"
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
              className="group flex h-[126px] w-[98px] sm:h-[142px] sm:w-[122px] items-center justify-center rounded-[10px] bg-white p-2.5 shadow-md transition hover:-translate-y-1"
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
    <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6">
      {/* 11 Smart Value Picks ("Pilihan Hemat Cerdas") */}
      <section className="pt-11 sm:pt-14">
        <h2 className="mb-7 text-center text-[21px] sm:text-[26px] font-extrabold tracking-tight text-[#111827]">
          Pilihan Hemat Cerdas
        </h2>

        <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-4">
          {VALUE_TIERS.map((tier) => (
            <Link
              key={tier.id}
              href={`/promo?maxPrice=${tier.maxPrice}`}
              className="group relative flex h-[164px] sm:h-[176px] flex-col items-center justify-center overflow-hidden rounded-[12px] bg-gradient-to-br from-[#EA580C] to-[#C84300] px-5 text-center text-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg focus:outline-none"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-11 -top-11 size-28 rounded-full bg-[#1250B5] transition-transform duration-300 group-hover:scale-110"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-12 -left-12 size-24 rounded-full bg-white/10"
              />

              <div className="relative z-10">
                <p className="text-[13px] sm:text-[14px] font-bold text-white/95">
                  {tier.topLabel}
                </p>
                <p className="mt-1 font-display text-[36px] sm:text-[42px] font-extrabold leading-none tracking-tight text-white drop-shadow-2xs">
                  {tier.priceLabel}
                </p>
                <p className="mt-2.5 text-[12px] sm:text-[12.5px] font-medium text-white/90">
                  {tier.subtitle}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 12 Split Puppy & Kitten Banners */}
      <section className="pt-8 sm:pt-11">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6">
          {/* Dunia Anak Anjing */}
          <div className="group relative flex flex-col sm:flex-row items-center justify-between overflow-hidden rounded-[14px] bg-[#EBF3FF] p-6 sm:px-10 sm:py-7 min-h-[248px] border border-[#1250B5]/10">
            <div className="relative z-10 max-w-[320px] text-center sm:text-left">
              <h3 className="text-[26px] sm:text-[30px] font-extrabold leading-[1.15] tracking-tight text-[#111827]">
                Dunia Anak
                <br />
                Anjing
              </h3>
              <p className="mt-2.5 text-[13.5px] sm:text-[14px] leading-relaxed text-[#4B5563]">
                Nutrisi tumbuh kembang, susu, &amp; mainan gigit lembut.
              </p>
              <Link
                href="/anjing"
                className="mt-5 inline-flex items-center justify-center rounded-full bg-[#FF6B00] px-6 py-2.5 text-[13px] font-extrabold text-white shadow-xs transition hover:scale-[1.03] hover:bg-[#D94E00]"
              >
                Belanja Sekarang
              </Link>
            </div>

            <div className="relative mt-6 sm:mt-0 shrink-0">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-6 -top-6 size-[224px] sm:size-[248px] rounded-full bg-[#1250B5]"
              />
              <div className="relative z-10 size-[190px] sm:size-[214px] overflow-hidden rounded-full border-4 border-white bg-white shadow-lg">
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
          <div className="group relative flex flex-col sm:flex-row items-center justify-between overflow-hidden rounded-[14px] bg-[#FFF1E6] p-6 sm:px-10 sm:py-7 min-h-[248px] border border-[#FF6B00]/15">
            <div className="relative z-10 max-w-[320px] text-center sm:text-left">
              <h3 className="text-[26px] sm:text-[30px] font-extrabold leading-[1.15] tracking-tight text-[#111827]">
                Dunia Anak
                <br />
                Kucing
              </h3>
              <p className="mt-2.5 text-[13.5px] sm:text-[14px] leading-relaxed text-[#4B5563]">
                Formula lembut bulu berkilau &amp; camilan favorit si kecil.
              </p>
              <Link
                href="/kucing"
                className="mt-5 inline-flex items-center justify-center rounded-full bg-[#1250B5] px-6 py-2.5 text-[13px] font-extrabold text-white shadow-xs transition hover:scale-[1.03] hover:bg-[#0C3B8A]"
              >
                Belanja Sekarang
              </Link>
            </div>

            <div className="relative mt-6 sm:mt-0 shrink-0">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-6 -top-6 size-[224px] sm:size-[248px] rounded-full bg-[#FF6B00]"
              />
              <div className="relative z-10 size-[190px] sm:size-[214px] overflow-hidden rounded-full border-4 border-white bg-[#FFF7ED] shadow-lg">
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
