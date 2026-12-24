"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  Copy,
  Flame,
  Ticket,
} from "lucide-react";
import { PRODUCTS, VALUE_TIERS } from "@/data/home-data";
import { useHydrated } from "@/hooks/use-hydrated";
import { useShopStore } from "@/store/use-shop-store";
import ProductCard from "@/components/product/ProductCard";

const VOUCHERS = [
  {
    code: "PAWFEST25",
    title: "Diskon 25% Paw Fest",
    desc: "Khusus pakan & snack terlaris min. belanja Rp 150.000",
    accent: "bg-[#FF6B00]",
  },
  {
    code: "HEMATKARUNG150",
    title: "Potongan Rp 150.000 Karung Besar",
    desc: "Untuk pembelian pakan 7kg–12kg Royal Canin, Pro Plan, & TOTW",
    accent: "bg-[#1250B5]",
  },
  {
    code: "FIRSTPAW20",
    title: "Order Pertama 20% Off",
    desc: "Berlaku untuk member baru PawClub tanpa minimum transaksi",
    accent: "bg-[#0A1D42]",
  },
];

export default function PromoPageView() {
  const searchParams = useSearchParams();
  const urlMax = Number(searchParams.get("maxPrice")) || 0;

  const { tierPromoClaimed, claimTierPromo, showToast } = useShopStore();
  const mounted = useHydrated();
  const [budgetCap, setBudgetCap] = useState<number>(urlMax);
  const [prevUrlMax, setPrevUrlMax] = useState<number>(urlMax);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [secondsLeft, setSecondsLeft] = useState<number>(4 * 3600 + 18 * 60 + 52);

  if (urlMax !== prevUrlMax) {
    setPrevUrlMax(urlMax);
    setBudgetCap(urlMax);
  }

  useEffect(() => {
    const interval = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 4 * 3600 + 18 * 60 + 52));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const hours = String(Math.floor(secondsLeft / 3600)).padStart(2, "0");
  const minutes = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, "0");
  const seconds = String(secondsLeft % 60).padStart(2, "0");

  const handleCopy = (code: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(code).catch(() => {});
    }
    setCopiedCode(code);
    showToast(`Kode voucher ${code} disalin! Gunakan saat checkout.`);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const promoProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      if (budgetCap > 0) {
        return p.variants.some((v) => v.price <= budgetCap);
      }
      return p.discountPercent > 0;
    }).sort((a, b) => b.discountPercent - a.discountPercent);
  }, [budgetCap]);

  return (
    <div className="mx-auto w-full max-w-[1440px] px-3.5 sm:px-6 py-4 sm:py-7">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-3 sm:mb-4 flex items-center gap-1.5 text-[12px] sm:text-[12.5px]">
        <Link href="/" className="font-semibold text-[#6B7280] hover:text-[#1250B5]">
          Beranda
        </Link>
        <ChevronRight className="size-3.5 text-[#9CA3AF]" />
        <span className="font-extrabold text-[#1250B5]">Promo Spesial</span>
      </nav>

      {/* Main Tiered Promo Banner */}
      <section className="mb-5 sm:mb-7 rounded-[14px] bg-gradient-to-r from-[#FF6B00] via-[#EA580C] to-[#C84300] px-4 py-5 sm:px-11 sm:py-7 text-white shadow-md">
        <div className="flex flex-col xl:flex-row items-center justify-between gap-4 sm:gap-6">
          <div className="text-center xl:text-left">
            <div className="flex flex-wrap items-center justify-center xl:justify-start gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-3 py-0.5 sm:px-3.5 sm:py-1 text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider">
                <Flame className="size-3 sm:size-3.5" />
                12.12 PAW FEST
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0A1D42]/90 px-3 py-0.5 sm:px-3.5 sm:py-1 text-[10.5px] sm:text-[11.5px] font-extrabold text-[#FFD3B0]">
                <Clock className="size-3 sm:size-3.5 text-[#FF6B00]" />
                <span>Berakhir</span>
                <span className="font-mono tracking-wider text-white">
                  {mounted ? `${hours}:${minutes}:${seconds}` : "04:18:52"}
                </span>
              </span>
            </div>
            <h1 className="mt-2 sm:mt-2.5 text-[21px] sm:text-[34px] font-extrabold leading-tight">
              Belanja Banyak, Makin Hemat Hingga 10%
            </h1>
            <p className="mt-1 sm:mt-1.5 text-[12.5px] sm:text-[14px] text-white/90">
              Otomatis memotong subtotal keranjang kamu untuk semua brand di Pawland.
            </p>
          </div>

          <div className="grid w-full sm:w-auto grid-cols-3 gap-2.5 sm:gap-4">
            {[
              { min: "Min. Rp 500rb", off: "DISKON 5%" },
              { min: "Min. Rp 750rb", off: "DISKON 8%" },
              { min: "Min. Rp 1 Juta", off: "DISKON 10%" },
            ].map((t) => (
              <div
                key={t.off}
                className="rounded-[10px] bg-white px-3 sm:px-6 py-3 text-center shadow-xs"
              >
                <p className="text-[11px] sm:text-[12px] font-semibold text-[#4B5563]">
                  {t.min}
                </p>
                <p className="text-[14px] sm:text-[19px] font-extrabold text-[#1250B5]">
                  {t.off}
                </p>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={claimTierPromo}
            className={`inline-flex shrink-0 items-center gap-2 rounded-full px-7 py-3 text-[13.5px] font-extrabold text-white shadow-md transition ${
              mounted && tierPromoClaimed
                ? "bg-emerald-700"
                : "bg-[#0A1D42] hover:bg-[#102A5E]"
            }`}
          >
            {mounted && tierPromoClaimed && <CheckCircle2 className="size-4" />}
            <span>
              {mounted && tierPromoClaimed
                ? "Diskon Aktif di Keranjang"
                : "Klaim Diskon Otomatis"}
            </span>
          </button>
        </div>
      </section>

      {/* Copyable Voucher Cards */}
      <section className="mb-9">
        <h2 className="mb-4 flex items-center gap-2 text-[19px] sm:text-[22px] font-extrabold text-[#111827]">
          <Ticket className="size-5 text-[#FF6B00]" />
          <span>Voucher Eksklusif Siap Pakai</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {VOUCHERS.map((v) => (
            <div
              key={v.code}
              className="flex flex-col justify-between rounded-[12px] border border-[#E5E7EB] bg-white p-5 shadow-2xs"
            >
              <div>
                <span
                  className={`inline-block rounded-full px-3 py-1 text-[11px] font-extrabold text-white ${v.accent}`}
                >
                  KODE: {v.code}
                </span>
                <h3 className="mt-3 text-[16px] font-extrabold text-[#111827]">
                  {v.title}
                </h3>
                <p className="mt-1 text-[13px] text-[#4B5563]">{v.desc}</p>
              </div>

              <button
                type="button"
                onClick={() => handleCopy(v.code)}
                className="mt-4 inline-flex items-center justify-center gap-2 rounded-full border border-[#1250B5] py-2 text-[12.5px] font-extrabold text-[#1250B5] hover:bg-[#1250B5] hover:text-white transition"
              >
                {copiedCode === v.code ? (
                  <>
                    <Check className="size-4" />
                    <span>Kode Disalin!</span>
                  </>
                ) : (
                  <>
                    <Copy className="size-4" />
                    <span>Salin Kode Voucher</span>
                  </>
                )}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Budget Filter Tabs + Discounted Products Grid */}
      <section>
        <div className="mb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="text-[19px] sm:text-[22px] font-extrabold text-[#111827]">
            {budgetCap > 0
              ? `Produk Pilihan Di Bawah Rp ${budgetCap / 1000}rb`
              : "Semua Produk Diskon Terbesar"}
          </h2>

          <div className="flex overflow-x-auto no-scrollbar sm:flex-wrap gap-2 pb-1 sm:pb-0">
            <button
              type="button"
              onClick={() => setBudgetCap(0)}
              className={`shrink-0 rounded-full px-4 py-1.5 text-[12px] font-extrabold transition ${
                budgetCap === 0
                  ? "bg-[#1250B5] text-white"
                  : "border border-[#E5E7EB] bg-white text-[#4B5563] hover:border-[#1250B5]"
              }`}
            >
              Semua Promo
            </button>
            {VALUE_TIERS.map((tier) => (
              <button
                key={tier.id}
                type="button"
                onClick={() => setBudgetCap(tier.maxPrice)}
                className={`shrink-0 rounded-full px-4 py-1.5 text-[12px] font-extrabold transition ${
                  budgetCap === tier.maxPrice
                    ? "bg-[#FF6B00] text-white shadow-xs"
                    : "border border-[#E5E7EB] bg-white text-[#4B5563] hover:border-[#FF6B00]"
                }`}
              >
                ≤ {tier.priceLabel}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6 gap-2.5 sm:gap-4">
          {promoProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
