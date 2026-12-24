"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock,
  Home,
  MapPin,
  Radio,
  ShieldCheck,
  Sparkles,
  Stethoscope,
} from "lucide-react";
import { JABODETABEK_AREAS, PRODUCTS } from "@/data/home-data";
import { formatRupiah } from "@/lib/format";
import { useShopStore } from "@/store/use-shop-store";
import ProductCard from "@/components/product/ProductCard";

const TIME_SLOTS = [
  { label: "Besok, 09:00", available: true },
  { label: "Besok, 10:30", available: false },
  { label: "Besok, 13:00", available: true },
  { label: "Besok, 15:00", available: true },
  { label: "Sabtu, 09:30", available: true },
  { label: "Sabtu, 14:00", available: false },
] as const;

const TRACKER_STAGES = [
  {
    step: 1,
    label: "Groomer OTW",
    time: "09:42 WIB",
    note: "Groomer Reza menuju alamat kamu membawa peralatan steril UV.",
  },
  {
    step: 2,
    label: "Sesi Mandi & Terapi",
    time: "10:08 WIB",
    note: "Mandi air hangat 37°C + pembersihan telinga & potong kuku aman.",
  },
  {
    step: 3,
    label: "Blow Dry & Styling",
    time: "10:34 WIB",
    note: "Pengeringan low-noise anti-stres hingga lapisan bulu terdalam.",
  },
  {
    step: 4,
    label: "Selesai + Foto",
    time: "10:52 WIB",
    note: "Anabul bersih, wangi chamomile, & laporan kondisi kulit terkirim!",
  },
] as const;

const PACKAGE_PRICES: Record<string, number> = {
  "Paket Basic Grooming": 120_000,
  "Paket Medicated Grooming": 175_000,
  "Paket Spa Bulu Lembut": 220_000,
  "Konsultasi Nutrisi & Kulit": 85_000,
  "Kunjungan Dokter ke Rumah": 250_000,
  "Vaksinasi & Obat Cacing": 320_000,
};

const GROOMING_PACKAGES = [
  {
    id: "basic-grooming",
    badge: "PERAWATAN HARIAN",
    name: "Paket Basic Grooming",
    price: "Rp 120.000",
    unit: "/ sesi kedatangan",
    desc: "Cocok untuk pemeliharaan kebersihan harian anabul sehat tanpa masalah kulit.",
    recommended: false,
    features: [
      "Mandi Sampo Lembut Hypoallergenic",
      "Potong & Kikir Kuku Standar Aman",
      "Pembersihan Telinga & Lap Area Mata",
      "Blow-Dry Kering & Suhu Hangat Rendah",
      "Rapikan Bulu Telapak & Higienis Area",
    ],
  },
  {
    id: "medicated-grooming",
    badge: "REKOMENDASI VET",
    name: "Paket Medicated Grooming",
    price: "Rp 175.000",
    unit: "/ sesi kedatangan",
    desc: "Diformulasikan untuk masalah jamur (ringworm), kutu aktif, ketombe, dan kulit sensitif.",
    recommended: true,
    features: [
      "Seluruh fasilitas Paket Basic Grooming",
      "Terapi Sampo Medis Anti-Jamur / Kutu",
      "Pembersihan Kerak & Kotoran Telinga Detail",
      "Desinfeksi Area Kulit Bermasalah",
      "Laporan Kondisi Kulit oleh Groomer",
    ],
  },
  {
    id: "spa-grooming",
    badge: "PERAWATAN PREMIUM",
    name: "Paket Spa Bulu Lembut",
    price: "Rp 220.000",
    unit: "/ sesi kedatangan",
    desc: "Perawatan relaksasi lengkap agar bulu ekstra lebat, lembut, dan wangi tahan lama.",
    recommended: false,
    features: [
      "Seluruh fasilitas Paket Basic Grooming",
      "Conditioner Sutra & Masker Fur Booster",
      "Pijat Relaksasi Ringan Bebas Stres",
      "Sikat Gigi Enzimatik & Penyegar Mulut",
      "Parfum Organik Bebas Alkohol",
    ],
  },
];

