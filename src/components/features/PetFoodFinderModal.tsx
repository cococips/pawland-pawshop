"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  PawPrint,
  RotateCcw,
  ShoppingCart,
  Sparkles,
  X,
} from "lucide-react";
import { PRODUCTS } from "@/data/home-data";
import {
  PET_CONCERN_OPTIONS,
  scoreProductForPet,
  type PetConcern,
  type PetProfile,
} from "@/lib/pet-matching";
import { formatRupiah } from "@/lib/format";
import { useHydrated } from "@/hooks/use-hydrated";
import { useShopStore } from "@/store/use-shop-store";

export default function PetFoodFinderModal() {
  const {
    isFoodFinderOpen,
    setFoodFinderOpen,
    addToCart,
    addOrUpdatePet,
    setCartOpen,
  } = useShopStore();

  const mounted = useHydrated();
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [petName, setPetName] = useState("");
  const [species, setSpecies] = useState<"kucing" | "anjing">("kucing");
  const [lifeStage, setLifeStage] = useState<"junior" | "adult">("adult");
  const [concerns, setConcerns] = useState<PetConcern[]>(["nutrisi-harian"]);
  const [budgetMode, setBudgetMode] = useState<"semua" | "ekonomis" | "menengah" | "premium">(
    "semua"
  );

  const virtualPet: PetProfile = useMemo(
    () => ({
      id: "quiz-temp",
      name: petName.trim() || (species === "kucing" ? "Kucingmu" : "Anjingmu"),
      species,
      breed: species === "kucing" ? "Kucing Kesayangan" : "Anjing Kesayangan",
      lifeStage,
      weightKg: species === "anjing" ? 12 : 4,
      concerns,
    }),
    [petName, species, lifeStage, concerns]
  );

  const recommendations = useMemo(() => {
    const scored = PRODUCTS.map((product) => {
      const res = scoreProductForPet(product, virtualPet);
      let adjustedScore = res.score;
      const basePrice = product.variants[0].price;

      if (budgetMode === "ekonomis" && basePrice <= 75_000) adjustedScore += 14;
      if (budgetMode === "menengah" && basePrice > 50_000 && basePrice <= 300_000)
        adjustedScore += 14;
      if (budgetMode === "premium" && basePrice >= 180_000) adjustedScore += 14;

      return {
        product,
        score: Math.min(99, adjustedScore),
        reasons: res.reasons,
      };
    })
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);

    return scored;
  }, [virtualPet, budgetMode]);

  if (!mounted || !isFoodFinderOpen) return null;

  const toggleConcern = (c: PetConcern) => {
    setConcerns((prev) =>
      prev.includes(c)
        ? prev.length > 1
          ? prev.filter((item) => item !== c)
          : prev
        : prev.length >= 2
        ? [prev[1], c]
        : [...prev, c]
    );
  };

  const resetQuiz = () => {
    setStep(1);
    setPetName("");
    setConcerns(["nutrisi-harian"]);
    setBudgetMode("semua");
  };

  const handleSaveAsProfile = () => {
    addOrUpdatePet({
      ...virtualPet,
      id: `pet-${Date.now()}`,
      name: petName.trim() || (species === "kucing" ? "Mochi" : "Bruno"),
    });
    setFoodFinderOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5">
      <div
        onClick={() => setFoodFinderOpen(false)}
        className="fixed inset-0 bg-[#0A1D42]/70 backdrop-blur-xs"
      />
      <div className="relative z-10 flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
        {/* Top Banner */}
        <div className="bg-gradient-to-r from-[#FF6B00] via-[#EA580C] to-[#1250B5] px-6 py-4 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="size-5 text-[#FFD3B0]" />
              <h2 className="text-[16px] sm:text-[18px] font-extrabold">
                Tes 30 Detik: Cari Pakan &amp; Perawatan Tepat
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setFoodFinderOpen(false)}
              className="rounded-full bg-white/15 p-1.5 text-white hover:bg-white/25"
              aria-label="Tutup kuis"
            >
              <X className="size-5" />
            </button>
          </div>

          {/* Step Progress Bar */}
          <div className="mt-3 flex items-center gap-2">
            {[1, 2, 3].map((s) => (
              <div
                key={s}
                className={`h-1.5 flex-1 rounded-full transition-all ${
                  step >= s ? "bg-white" : "bg-white/30"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {step === 1 && (
            <div className="space-y-5">
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#FF6B00]">
                  Langkah 1 dari 3
                </span>
                <h3 className="mt-1 text-[20px] font-extrabold text-[#111827]">
                  Siapa sahabat bulumu yang ingin kita carikan nutrisinya?
                </h3>
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                {(
                  [
                    {
                      id: "kucing",
                      label: "Kucing",
                      sub: "Persia, British, Domestik, dll.",
                      emoji: "🐱",
                    },
                    {
                      id: "anjing",
                      label: "Anjing",
                      sub: "Ras kecil, sedang, hingga besar",
                      emoji: "🐶",
                    },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSpecies(item.id)}
                    className={`flex flex-col items-center rounded-2xl border p-5 text-center transition ${
                      species === item.id
                        ? "border-[#1250B5] bg-[#EBF3FF] ring-2 ring-[#1250B5]/25"
                        : "border-[#E5E7EB] hover:border-[#1250B5]/40"
                    }`}
                  >
                    <span className="text-[38px]">{item.emoji}</span>
                    <span className="mt-2 text-[16px] font-extrabold text-[#111827]">
                      {item.label}
                    </span>
                    <span className="mt-0.5 text-[11.5px] text-[#6B7280]">
                      {item.sub}
                    </span>
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="mb-1.5 block text-[12.5px] font-bold text-[#374151]">
                    Usia Anabul
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setLifeStage("junior")}
                      className={`rounded-xl border py-2.5 text-[12.5px] font-extrabold transition ${
                        lifeStage === "junior"
                          ? "border-[#FF6B00] bg-[#FFF1E6] text-[#CC4B00]"
                          : "border-[#E5E7EB] text-[#4B5563]"
                      }`}
                    >
                      {species === "kucing" ? "Kitten (<1 thn)" : "Puppy (<1 thn)"}
                    </button>
                    <button
                      type="button"
                      onClick={() => setLifeStage("adult")}
                      className={`rounded-xl border py-2.5 text-[12.5px] font-extrabold transition ${
                        lifeStage === "adult"
                          ? "border-[#FF6B00] bg-[#FFF1E6] text-[#CC4B00]"
                          : "border-[#E5E7EB] text-[#4B5563]"
                      }`}
                    >
                      Dewasa (1+ thn)
                    </button>
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-[12.5px] font-bold text-[#374151]">
                    Nama Panggilan (Opsional)
                  </label>
                  <input
                    type="text"
                    value={petName}
                    onChange={(e) => setPetName(e.target.value)}
                    placeholder="Contoh: Mochi"
                    className="w-full rounded-xl border border-[#E5E7EB] px-4 py-2.5 text-[13px] focus:border-[#1250B5] focus:outline-none"
                  />
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#FF6B00]">
                  Langkah 2 dari 3
                </span>
                <h3 className="mt-1 text-[20px] font-extrabold text-[#111827]">
                  Apa fokus utama atau keluhan {virtualPet.name} saat ini?
                </h3>
                <p className="text-[12.5px] text-[#6B7280]">
                  Pilih 1–2 prioritas paling penting.
                </p>
              </div>

              <div className="space-y-2.5">
                {PET_CONCERN_OPTIONS.map((opt) => {
                  const active = concerns.includes(opt.id);
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => toggleConcern(opt.id)}
                      className={`flex w-full items-center justify-between gap-3 rounded-xl border p-4 text-left transition ${
                        active
                          ? "border-[#1250B5] bg-[#EBF3FF]/70 ring-1 ring-[#1250B5]"
                          : "border-[#E5E7EB] bg-white hover:border-[#1250B5]/40"
                      }`}
                    >
                      <div>
                        <p className="text-[14px] font-extrabold text-[#111827]">
                          {opt.label}
                        </p>
                        <p className="text-[12px] text-[#4B5563]">{opt.desc}</p>
                      </div>
                      <span
                        className={`flex size-6 shrink-0 items-center justify-center rounded-full border ${
                          active
                            ? "border-[#1250B5] bg-[#1250B5] text-white"
                            : "border-[#D1D5DB]"
                        }`}
                      >
                        {active && <CheckCircle2 className="size-4" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#FF6B00]">
                  Langkah 3 dari 3
                </span>
                <h3 className="mt-1 text-[20px] font-extrabold text-[#111827]">
                  Preferensi kisaran budget per kemasan?
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {(
                  [
                    {
                      id: "semua",
                      title: "Bebas — Tampilkan Paling Cocok",
                      sub: "Prioritaskan kecocokan nutrisi terbaik",
                    },
                    {
                      id: "ekonomis",
                      title: "Hemat & Ekonomis (≤ Rp 75rb)",
                      sub: "Cocok untuk stok rutin ramah kantong",
                    },
                    {
                      id: "menengah",
                      title: "Menengah (Rp 75rb – Rp 300rb)",
                      sub: "Seimbang antara kualitas brand & harga",
                    },
                    {
                      id: "premium",
                      title: "Super Premium & Terapi Klinik",
                      sub: "Formula ilmiah Royal Canin, Pro Plan, Virbac",
                    },
                  ] as const
                ).map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setBudgetMode(b.id)}
                    className={`rounded-xl border p-4 text-left transition ${
                      budgetMode === b.id
                        ? "border-[#FF6B00] bg-[#FFF1E6] ring-2 ring-[#FF6B00]/20"
                        : "border-[#E5E7EB] hover:border-[#FF6B00]/40"
                    }`}
                  >
                    <p className="text-[14px] font-extrabold text-[#111827]">
                      {b.title}
                    </p>
                    <p className="mt-1 text-[12px] text-[#4B5563]">{b.sub}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#EBF3FF] p-4">
                <div>
                  <span className="inline-block rounded-full bg-[#1250B5] px-2.5 py-0.5 text-[10.5px] font-extrabold text-white">
                    TOP 3 REKOMENDASI DOKTER &amp; NUTRISI
                  </span>
                  <h3 className="mt-1 text-[18px] font-extrabold text-[#111827]">
                    Pilihan Terbaik untuk {virtualPet.name} (
                    {species === "kucing" ? "Kucing" : "Anjing"}{" "}
                    {lifeStage === "junior" ? "Junior" : "Dewasa"})
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={resetQuiz}
                  className="inline-flex items-center gap-1 text-[12px] font-extrabold text-[#1250B5] hover:underline"
                >
                  <RotateCcw className="size-3.5" />
                  Ulangi Tes
                </button>
              </div>

              <div className="space-y-3">
                {recommendations.map(({ product, score, reasons }, idx) => (
                  <div
                    key={product.id}
                    className="flex flex-col sm:flex-row items-start sm:items-center gap-4 rounded-2xl border border-[#E5E7EB] bg-white p-4 shadow-2xs hover:border-[#1250B5]/40 transition"
                  >
                    <Link
                      href={`/produk/${product.slug}`}
                      onClick={() => setFoodFinderOpen(false)}
                      className="relative flex size-24 shrink-0 items-center justify-center rounded-xl bg-[#F8FAFC] p-2 border border-[#E5E7EB]"
                    >
                      <span className="absolute -left-2 -top-2 rounded-full bg-[#FF6B00] px-2 py-0.5 text-[10px] font-extrabold text-white shadow">
                        #{idx + 1}
                      </span>
                      <img
                        src={product.image}
                        alt={product.name}
                        className="max-h-full w-auto object-contain"
                      />
                    </Link>

                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-extrabold text-emerald-800">
                          {score}% Cocok
                        </span>
                        <span className="text-[11.5px] font-bold text-[#6B7280]">
                          {product.brand} • {product.variants[0].label}
                        </span>
                      </div>

                      <Link
                        href={`/produk/${product.slug}`}
                        onClick={() => setFoodFinderOpen(false)}
                        className="mt-1 block text-[14.5px] font-extrabold text-[#111827] hover:text-[#1250B5]"
                      >
                        {product.name}
                      </Link>

                      <div className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 text-[11.5px] text-[#4B5563]">
                        {reasons.map((r) => (
                          <span key={r} className="inline-flex items-center gap-1">
                            <CheckCircle2 className="size-3 text-emerald-600 shrink-0" />
                            {r}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto gap-2 shrink-0 border-t sm:border-t-0 pt-3 sm:pt-0">
                      <p className="text-[17px] font-extrabold text-[#FF6B00]">
                        {formatRupiah(product.variants[0].price)}
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          addToCart(product, 0, 1);
                          setFoodFinderOpen(false);
                          setCartOpen(true);
                        }}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#1250B5] px-4 py-2 text-[12px] font-extrabold text-white hover:bg-[#0C3B8A] transition"
                      >
                        <ShoppingCart className="size-3.5" />
                        <span>+ Keranjang</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 rounded-xl bg-[#FFF1E6] p-4 border border-[#FF6B00]/20">
                <p className="text-[12.5px] font-bold text-[#9A3412]">
                  Ingin badge kecocokan ini otomatis tampil di seluruh halaman Pawland?
                </p>
                <button
                  type="button"
                  onClick={handleSaveAsProfile}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#FF6B00] px-5 py-2 text-[12.5px] font-extrabold text-white shadow hover:bg-[#D94E00]"
                >
                  <PawPrint className="size-3.5" />
                  <span>Simpan ke Profil Anabul</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer Controls */}
        {step < 4 && (
          <div className="flex items-center justify-between border-t border-[#E5E7EB] bg-[#F8FAFC] px-6 py-4">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => setStep((s) => (s - 1) as 1 | 2 | 3)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E7EB] bg-white px-5 py-2.5 text-[13px] font-extrabold text-[#4B5563] hover:text-[#111827]"
              >
                <ArrowLeft className="size-4" />
                <span>Kembali</span>
              </button>
            ) : (
              <span className="text-[12px] font-semibold text-[#6B7280]">
                Gratis • Hanya butuh 30 detik
              </span>
            )}

            <button
              type="button"
              onClick={() => setStep((s) => (s + 1) as 2 | 3 | 4)}
              className="inline-flex items-center gap-2 rounded-full bg-[#FF6B00] px-6 py-2.5 text-[13.5px] font-extrabold text-white shadow hover:bg-[#D94E00] transition"
            >
              <span>{step === 3 ? "Lihat Rekomendasi" : "Lanjut"}</span>
              <ArrowRight className="size-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
