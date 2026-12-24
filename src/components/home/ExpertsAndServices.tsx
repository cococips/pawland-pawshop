"use client";

import React from "react";
import Link from "next/link";
import { BookOpen, CalendarCheck2, ChevronRight } from "lucide-react";
import { EXPERT_ARTICLES } from "@/data/home-data";
import { useShopStore } from "@/store/use-shop-store";

export default function ExpertsAndServices() {
  const { openArticle } = useShopStore();

  return (
    <div className="mx-auto w-full max-w-[1440px] px-3.5 sm:px-6 pb-10 sm:pb-16">
      {/* 16 Experts Corner ("Pojok Ahli Pawland") */}
      <section id="pojok-ahli" className="pt-8 sm:pt-14">
        <div className="relative mb-3.5 sm:mb-5 overflow-hidden rounded-[12px] sm:rounded-[14px] bg-[#EBF3FF] px-4 py-4 sm:px-6 sm:py-7 text-center border border-[#1250B5]/10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-10 -top-10 sm:-left-14 sm:-top-12 size-20 sm:size-40 rounded-full bg-[#FF6B00]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -bottom-10 sm:-right-14 sm:-bottom-12 size-22 sm:size-44 rounded-full bg-[#1250B5]"
          />

          <div className="relative z-10 mx-auto max-w-xl">
            <h2 className="text-[18px] sm:text-[28px] font-extrabold tracking-tight text-[#1250B5]">
              Pojok Ahli Pawland
            </h2>
            <p className="mt-0.5 sm:mt-1 text-[11.5px] sm:text-[14.5px] font-medium text-[#4B5563]">
              Panduan praktis dokter hewan &amp; groomer tersertifikasi
            </p>
          </div>
        </div>

        <div className="mb-2 flex sm:hidden items-center justify-end">
          <span className="inline-flex items-center gap-0.5 text-[10.5px] font-extrabold text-[#1250B5]">
            <span>Geser artikel</span>
            <ChevronRight className="size-3" />
          </span>
        </div>

        {/* Mobile: Horizontal snap carousel with next-card peek; Tablet/Desktop: 2-col / 4-col grid */}
        <div className="flex overflow-x-auto no-scrollbar snap-x snap-mandatory gap-3 pb-1 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-5 sm:overflow-visible">
          {EXPERT_ARTICLES.map((article) => (
            <button
              key={article.id}
              type="button"
              onClick={() => openArticle(article)}
              className="group relative flex h-[188px] sm:h-[238px] w-[76%] shrink-0 snap-start sm:w-full flex-col justify-end overflow-hidden rounded-[12px] bg-[#0A1D42] text-left shadow-sm transition hover:-translate-y-1 hover:shadow-xl focus:outline-none"
            >
              <img
                src={article.image}
                alt={article.title}
                loading="lazy"
                className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A1D42]/90 via-[#0A1D42]/25 to-transparent" />

              <div className="relative z-10 p-3.5 sm:p-4">
                <div className="mb-1.5 sm:mb-2 flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center rounded-full px-3 py-0.5 sm:px-3.5 sm:py-1 text-[10.5px] sm:text-[11.5px] font-extrabold text-white shadow-xs ${
                      article.tagColor === "orange"
                        ? "bg-[#FF6B00]"
                        : "bg-[#1250B5]"
                    }`}
                  >
                    {article.tag}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-black/35 px-2 py-0.5 text-[10px] sm:text-[10.5px] font-semibold text-white/90 backdrop-blur-xs">
                    <BookOpen className="size-3" />
                    {article.readTime}
                  </span>
                </div>

                <h3 className="line-clamp-2 text-[13px] sm:text-[14px] font-bold leading-snug text-white">
                  {article.title}
                </h3>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 17 Vet & Grooming Banner ("Booking Dokter Hewan & Home Grooming") */}
      <section id="booking-layanan" className="pt-7 sm:pt-13">
        <div className="relative flex flex-row md:flex-row items-center justify-between gap-3.5 sm:gap-6 overflow-hidden rounded-[14px] bg-[#0A1D42] px-4 py-5 sm:px-12 sm:py-8 lg:px-14 lg:h-[192px] shadow-md">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-28 hidden md:block size-[420px] rounded-full bg-[#FF6B00]"
          />

          <div className="relative z-10 max-w-2xl text-left text-white">
            <h2 className="text-[17px] xs:text-[19px] sm:text-[28px] lg:text-[31px] font-extrabold leading-tight tracking-tight">
              Booking Dokter Hewan &amp; Home Grooming
            </h2>
            <p className="mt-1.5 sm:mt-2 text-[11.5px] sm:text-[15px] leading-snug text-white/85">
              Perawatan profesional &amp; konsultasi langsung ke rumahmu se-Jabodetabek.
            </p>
            <div className="mt-3 sm:mt-4 flex flex-wrap items-center gap-2 sm:gap-3">
              <Link
                href="/layanan"
                className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-[#FF6B00] px-4 sm:px-6 py-2 sm:py-2.5 text-[12px] sm:text-[13.5px] font-extrabold text-white shadow-md transition hover:scale-[1.03] hover:bg-[#D94E00]"
              >
                <CalendarCheck2 className="size-3.5 sm:size-4" />
                <span>Jadwalkan</span>
              </Link>
              <Link
                href="/layanan?tab=vet"
                className="inline-flex items-center rounded-full border border-white/25 bg-white/10 px-3.5 sm:px-5 py-2 sm:py-2.5 text-[11.5px] sm:text-[13px] font-bold text-white backdrop-blur-xs transition hover:bg-white/20"
              >
                Tanya Dokter
              </Link>
            </div>
          </div>

          <div className="relative z-10 flex size-[88px] xs:size-[104px] sm:size-[166px] shrink-0 items-center justify-center overflow-hidden rounded-full border-[3px] sm:border-4 border-white bg-white shadow-xl">
            <img
              src="/images/expert-home-grooming.jpg"
              alt="Booking Dokter Hewan & Home Grooming"
              loading="lazy"
              className="size-full object-cover"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