const VET_PACKAGES = [
  {
    id: "vet-consult",
    badge: "KONSULTASI CEPAT",
    name: "Konsultasi Nutrisi & Kulit",
    price: "Rp 85.000",
    unit: "/ sesi 30 menit",
    desc: "Diskusi langsung dengan dokter hewan bersertifikasi mengenai pakan, alergi, atau gejala ringan.",
    recommended: false,
    features: [
      "Evaluasi diet & takaran kalori harian",
      "Rekomendasi pakan terapi & suplemen",
      "Panduan pertolongan pertama di rumah",
      "Ringkasan catatan konsultasi digital",
    ],
  },
  {
    id: "vet-home-visit",
    badge: "PALING DIMINATI",
    name: "Kunjungan Dokter ke Rumah",
    price: "Rp 250.000",
    unit: "/ kunjungan Jabodetabek",
    desc: "Pemeriksaan fisik menyeluruh tanpa membuat anabul stres di perjalanan menuju klinik.",
    recommended: true,
    features: [
      "Cek suhu, detak jantung, & organ vital",
      "Pemeriksaan kulit, telinga, mata, & gigi",
      "Resep obat resmi & edukasi perawatan",
      "Follow-up gratis via WhatsApp selama 3 hari",
    ],
  },
  {
    id: "vet-vaccine",
    badge: "PROTEKSI TAHUNAN",
    name: "Vaksinasi & Obat Cacing",
    price: "Rp 320.000",
    unit: "/ paket lengkap",
    desc: "Vaksin resmi tersegel dingin (cold-chain) plus buku vaksin Pawland.",
    recommended: false,
    features: [
      "Pemeriksaan pra-vaksin oleh Dokter Hewan",
      "Vaksin inti Kucing (F3/F4) atau Anjing (DHPPi)",
      "Pemberian obat cacing sesuai berat badan",
      "Buku vaksin resmi & pengingat booster",
    ],
  },
];

const STEPS = [
  {
    num: "1",
    title: "Pilih Paket Layanan",
    desc: "Tentukan Home Grooming atau Kunjungan Dokter Hewan sesuai kebutuhan anabul.",
  },
  {
    num: "2",
    title: "Tentukan Waktu & Area",
    desc: "Pilih slot jam kedatangan & area Jabodetabek langsung pada form di bawah.",
  },
  {
    num: "3",
    title: "Tim Steril Tiba ke Rumah",
    desc: "Groomer atau dokter hewan datang membawa peralatan steril berstandar klinik.",
  },
  {
    num: "4",
    title: "Anabul Sehat & Wangi",
    desc: "Selesai dalam 45–60 menit tanpa drama perjalanan dan bebas stres!",
  },
];

