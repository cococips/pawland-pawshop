"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  PawPrint,
  Plus,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import { PRODUCTS } from "@/data/home-data";
import {
  PET_CONCERN_OPTIONS,
  scoreProductForPet,
  type PetConcern,
  type PetProfile,
} from "@/lib/pet-matching";
import { useHydrated } from "@/hooks/use-hydrated";
import { useShopStore } from "@/store/use-shop-store";

export default function PetProfileModal() {
  const {
    pets,
    activePetId,
    isPetProfileModalOpen,
    setPetProfileModalOpen,
    addOrUpdatePet,
    setActivePet,
    removePet,
  } = useShopStore();

  const mounted = useHydrated();
  const [showAddForm, setShowAddForm] = useState(false);

  const [name, setName] = useState("");
  const [species, setSpecies] = useState<"kucing" | "anjing">("kucing");
  const [breed, setBreed] = useState("");
  const [lifeStage, setLifeStage] = useState<"junior" | "adult" | "senior">("adult");
  const [weightKg, setWeightKg] = useState(4);
  const [concerns, setConcerns] = useState<PetConcern[]>(["nutrisi-harian"]);

  if (!mounted || !isPetProfileModalOpen) return null;

  const isAddFormOpen = showAddForm || pets.length === 0;
  const activePet = pets.find((p) => p.id === activePetId) ?? null;

  const toggleConcern = (c: PetConcern) => {
    setConcerns((prev) =>
      prev.includes(c)
        ? prev.length > 1
          ? prev.filter((item) => item !== c)
          : prev
        : [...prev, c]
    );
  };

  const applyPreset = (preset: "mochi" | "bruno") => {
    if (preset === "mochi") {
      setName("Mochi");
      setSpecies("kucing");
      setBreed("Persia Indoor");
      setLifeStage("adult");
      setWeightKg(4);
      setConcerns(["pencernaan-indoor", "kulit-bulu"]);
    } else {
      setName("Bruno");
      setSpecies("anjing");
      setBreed("Golden Retriever");
      setLifeStage("junior");
      setWeightKg(14);
      setConcerns(["nutrisi-harian", "gigi-telinga"]);
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const newPet: PetProfile = {
      id: `pet-${Date.now()}`,
      name: name.trim(),
      species,
      breed: breed.trim() || (species === "kucing" ? "Kucing Domestik" : "Anjing Kesayangan"),
      lifeStage,
      weightKg,
      concerns,
    };
    addOrUpdatePet(newPet);
    setName("");
    setBreed("");
    setShowAddForm(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5">
      <div
        onClick={() => setPetProfileModalOpen(false)}
        className="fixed inset-0 bg-[#0A1D42]/65 backdrop-blur-xs"
      />
      <div className="relative z-10 flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between bg-gradient-to-r from-[#1250B5] to-[#0C3B8A] px-6 py-4 text-white">
          <div className="flex items-center gap-2.5">
            <span className="flex size-9 items-center justify-center rounded-xl bg-[#FF6B00] shadow-xs">
              <PawPrint className="size-5 text-white" />
            </span>
            <div>
              <h2 className="text-[17px] font-extrabold leading-tight">
                Profil Anabul Saya (My Pet Profile)
              </h2>
              <p className="text-[11.5px] text-white/80">
                Aktifkan badge &ldquo;Cocok untuk Anabulmu&rdquo; &amp; filter pintar di seluruh toko
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setPetProfileModalOpen(false)}
            className="rounded-full bg-white/10 p-1.5 text-white hover:bg-white/20"
            aria-label="Tutup profil anabul"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5">
          {/* Saved Pets List */}
          {pets.length > 0 && (
            <div>
              <div className="mb-3 flex items-center justify-between">
                <p className="text-[12.5px] font-extrabold uppercase tracking-wider text-[#4B5563]">
                  Kartu Anabul Tersimpan ({pets.length})
                </p>
                <div className="flex items-center gap-3">
                  {activePetId && (
                    <button
                      type="button"
                      onClick={() => setActivePet(null)}
                      className="text-[12px] font-bold text-[#6B7280] hover:text-[#111827]"
                    >
                      Nonaktifkan Filter
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setShowAddForm((prev) => !prev)}
                    className="inline-flex items-center gap-1 rounded-full bg-[#EBF3FF] px-3 py-1 text-[12px] font-extrabold text-[#1250B5] hover:bg-[#1250B5] hover:text-white transition"
                  >
                    <Plus className="size-3.5" />
                    <span>{showAddForm ? "Tutup Form" : "Tambah Anabul"}</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {pets.map((pet) => {
                  const isActive = pet.id === activePetId;
                  const matchCount = PRODUCTS.filter(
                    (p) => scoreProductForPet(p, pet).matched
                  ).length;

                  return (
                    <div
                      key={pet.id}
                      className={`relative rounded-2xl border p-4 transition ${
                        isActive
                          ? "border-[#1250B5] bg-[#EBF3FF]/60 ring-2 ring-[#1250B5]/20"
                          : "border-[#E5E7EB] bg-white hover:border-[#1250B5]/40"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => setActivePet(pet.id)}
                          className="flex items-center gap-3 text-left flex-1"
                        >
                          <span
                            className={`flex size-11 shrink-0 items-center justify-center rounded-full text-[20px] ${
                              pet.species === "kucing"
                                ? "bg-[#FFF1E6]"
                                : "bg-[#DBEAFE]"
                            }`}
                          >
                            {pet.species === "kucing" ? "🐱" : "🐶"}
                          </span>
                          <div>
                            <div className="flex items-center gap-1.5">
                              <p className="text-[15px] font-extrabold text-[#111827]">
                                {pet.name}
                              </p>
                              {isActive && (
                                <span className="inline-flex items-center gap-0.5 rounded-full bg-[#1250B5] px-2 py-0.5 text-[9.5px] font-extrabold text-white">
                                  <CheckCircle2 className="size-2.5" /> Aktif
                                </span>
                              )}
                            </div>
                            <p className="text-[12px] font-semibold text-[#4B5563]">
                              {pet.breed} • {pet.weightKg} kg •{" "}
                              {pet.lifeStage === "junior"
                                ? "Anak"
                                : pet.lifeStage === "senior"
                                ? "Senior"
                                : "Dewasa"}
                            </p>
                          </div>
                        </button>

                        <button
                          type="button"
                          onClick={() => removePet(pet.id)}
                          aria-label={`Hapus profil ${pet.name}`}
                          className="p-1 text-[#9CA3AF] hover:text-red-600 transition"
                        >
                          <Trash2 className="size-4" />
                        </button>
                      </div>

                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {pet.concerns.map((cid) => {
                          const meta = PET_CONCERN_OPTIONS.find((o) => o.id === cid);
                          return (
                            <span
                              key={cid}
                              className="rounded-full bg-white px-2.5 py-0.5 text-[10.5px] font-bold text-[#1250B5] border border-[#1250B5]/15"
                            >
                              {meta?.shortLabel ?? cid}
                            </span>
                          );
                        })}
                      </div>

                      <div className="mt-3 flex items-center justify-between border-t border-[#1250B5]/10 pt-2.5 text-[11.5px]">
                        <span className="font-bold text-emerald-700">
                          ✓ {matchCount} produk cocok
                        </span>
                        <Link
                          href={pet.species === "anjing" ? "/anjing" : "/kucing"}
                          onClick={() => {
                            setActivePet(pet.id);
                            setPetProfileModalOpen(false);
                          }}
                          className="inline-flex items-center gap-1 font-extrabold text-[#FF6B00] hover:underline"
                        >
                          <span>Belanja untuk {pet.name}</span>
                          <ArrowRight className="size-3" />
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Add New Pet Form */}
          {isAddFormOpen && (
            <form
              onSubmit={handleSave}
              className="rounded-2xl border border-[#E5E7EB] bg-[#F8FAFC] p-5 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-[15px] font-extrabold text-[#111827]">
                  Daftarkan Profil Anabul Baru
                </h3>
                <div className="flex items-center gap-1.5 text-[11px]">
                  <span className="font-semibold text-[#6B7280]">Isi cepat:</span>
                  <button
                    type="button"
                    onClick={() => applyPreset("mochi")}
                    className="rounded-full bg-[#FFF1E6] px-2.5 py-1 font-extrabold text-[#CC4B00] hover:bg-[#FF6B00] hover:text-white transition"
                  >
                    🐱 Mochi (Persia)
                  </button>
                  <button
                    type="button"
                    onClick={() => applyPreset("bruno")}
                    className="rounded-full bg-[#EBF3FF] px-2.5 py-1 font-extrabold text-[#1250B5] hover:bg-[#1250B5] hover:text-white transition"
                  >
                    🐶 Bruno (Golden)
                  </button>
                </div>
              </div>

              {/* Species Cards */}
              <div className="grid grid-cols-2 gap-3">
                {(
                  [
                    { id: "kucing", label: "Kucing", emoji: "🐱" },
                    { id: "anjing", label: "Anjing", emoji: "🐶" },
                  ] as const
                ).map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      setSpecies(s.id);
                      setWeightKg(s.id === "anjing" ? 12 : 4);
                    }}
                    className={`flex items-center justify-center gap-2 rounded-xl border py-3 text-[14px] font-extrabold transition ${
                      species === s.id
                        ? "border-[#1250B5] bg-[#EBF3FF] text-[#1250B5] ring-2 ring-[#1250B5]/20"
                        : "border-[#E5E7EB] bg-white text-[#4B5563]"
                    }`}
                  >
                    <span className="text-[20px]">{s.emoji}</span>
                    <span>{s.label}</span>
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-[12px] font-bold text-[#374151]">
                    Nama Anabul *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Contoh: Mochi / Milo"
                    className="w-full rounded-xl border border-[#E5E7EB] bg-white px-3.5 py-2 text-[13px] focus:border-[#1250B5] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[12px] font-bold text-[#374151]">
                    Ras / Jenis Bulu
                  </label>
                  <input
                    type="text"
                    value={breed}
                    onChange={(e) => setBreed(e.target.value)}
                    placeholder={
                      species === "kucing"
                        ? "Persia, British Shorthair, Domestik..."
                        : "Golden Retriever, Pomeranian, Poodle..."
                    }
                    className="w-full rounded-xl border border-[#E5E7EB] bg-white px-3.5 py-2 text-[13px] focus:border-[#1250B5] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-[12px] font-bold text-[#374151]">
                    Fase Usia
                  </label>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(
                      [
                        { id: "junior", label: "Anak (<1th)" },
                        { id: "adult", label: "Dewasa" },
                        { id: "senior", label: "Senior (7+)" },
                      ] as const
                    ).map((st) => (
                      <button
                        key={st.id}
                        type="button"
                        onClick={() => setLifeStage(st.id)}
                        className={`rounded-lg py-2 text-[11.5px] font-extrabold transition ${
                          lifeStage === st.id
                            ? "bg-[#0A1D42] text-white"
                            : "border border-[#E5E7EB] bg-white text-[#4B5563]"
                        }`}
                      >
                        {st.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="mb-1 flex justify-between text-[12px] font-bold text-[#374151]">
                    <span>Berat Badan</span>
                    <span className="text-[#FF6B00] font-extrabold">
                      {weightKg} kg
                    </span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={species === "anjing" ? 40 : 12}
                    value={weightKg}
                    onChange={(e) => setWeightKg(Number(e.target.value))}
                    className="mt-2 w-full accent-[#FF6B00] cursor-pointer"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-[12px] font-bold text-[#374151]">
                  Fokus Perawatan / Sensitivitas (Pilih 1 atau lebih)
                </label>
                <div className="flex flex-wrap gap-2">
                  {PET_CONCERN_OPTIONS.map((opt) => {
                    const active = concerns.includes(opt.id);
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => toggleConcern(opt.id)}
                        className={`rounded-full px-3 py-1.5 text-[12px] font-bold transition ${
                          active
                            ? "bg-[#1250B5] text-white shadow-xs"
                            : "border border-[#E5E7EB] bg-white text-[#4B5563] hover:border-[#1250B5]"
                        }`}
                      >
                        {active ? "✓ " : "+ "}
                        {opt.shortLabel}
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#FF6B00] py-3 text-[14px] font-extrabold text-white shadow hover:bg-[#D94E00] transition"
              >
                <Sparkles className="size-4" />
                <span>Simpan &amp; Aktifkan Personalisasi Anabul</span>
              </button>
            </form>
          )}

          {activePet && !isAddFormOpen && (
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-[12.5px] font-bold text-emerald-900">
                ✨ Mode personalisasi untuk <strong>{activePet.name}</strong> sedang
                aktif! Kamu bisa melihat badge hijau{" "}
                <span className="rounded bg-emerald-600 px-1.5 py-0.5 text-[10.5px] text-white">
                  🐾 Cocok untuk {activePet.name}
                </span>{" "}
                di seluruh kartu produk.
              </p>
              <button
                type="button"
                onClick={() => setPetProfileModalOpen(false)}
                className="shrink-0 rounded-full bg-emerald-700 px-5 py-2 text-[12px] font-extrabold text-white hover:bg-emerald-800"
              >
                Lihat Produk
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
