"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowUp,
  Headphones,
  MessageCircle,
  Package,
  Sparkles,
  Stethoscope,
  X,
} from "lucide-react";
import { useHydrated } from "@/hooks/use-hydrated";
import { useShopStore } from "@/store/use-shop-store";

export default function FloatingUtilities() {
  const { compareIds, setFoodFinderOpen } = useShopStore();
  const mounted = useHydrated();
  const [showTop, setShowTop] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 420);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!mounted) return null;

  const hasCompareDock = compareIds.length > 0;
  const bottomOffsetClass = hasCompareDock
    ? "bottom-36 lg:bottom-24"
    : "bottom-[72px] lg:bottom-6";

  return (
    <div
      className={`fixed right-3 sm:right-6 z-30 flex flex-col items-end gap-2 transition-all ${bottomOffsetClass}`}
    >
      {/* Quick-Help Popover Card */}
      {helpOpen && (
        <div className="mb-1 w-[258px] sm:w-[268px] overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-2xl">
          <div className="flex items-center justify-between bg-[#0A1D42] px-4 py-3 text-white">
            <div className="flex items-center gap-2">
              <Headphones className="size-4 text-[#FF6B00]" />
              <span className="text-[13px] font-extrabold">Bantuan Cepat Pawland</span>
            </div>
            <button
              type="button"
              onClick={() => setHelpOpen(false)}
              className="rounded-full bg-white/10 p-1 text-white"
              aria-label="Tutup panel bantuan"
            >
              <X className="size-3.5" />
            </button>
          </div>
          <div className="p-3 space-y-2">
            <button
              type="button"
              onClick={() => {
                setHelpOpen(false);
                setFoodFinderOpen(true);
              }}
              className="flex w-full items-center gap-2.5 rounded-xl bg-[#FFF1E6] px-3.5 py-2.5 text-left transition hover:bg-[#FFE4CC]"
            >
              <Sparkles className="size-4 shrink-0 text-[#FF6B00]" />
              <div>
                <p className="text-[12.5px] font-extrabold text-[#111827]">
                  Tes 30 Detik Cari Pakan
                </p>
                <p className="text-[11px] text-[#4B5563]">
                  Rekomendasi instan sesuai anabul
                </p>
              </div>
            </button>

            <Link
              href="/layanan?tab=vet"
              onClick={() => setHelpOpen(false)}
              className="flex w-full items-center gap-2.5 rounded-xl bg-[#EBF3FF] px-3.5 py-2.5 text-left transition hover:bg-[#DBEAFE]"
            >
              <Stethoscope className="size-4 shrink-0 text-[#1250B5]" />
              <div>
                <p className="text-[12.5px] font-extrabold text-[#111827]">
                  Tanya Dokter Hewan
                </p>
                <p className="text-[11px] text-[#4B5563]">
                  Konsultasi nutrisi &amp; gejala klinis
                </p>
              </div>
            </Link>

            <Link
              href="/lacak-pesanan"
              onClick={() => setHelpOpen(false)}
              className="flex w-full items-center gap-2.5 rounded-xl bg-emerald-50 px-3.5 py-2.5 text-left transition hover:bg-emerald-100"
            >
              <Package className="size-4 shrink-0 text-emerald-700" />
              <div>
                <p className="text-[12.5px] font-extrabold text-[#111827]">
                  Pesanan Saya &amp; Lacak
                </p>
                <p className="text-[11px] text-[#4B5563]">
                  Lihat barang dibeli &amp; posisi kurir
                </p>
              </div>
            </Link>

            <a
              href="tel:+6281299887766"
              className="flex w-full items-center gap-2.5 rounded-xl border border-[#E5E7EB] px-3.5 py-2.5 text-left transition hover:bg-[#F8FAFC]"
            >
              <MessageCircle className="size-4 shrink-0 text-emerald-600" />
              <div>
                <p className="text-[12.5px] font-extrabold text-[#111827]">
                  CS Ramah (08.00–21.00)
                </p>
                <p className="text-[11px] text-[#4B5563]">0812-9988-7766</p>
              </div>
            </a>
          </div>
        </div>
      )}

      {/* Back to Top Button */}
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Kembali ke atas"
          className="flex size-9 sm:size-10 items-center justify-center rounded-full border border-[#E5E7EB] bg-white text-[#1250B5] shadow-md transition hover:-translate-y-0.5 hover:bg-[#1250B5] hover:text-white"
        >
          <ArrowUp className="size-4 stroke-[2.4]" />
        </button>
      )}

      {/* Compact Blue Help Bubble on Mobile (size-10), Labeled Pill on Tablet/Desktop */}
      <button
        type="button"
        onClick={() => setHelpOpen((prev) => !prev)}
        aria-label="Buka Bantuan Cepat"
        className="inline-flex size-10 sm:size-auto items-center justify-center gap-2 rounded-full bg-[#1250B5] sm:px-4 sm:py-2.5 text-white shadow-lg ring-2 ring-white/90 transition hover:scale-105 hover:bg-[#0C3B8A]"
      >
        {helpOpen ? (
          <X className="size-4.5" />
        ) : (
          <MessageCircle className="size-4.5 text-[#FFD3B0]" />
        )}
        <span className="hidden sm:inline text-[12.5px] font-extrabold">
          Bantuan &amp; Tes Pakan
        </span>
      </button>
    </div>
  );
}