export default function LayananPageView() {
  const searchParams = useSearchParams();
  const urlTab = searchParams.get("tab") === "vet" ? "vet" : "grooming";

  const { selectedCity, showToast } = useShopStore();
  const [activeTab, setActiveTab] = useState<"grooming" | "vet">(urlTab);
  const [prevUrlTab, setPrevUrlTab] = useState<"grooming" | "vet">(urlTab);
  const [selectedPkg, setSelectedPkg] = useState<string>(
    urlTab === "vet" ? VET_PACKAGES[1].name : GROOMING_PACKAGES[1].name
  );
  const [petName, setPetName] = useState("");
  const [petKind, setPetKind] = useState("Kucing");
  const [coatType, setCoatType] = useState<"pendek" | "panjang">("pendek");
  const [areaOverride, setAreaOverride] = useState<string | null>(null);
  const [scheduleSlot, setScheduleSlot] = useState("Besok, 09:00");
  const [trackerStage, setTrackerStage] = useState<number>(2);
  const [notes, setNotes] = useState("");
  const [submittedBooking, setSubmittedBooking] = useState<{
    pkg: string;
    pet: string;
    area: string;
    slot: string;
    total: number;
  } | null>(null);

  if (urlTab !== prevUrlTab) {
    setPrevUrlTab(urlTab);
    setActiveTab(urlTab);
    setSelectedPkg(
      urlTab === "vet" ? VET_PACKAGES[1].name : GROOMING_PACKAGES[1].name
    );
  }

  const area = areaOverride ?? selectedCity;

  const basePkgPrice = PACKAGE_PRICES[selectedPkg] ?? 175_000;
  const isGroomingPkg = selectedPkg.toLowerCase().includes("grooming") || selectedPkg.toLowerCase().includes("spa");
  const sizeSurcharge = isGroomingPkg
    ? petKind.includes("Besar")
      ? 75_000
      : petKind.includes("Sedang")
      ? 35_000
      : 0
    : 0;
  const coatSurcharge = isGroomingPkg && coatType === "panjang" ? 25_000 : 0;
  const estimatedTotal = basePkgPrice + sizeSurcharge + coatSurcharge;

  const packages = activeTab === "grooming" ? GROOMING_PACKAGES : VET_PACKAGES;
  const groomingProducts = PRODUCTS.filter(
    (p) => p.category === "Grooming" || p.category === "Kesehatan"
  );

  const switchTab = (tab: "grooming" | "vet") => {
    setActiveTab(tab);
    setSelectedPkg(
      tab === "vet" ? VET_PACKAGES[1].name : GROOMING_PACKAGES[1].name
    );
    setSubmittedBooking(null);
  };

  const handleSelectPackage = (pkgName: string) => {
    setSelectedPkg(pkgName);
    setSubmittedBooking(null);
    const formEl = document.getElementById("form-booking-pawland");
    if (formEl) formEl.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <div className="mx-auto w-full max-w-[1440px] px-3.5 sm:px-6 py-4 sm:py-7">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-3 sm:mb-4 flex items-center gap-1.5 text-[12px] sm:text-[12.5px]">
        <Link href="/" className="font-semibold text-[#6B7280] hover:text-[#1250B5]">
          Beranda
        </Link>
        <ChevronRight className="size-3.5 text-[#9CA3AF]" />
        <span className="font-extrabold text-[#FF6B00]">
          Booking Grooming &amp; Dokter
        </span>
      </nav>

      {/* Hero Banner */}
      <section className="relative mb-6 sm:mb-9 overflow-hidden rounded-[14px] sm:rounded-[16px] bg-gradient-to-r from-[#0A1D42] via-[#1250B5] to-[#0C3B8A] px-4 py-5 sm:px-12 sm:py-10 text-white shadow-lg">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-28 hidden lg:block size-[420px] rounded-full bg-[#FF6B00]/90"
        />

        <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-6 sm:gap-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-0.5 sm:px-3.5 sm:py-1 text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider text-[#FFD3B0] backdrop-blur-xs">
              <Sparkles className="size-3 sm:size-3.5" />
              PAWLAND CARE • HOME SERVICE &amp; KLINIK
            </span>
            <h1 className="mt-2 sm:mt-3 text-[22px] sm:text-[38px] font-extrabold leading-[1.15] tracking-tight">
              Booking Home Grooming &amp; Dokter Hewan Profesional
            </h1>
            <p className="mt-2 sm:mt-3 text-[12.5px] sm:text-[15.5px] leading-relaxed text-white/90">
              Solusi perawatan bulu higienis, mandi terapi anti-jamur, hingga
              konsultasi &amp; kunjungan dokter hewan langsung ke rumah Anda se-Jabodetabek.
            </p>

            {/* Quick Stats */}
            <div className="mt-4 sm:mt-6 grid grid-cols-3 gap-3 sm:gap-4 max-w-md border-t border-white/15 pt-3.5 sm:pt-5">
              <div>
                <p className="font-display text-[19px] sm:text-[26px] font-extrabold text-[#FFD3B0]">
                  100%
                </p>
                <p className="text-[11px] sm:text-[11.5px] text-white/80">Alat Steril UV</p>
              </div>
              <div>
                <p className="font-display text-[19px] sm:text-[26px] font-extrabold text-[#FFD3B0]">
                  14.800+
                </p>
                <p className="text-[11px] sm:text-[11.5px] text-white/80">Anabul Tertangani</p>
              </div>
              <div>
                <p className="font-display text-[19px] sm:text-[26px] font-extrabold text-[#FFD3B0]">
                  4.9 / 5
                </p>
                <p className="text-[11px] sm:text-[11.5px] text-white/80">Kepuasan Pemilik</p>
              </div>
            </div>
          </div>

          <div className="relative z-10 hidden sm:flex size-[230px] lg:size-[260px] shrink-0 items-center justify-center overflow-hidden rounded-full border-4 border-white shadow-2xl">
            <img
              src="/images/expert-home-grooming.jpg"
              alt="Layanan Home Grooming & Dokter Hewan Pawland"
              className="size-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Service Mode Switcher + Pricing Cards */}
      <section className="mb-12">
        <div className="mb-7 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="inline-block rounded-full bg-[#FFF1E6] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#CC4B00]">
              PILIH JENIS LAYANAN
            </span>
            <h2 className="mt-2 text-[23px] sm:text-[28px] font-extrabold text-[#111827]">
              {activeTab === "grooming"
                ? "Paket Home Grooming Profesional"
                : "Layanan Konsultasi & Dokter Hewan"}
            </h2>
          </div>

          {/* Toggle Pills: Grooming vs Dokter Hewan */}
          <div className="grid w-full md:w-auto grid-cols-2 rounded-full border border-[#E5E7EB] bg-[#F8FAFC] p-1 sm:p-1.5 shadow-2xs">
            <button
              type="button"
              onClick={() => switchTab("grooming")}
              className={`inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-full px-3 sm:px-5 py-2 sm:py-2.5 text-[12px] sm:text-[13px] font-extrabold transition ${
                activeTab === "grooming"
                  ? "bg-[#1250B5] text-white shadow"
                  : "text-[#4B5563] hover:text-[#111827]"
              }`}
            >
              <Home className="size-3.5 sm:size-4 shrink-0" />
              <span>Home Grooming</span>
            </button>
            <button
              type="button"
              onClick={() => switchTab("vet")}
              className={`inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-full px-3 sm:px-5 py-2 sm:py-2.5 text-[12px] sm:text-[13px] font-extrabold transition ${
                activeTab === "vet"
                  ? "bg-[#FF6B00] text-white shadow"
                  : "text-[#4B5563] hover:text-[#111827]"
              }`}
            >
              <Stethoscope className="size-3.5 sm:size-4 shrink-0" />
              <span className="sm:hidden">Dokter Hewan</span>
              <span className="hidden sm:inline">Tanya &amp; Kunjungan Dokter</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {packages.map((pkg) => {
            const isSelected = selectedPkg === pkg.name;
            return (
              <div
                key={pkg.id}
                className={`relative flex flex-col justify-between rounded-[14px] border p-6 transition ${
                  pkg.recommended
                    ? "border-[#FF6B00] bg-[#FFFBF7] shadow-md ring-1 ring-[#FF6B00]/25"
                    : "border-[#E5E7EB] bg-white shadow-2xs hover:border-[#1250B5]/50"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`rounded-full px-3 py-1 text-[10.5px] font-extrabold tracking-wider ${
                        pkg.recommended
                          ? "bg-[#FF6B00] text-white"
                          : "bg-[#EBF3FF] text-[#1250B5]"
                      }`}
                    >
                      {pkg.badge}
                    </span>
                    {isSelected && (
                      <span className="inline-flex items-center gap-1 text-[11.5px] font-extrabold text-emerald-700">
                        <CheckCircle2 className="size-4" /> Dipilih
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 text-[19px] font-extrabold text-[#111827]">
                    {pkg.name}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-[#4B5563]">
                    {pkg.desc}
                  </p>

                  <div className="my-5 border-y border-[#E5E7EB] py-3.5">
                    <span className="text-[26px] font-extrabold text-[#1250B5]">
                      {pkg.price}
                    </span>
                    <span className="ml-1.5 text-[12.5px] font-semibold text-[#6B7280]">
                      {pkg.unit}
                    </span>
                  </div>

                  <ul className="space-y-2.5">
                    {pkg.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2 text-[13px] font-medium text-[#374151]"
                      >
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-600" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => handleSelectPackage(pkg.name)}
                  className={`mt-6 w-full rounded-full py-3 text-[13.5px] font-extrabold transition ${
                    pkg.recommended
                      ? "bg-[#FF6B00] text-white shadow hover:bg-[#D94E00]"
                      : "bg-[#1250B5] text-white hover:bg-[#0C3B8A]"
                  }`}
                >
                  Pilih Paket Ini
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4-Step Process Strip */}
      <section className="mb-12 rounded-[14px] bg-[#EBF3FF] px-6 py-8 sm:px-10">
        <h2 className="mb-6 text-center text-[20px] sm:text-[24px] font-extrabold text-[#111827]">
          Cara Mudah Pesan Layanan ke Rumah
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {STEPS.map((s) => (
            <div
              key={s.num}
              className="rounded-[12px] bg-white p-5 text-center shadow-2xs"
            >
              <span className="mx-auto flex size-10 items-center justify-center rounded-full bg-[#1250B5] font-display text-[18px] font-extrabold text-white">
                {s.num}
              </span>
              <h3 className="mt-3 text-[14.5px] font-extrabold text-[#111827]">
                {s.title}
              </h3>
              <p className="mt-1 text-[12.5px] leading-relaxed text-[#4B5563]">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* On-Page Interactive Booking Form */}
      <section
        id="form-booking-pawland"
        className="mb-14 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
      >
        <div className="lg:col-span-7 rounded-[14px] border border-[#E5E7EB] bg-white p-6 sm:p-8 shadow-sm">
          <h2 className="text-[21px] font-extrabold text-[#111827]">
            Formulir Jadwal Kunjungan Pawland Care
          </h2>
          <p className="mt-1 text-[13.5px] text-[#6B7280]">
            Isi data singkat anabul Anda — tim kami akan mengonfirmasi dalam 10 menit.
          </p>

          {submittedBooking ? (
            <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
              <div className="flex items-center gap-2.5 text-emerald-700">
                <CheckCircle2 className="size-6 shrink-0" />
                <h3 className="text-[17px] font-extrabold">
                  Booking Berhasil Diajukan!
                </h3>
              </div>
              <div className="mt-4 space-y-1.5 text-[13.5px] text-[#111827]">
                <p>
                  <strong>Paket:</strong> {submittedBooking.pkg}
                </p>
                <p>
                  <strong>Anabul:</strong> {submittedBooking.pet}
                </p>
                <p>
                  <strong>Area Kunjungan:</strong> {submittedBooking.area}
                </p>
                <p>
                  <strong>Slot Jadwal:</strong> {submittedBooking.slot} WIB
                </p>
                <p>
                  <strong>Estimasi Biaya:</strong>{" "}
                  <span className="font-extrabold text-[#FF6B00]">
                    {formatRupiah(submittedBooking.total)}
                  </span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSubmittedBooking(null)}
                className="mt-5 rounded-full bg-[#1250B5] px-6 py-2.5 text-[13px] font-extrabold text-white"
              >
                Buat Jadwal Lainnya
              </button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const petLabel = petName.trim()
                  ? `${petName.trim()} (${petKind})`
                  : petKind;
                setSubmittedBooking({
                  pkg: selectedPkg,
                  pet: petLabel,
                  area,
                  slot: scheduleSlot,
                  total: estimatedTotal,
                });
                showToast(`Jadwal ${selectedPkg} berhasil diajukan!`);
              }}
              className="mt-6 space-y-4"
            >
              <div>
                <label className="mb-1.5 block text-[12.5px] font-bold text-[#374151]">
                  Paket Terpilih
                </label>
                <select
                  value={selectedPkg}
                  onChange={(e) => setSelectedPkg(e.target.value)}
                  className="w-full rounded-xl border border-[#1250B5]/40 bg-[#EBF3FF]/50 px-4 py-2.5 text-[13.5px] font-extrabold text-[#1250B5] focus:border-[#1250B5] focus:outline-none"
                >
                  {[...GROOMING_PACKAGES, ...VET_PACKAGES].map((p) => (
                    <option key={p.id} value={p.name}>
                      {p.name} — {p.price}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="mb-1.5 block text-[12.5px] font-bold text-[#374151]">
                    Nama Anabul
                  </label>
                  <input
                    type="text"
                    required
                    value={petName}
                    onChange={(e) => setPetName(e.target.value)}
                    placeholder="Misal: Mochi / Milo"
                    className="w-full rounded-xl border border-[#E5E7EB] px-4 py-2.5 text-[13.5px] focus:border-[#1250B5] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-[12.5px] font-bold text-[#374151]">
                    Jenis &amp; Ukuran Anabul
                  </label>
                  <select
                    value={petKind}
                    onChange={(e) => setPetKind(e.target.value)}
                    className="w-full rounded-xl border border-[#E5E7EB] px-4 py-2.5 text-[13.5px] focus:border-[#1250B5] focus:outline-none"
                  >
                    <option>Kucing</option>
                    <option>Anjing Ras Kecil (&lt; 10 kg)</option>
                    <option>Anjing Ras Sedang (10–25 kg)</option>
                    <option>Anjing Ras Besar (&gt; 25 kg)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="mb-1.5 block text-[12.5px] font-bold text-[#374151]">
                    Area Kunjungan
                  </label>
                  <select
                    value={area}
                    onChange={(e) => setAreaOverride(e.target.value)}
                    className="w-full rounded-xl border border-[#E5E7EB] px-4 py-2.5 text-[13.5px] focus:border-[#1250B5] focus:outline-none"
                  >
                    {JABODETABEK_AREAS.map((a) => (
                      <option key={a} value={a}>
                        {a}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-[12.5px] font-bold text-[#374151]">
                    Jenis Bulu (Kalkulator Harga Otomatis)
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setCoatType("pendek")}
                      className={`rounded-xl border py-2.5 text-[12px] font-extrabold transition ${
                        coatType === "pendek"
                          ? "border-[#1250B5] bg-[#EBF3FF] text-[#1250B5]"
                          : "border-[#E5E7EB] text-[#4B5563]"
                      }`}
                    >
                      Bulu Pendek
                    </button>
                    <button
                      type="button"
                      onClick={() => setCoatType("panjang")}
                      className={`rounded-xl border py-2.5 text-[12px] font-extrabold transition ${
                        coatType === "panjang"
                          ? "border-[#1250B5] bg-[#EBF3FF] text-[#1250B5]"
                          : "border-[#E5E7EB] text-[#4B5563]"
                      }`}
                    >
                      Bulu Panjang {isGroomingPkg ? "(+25rb)" : ""}
                    </button>
                  </div>
                </div>
              </div>

              {/* Visual Real-Time Time Slot Grid */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label className="text-[12.5px] font-bold text-[#374151]">
                    Pilih Slot Jadwal Real-Time
                  </label>
                  <span className="text-[11px] font-semibold text-[#6B7280]">
                    Hijau: Tersedia • Abu: Penuh
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {TIME_SLOTS.map((slot) => {
                    const selected = scheduleSlot === slot.label;
                    return (
                      <button
                        key={slot.label}
                        type="button"
                        disabled={!slot.available}
                        onClick={() => setScheduleSlot(slot.label)}
                        className={`flex flex-col items-center justify-center rounded-xl border px-3 py-2.5 text-center transition ${
                          !slot.available
                            ? "cursor-not-allowed border-[#E5E7EB] bg-gray-100 text-[#9CA3AF] line-through"
                            : selected
                            ? "border-[#FF6B00] bg-[#FFF1E6] text-[#CC4B00] ring-2 ring-[#FF6B00]/20"
                            : "border-[#E5E7EB] bg-white text-[#111827] hover:border-[#1250B5]"
                        }`}
                      >
                        <span className="text-[12.5px] font-extrabold">
                          {slot.label} WIB
                        </span>
                        <span
                          className={`mt-0.5 text-[10px] font-bold ${
                            !slot.available
                              ? "text-[#9CA3AF]"
                              : selected
                              ? "text-[#FF6B00]"
                              : "text-emerald-600"
                          }`}
                        >
                          {slot.available ? "● Tersedia" : "Penuh"}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Live Price Calculator Summary */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-xl border border-[#1250B5]/20 bg-[#EBF3FF]/70 px-4 py-3">
                <div>
                  <p className="text-[11.5px] font-bold text-[#4B5563]">
                    Estimasi Biaya Otomatis ({petKind} • Bulu{" "}
                    {coatType === "panjang" ? "Panjang" : "Pendek"})
                  </p>
                  <p className="text-[11px] text-[#6B7280]">
                    Paket {formatRupiah(basePkgPrice)}
                    {sizeSurcharge > 0 && ` + Ukuran ${formatRupiah(sizeSurcharge)}`}
                    {coatSurcharge > 0 && ` + Bulu Panjang ${formatRupiah(coatSurcharge)}`}
                  </p>
                </div>
                <p className="text-[22px] font-extrabold text-[#1250B5] shrink-0">
                  {formatRupiah(estimatedTotal)}
                </p>
              </div>

              <div>
                <label className="mb-1.5 block text-[12.5px] font-bold text-[#374151]">
                  Catatan Khusus Kondisi Anabul (Opsional)
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Contoh: Agak sensitif jika disentuh bagian cakar belakang, atau ada kemerahan di kulit punggung..."
                  className="w-full rounded-xl border border-[#E5E7EB] px-4 py-2.5 text-[13.5px] focus:border-[#1250B5] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-[#FF6B00] py-3.5 text-[14.5px] font-extrabold text-white shadow-md transition hover:bg-[#D94E00]"
              >
                Konfirmasi Booking Sekarang
              </button>
            </form>
          )}
        </div>

        {/* Right Info Guarantees + Interactive Live Grooming Tracker Preview */}
        <div className="lg:col-span-5 space-y-5">
          {/* Interactive Preview: Live Grooming Tracker */}
          <div className="rounded-[14px] border border-[#1250B5]/20 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-[10.5px] font-extrabold text-emerald-800">
                <Radio className="size-3.5 animate-pulse text-emerald-600" />
                PRATINJAU LIVE TRACKER
              </span>
              <span className="text-[11px] font-bold text-[#6B7280]">
                Klik tahap untuk simulasi
              </span>
            </div>

            <h3 className="mt-3 text-[17px] font-extrabold text-[#111827]">
              Pantau Progres Grooming Secara Real-Time
            </h3>
            <p className="mt-1 text-[12.5px] text-[#4B5563]">
              Tenang saat anabul dimandikan — kamu dapat notifikasi status tiap
              tahap hingga foto hasil akhir.
            </p>

            <div className="mt-4 space-y-2.5">
              {TRACKER_STAGES.map((st) => {
                const isDone = st.step < trackerStage;
                const isCurrent = st.step === trackerStage;
                return (
                  <button
                    key={st.step}
                    type="button"
                    onClick={() => setTrackerStage(st.step)}
                    className={`flex w-full items-start gap-3 rounded-xl border p-3 text-left transition ${
                      isCurrent
                        ? "border-[#FF6B00] bg-[#FFF1E6]/70 ring-1 ring-[#FF6B00]/30"
                        : isDone
                        ? "border-emerald-200 bg-emerald-50/50"
                        : "border-[#E5E7EB] bg-[#F8FAFC] opacity-80 hover:opacity-100"
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full text-[11px] font-extrabold ${
                        isCurrent
                          ? "bg-[#FF6B00] text-white"
                          : isDone
                          ? "bg-emerald-600 text-white"
                          : "bg-[#E5E7EB] text-[#4B5563]"
                      }`}
                    >
                      {isDone ? "✓" : st.step}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[13px] font-extrabold text-[#111827]">
                          {st.label}
                        </span>
                        <span className="text-[10.5px] font-bold text-[#6B7280]">
                          {st.time}
                        </span>
                      </div>
                      <p className="mt-0.5 text-[11.5px] leading-snug text-[#4B5563]">
                        {st.note}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-[14px] bg-[#0A1D42] p-6 text-white shadow-md">
            <h3 className="text-[18px] font-extrabold">
              Standar Keamanan Pawland Care
            </h3>
            <ul className="mt-4 space-y-3.5 text-[13.5px] text-white/90">
              <li className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 size-5 shrink-0 text-[#FF6B00]" />
                <span>
                  <strong>Protokol Anti-Trauma:</strong> Penanganan lembut tanpa
                  kekerasan &amp; pengeringan low-noise.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Calendar className="mt-0.5 size-5 shrink-0 text-[#FF6B00]" />
                <span>
                  <strong>Gratis Reschedule:</strong> Perubahan jadwal fleksibel
                  hingga H-4 jam sebelum sesi dimulai.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-5 shrink-0 text-[#FF6B00]" />
                <span>
                  <strong>Klinik &amp; Salon Pusat:</strong> Ruko Graha Pawland No.
                  8, Jl. Kemang Raya No. 42, Jakarta Selatan.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 size-5 shrink-0 text-[#FF6B00]" />
                <span>
                  <strong>Jam Operasional:</strong> Setiap hari pukul 08.00 – 21.00
                  WIB (termasuk akhir pekan).
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Recommended Grooming & Care Products */}
      <section>
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-[20px] sm:text-[23px] font-extrabold text-[#111827]">
            Produk Perawatan Mandiri Rekomendasi Groomer
          </h2>
          <Link
            href="/kesehatan"
            className="text-[13px] font-extrabold text-[#1250B5] hover:underline"
          >
            Lihat Semua →
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {groomingProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
