"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, PawPrint, Sparkles } from "lucide-react";
import { PRODUCTS } from "@/data/home-data";
import { scoreProductForPet } from "@/lib/pet-matching";
import { useHydrated } from "@/hooks/use-hydrated";
import { useShopStore } from "@/store/use-shop-store";

export default function PetWowFeatureStrip() {
  const { pets, activePetId, setPetProfileModalOpen, setFoodFinderOpen } =
    useShopStore();
  const mounted = useHydrated();

  const activePet = mounted
    ? pets.find((p) => p.id === activePetId) ?? null
    : null;

  const matchCount = activePet
    ? PRODUCTS.filter((p) => scoreProductForPet(p, activePet).matched).length
    : 0;

  return (
    <section className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 pt-7 sm:pt-9">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
        {/* Card 1: My Pet Profile Personalization */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-[14px] border border-[#1250B5]/15 bg-gradient-to-r from-[#EBF3FF] to-white p-5 sm:px-7 shadow-2xs">
          <div className="flex items-start gap-3.5">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-[#1250B5] text-white shadow-sm">
              {activePet ? (
                <span className="text-[22px]">
                  {activePet.species === "kucing" ? "🐱" : "🐶"}
                </span>
              ) : (
                <PawPrint className="size-6" />
              )}
            </span>
            <div>
              <span className="inline-block rounded-full bg-[#1250B5]/10 px-2.5 py-0.5 text-[10.5px] font-extrabold uppercase tracking-wider text-[#1250B5]">
                {activePet ? "PROFIL ANABUL AKTIF" : "PERSONALISASI PINTAR"}
              </span>
              <h3 className="mt-1 text-[16px] sm:text-[17.5px] font-extrabold text-[#111827]">
                {activePet
                  ? `Belanja Khusus untuk ${activePet.name} (${activePet.weightKg} kg)`
                  : "Buat Kartu Profil Anabul Saya"}
              </h3>
              <p className="mt-0.5 text-[12.5px] text-[#4B5563]">
                {activePet
                  ? `${matchCount} produk ditandai 🐾 Cocok untuk ${activePet.name} di seluruh toko.`
                  : "Dapatkan badge kecocokan otomatis & kalkulator pakan khusus untuk anabulmu."}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0 w-full sm:w-auto">
            {activePet ? (
              <>
                <Link
                  href={activePet.species === "anjing" ? "/anjing" : "/kucing"}
                  className="inline-flex flex-1 sm:flex-none items-center justify-center gap-1.5 rounded-full bg-[#1250B5] px-4 py-2.5 text-[12.5px] font-extrabold text-white shadow-xs hover:bg-[#0C3B8A] transition"
                >
                  <span>Lihat Pilihan</span>
                  <ArrowRight className="size-3.5" />
                </Link>
                <button
                  type="button"
                  onClick={() => setPetProfileModalOpen(true)}
                  className="rounded-full border border-[#1250B5]/30 bg-white px-3.5 py-2.5 text-[12px] font-extrabold text-[#1250B5] hover:bg-[#EBF3FF]"
                >
                  Ubah
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => setPetProfileModalOpen(true)}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-1.5 rounded-full bg-[#1250B5] px-5 py-2.5 text-[12.5px] font-extrabold text-white shadow-xs hover:bg-[#0C3B8A] transition"
              >
                <span>Buat Profil Anabul</span>
                <ArrowRight className="size-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Card 2: Interactive 30-Second Pet Food Finder Quiz */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-[14px] border border-[#FF6B00]/20 bg-gradient-to-r from-[#FFF1E6] to-white p-5 sm:px-7 shadow-2xs">
          <div className="flex items-start gap-3.5">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-[#FF6B00] text-white shadow-sm">
              <Sparkles className="size-6" />
            </span>
            <div>
              <span className="inline-block rounded-full bg-[#FF6B00]/15 px-2.5 py-0.5 text-[10.5px] font-extrabold uppercase tracking-wider text-[#CC4B00]">
                KUIS 30 DETIK • PET FOOD FINDER
              </span>
              <h3 className="mt-1 text-[16px] sm:text-[17.5px] font-extrabold text-[#111827]">
                Bingung Pilih Pakan atau Sampo yang Pas?
              </h3>
              <p className="mt-0.5 text-[12.5px] text-[#4B5563]">
                Jawab 3 pertanyaan singkat — dapatkan Top 3 rekomendasi nutrisi &amp; perawatan!
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setFoodFinderOpen(true)}
            className="inline-flex w-full sm:w-auto shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#FF6B00] px-5 py-2.5 text-[12.5px] font-extrabold text-white shadow-xs hover:bg-[#D94E00] transition"
          >
            <span>Mulai Tes 30 Detik</span>
            <ArrowRight className="size-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
