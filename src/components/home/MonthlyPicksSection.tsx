"use client";

import React from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { MONTHLY_PICKS, type MonthlyPickItem } from "@/data/home-data";
import { useHydrated } from "@/hooks/use-hydrated";
import { useShopStore } from "@/store/use-shop-store";

function getPickHref(pick: MonthlyPickItem): string {
  switch (pick.filterTag) {
    case "Grooming":
      return "/layanan";
    case "under-25000":
      return "/promo?maxPrice=25000";
    case "SALE":
    case "DEAL":
    case "bestsellers":
      return "/promo";
    case "Makanan Kering":
      return "/kucing?cat=Makanan%20Kering";
    case "Makanan Basah":
      return "/kucing?cat=Makanan%20Basah";
    case "Snack & Treats":
      return "/anjing?cat=Snack%20%26%20Treats";
    case "Pasir & Higienis":
      return "/kesehatan";
    case "Mainan":
      return "/anjing?cat=Mainan";
    case "Kesehatan":
      return "/kesehatan";
    default:
      return "/promo";
  }
}

export default function MonthlyPicksSection() {
  const { pawClubJoined, setPawClubModalOpen } = useShopStore();
  const mounted = useHydrated();

  return (
    <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6">
      {/* 06 Hot Picks Circles ("Pilihan Spesial Bulan Ini") */}
      <section className="pt-11 sm:pt-14">
        <h2 className="mb-8 sm:mb-10 text-center text-[21px] sm:text-[26px] font-extrabold tracking-tight text-[#111827]">
          Pilihan Spesial Bulan Ini
        </h2>

        <div className="mx-auto grid max-w-[1188px] grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-x-4 gap-y-7 sm:gap-x-7 sm:gap-y-8">
          {MONTHLY_PICKS.map((pick) => {
            const badgeBgClass =
              pick.badgeBg === "blue"
                ? "bg-[#1250B5]"
                : pick.badgeBg === "orange-dark"
                ? "bg-[#D94E00]"
                : "bg-[#FF6B00]";

            return (
              <Link
                key={pick.id}
                href={getPickHref(pick)}
                className="group flex flex-col items-center text-center focus:outline-none"
              >
                {pick.type === "badge" ? (
                  <div
                    className={`flex size-[96px] xs:size-[112px] sm:size-[144px] lg:size-[164px] items-center justify-center rounded-full ${badgeBgClass} text-white shadow-md transition-transform duration-200 group-hover:scale-105`}
                  >
                    <span className="font-display text-[24px] sm:text-[34px] lg:text-[38px] font-extrabold tracking-tight">
                      {pick.badgeText}
                    </span>
                  </div>
                ) : (
                  <div className="relative flex size-[96px] xs:size-[112px] sm:size-[144px] lg:size-[164px] items-center justify-center overflow-hidden rounded-full border-[3px] border-[#FF6B00]/80 bg-[#FFF8F2] p-3 shadow-xs transition-all duration-200 group-hover:scale-105 group-hover:border-[#1250B5] group-hover:shadow-md">
                    <img
                      src={pick.image}
                      alt={pick.label}
                      loading="lazy"
                      className="size-full rounded-full object-cover"
                    />
                  </div>
                )}

                <span className="mt-3 text-[12px] sm:text-[13.5px] font-bold leading-snug text-[#111827] group-hover:text-[#1250B5] transition">
                  {pick.label}
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 07 PawClub Rewards Strip */}
      <section className="pt-9 sm:pt-11">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3.5 rounded-[12px] bg-[#EBF3FF] px-5 py-4 sm:px-8 border border-[#1250B5]/10">
          <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">
            <span className="inline-flex items-center justify-center rounded-[6px] bg-[#1250B5] px-3.5 py-1 text-[12.5px] font-extrabold tracking-wide text-white">
              PawClub
            </span>
            <p className="text-[13.5px] sm:text-[14.5px] font-bold text-[#111827]">
              Dapatkan Cashback 3% untuk semua transaksi belanja anabul kamu!
            </p>
          </div>

          <button
            type="button"
            onClick={() => setPawClubModalOpen(true)}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-6 py-2 text-[12.5px] sm:text-[13px] font-extrabold text-white shadow-xs transition ${
              mounted && pawClubJoined
                ? "bg-emerald-600 hover:bg-emerald-700"
                : "bg-[#FF6B00] hover:bg-[#D94E00] hover:scale-[1.02]"
            }`}
          >
            {mounted && pawClubJoined && <CheckCircle2 className="size-3.5" />}
            <span>{mounted && pawClubJoined ? "Member Aktif" : "Daftar Gratis"}</span>
          </button>
        </div>
      </section>
    </div>
  );
}
