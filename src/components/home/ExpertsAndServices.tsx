"use client";

import React from "react";
import Link from "next/link";
import { BookOpen, CalendarCheck2 } from "lucide-react";
import { EXPERT_ARTICLES } from "@/data/home-data";
import { useShopStore } from "@/store/use-shop-store";

export default function ExpertsAndServices() {
  const { openArticle } = useShopStore();

  return (
    <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 pb-12 sm:pb-16">
      {/* 16 Experts Corner ("Pojok Ahli Pawland") */}
      <section id="pojok-ahli" className="pt-11 sm:pt-14">
        <div className="relative mb-5 overflow-hidden rounded-[14px] bg-[#EBF3FF] px-6 py-7 text-center border border-[#1250B5]/10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-14 -top-12 size-40 rounded-full bg-[#FF6B00]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-14 -bottom-12 size-44 rounded-full bg-[#1250B5]"
          />

          <div className="relative z-10 mx-auto max-w-xl">
            <h2 className="text-[22px] sm:text-[28px] font-extrabold tracking-tight text-[#1250B5]">
              Pojok Ahli Pawland
            </h2>
            <p className="mt-1 text-[13px] sm:text-[14.5px] font-medium text-[#4B5563]">
              Panduan praktis dari dokter hewan &amp; groomer tersertifikasi kami
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {EXPERT_ARTICLES.map((article) => (
            <button
              key={article.id}
              type="button"
              onClick={() => openArticle(article)}
              className="group relative flex h-[228px] sm:h-[238px] w-full flex-col justify-end overflow-hidden rounded-[12px] bg-[#0A1D42] text-left shadow-sm transition hover:-translate-y-1 hover:shadow-xl focus:outline-none"
            >
              <img
                src={article.image}
                alt={article.title}
                loading="lazy"
                className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A1D42]/90 via-[#0A1D42]/25 to-transparent" />

              <div className="relative z-10 p-4">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center rounded-full px-3.5 py-1 text-[11.5px] font-extrabold text-white shadow-xs ${
                      article.tagColor === "orange"
                        ? "bg-[#FF6B00]"
                        : "bg-[#1250B5]"
                    }`}
                  >
                    {article.tag}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-black/35 px-2.5 py-0.5 text-[10.5px] font-semibold text-white/90 backdrop-blur-xs">
                    <BookOpen className="size-3" />
                    {article.readTime}
                  </span>
                </div>

                <h3 className="line-clamp-2 text-[13.5px] sm:text-[14px] font-bold leading-snug text-white">
                  {article.title}
                </h3>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 17 Vet & Grooming Banner ("Booking Dokter Hewan & Home Grooming") */}
      <section id="booking-layanan" className="pt-10 sm:pt-13">
        <div className="relative flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden rounded-[14px] bg-[#0A1D42] px-6 py-8 sm:px-12 lg:px-14 lg:h-[192px] shadow-md">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-28 hidden md:block size-[420px] rounded-full bg-[#FF6B00]"
          />

          <div className="relative z-10 max-w-2xl text-center md:text-left text-white">
            <h2 className="text-[22px] sm:text-[28px] lg:text-[31px] font-extrabold leading-tight tracking-tight">
              Booking Dokter Hewan &amp; Home Grooming
            </h2>
            <p className="mt-2 text-[13.5px] sm:text-[15px] text-white/85">
              Perawatan profesional &amp; konsultasi nutrisi langsung ke rumahmu — Area
              Jabodetabek.
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center md:justify-start gap-3">
              <Link
                href="/layanan"
                className="inline-flex items-center gap-2 rounded-full bg-[#FF6B00] px-6 py-2.5 text-[13.5px] font-extrabold text-white shadow-md transition hover:scale-[1.03] hover:bg-[#D94E00]"
              >
                <CalendarCheck2 className="size-4" />
                <span>Jadwalkan Sekarang</span>
              </Link>
              <Link
                href="/layanan?tab=vet"
                className="inline-flex items-center rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-[13px] font-bold text-white backdrop-blur-xs transition hover:bg-white/20"
              >
                Konsultasi Dokter Hewan
              </Link>
            </div>
          </div>

          <div className="relative z-10 flex size-[152px] sm:size-[166px] shrink-0 items-center justify-center overflow-hidden rounded-full border-4 border-white bg-white shadow-xl">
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
