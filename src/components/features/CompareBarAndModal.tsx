"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Scale,
  ShoppingCart,
  Star,
  Truck,
  X,
  Zap,
} from "lucide-react";
import { PRODUCTS } from "@/data/home-data";
import { getProductDetailExtra } from "@/data/product-details";
import { getUnitCostPerKg } from "@/lib/pet-matching";
import { formatRupiah } from "@/lib/format";
import { useHydrated } from "@/hooks/use-hydrated";
import { useShopStore } from "@/store/use-shop-store";

export default function CompareBarAndModal() {
  const {
    compareIds,
    isCompareModalOpen,
    toggleCompare,
    clearCompare,
    setCompareModalOpen,
    addToCart,
    setCartOpen,
  } = useShopStore();

  const mounted = useHydrated();

  const comparedProducts = useMemo(
    () =>
      compareIds
        .map((id) => PRODUCTS.find((p) => p.id === id))
        .filter((p): p is NonNullable<typeof p> => Boolean(p)),
    [compareIds]
  );

  // Determine best unit cost product id
  const bestValueId = useMemo(() => {
    if (comparedProducts.length < 2) return null;
    let bestId: string | null = null;
    let bestNum = Infinity;
    comparedProducts.forEach((p) => {
      const uc = getUnitCostPerKg(p, 0);
      if (uc.numeric !== null && uc.numeric < bestNum) {
        bestNum = uc.numeric;
        bestId = p.id;
      }
    });
    return bestId;
  }, [comparedProducts]);

  if (!mounted || comparedProducts.length === 0) return null;

  return (
    <>
      {/* Floating Compare Dock at Bottom Center */}
      {!isCompareModalOpen && (
        <div className="fixed bottom-20 lg:bottom-4 left-1/2 z-40 w-[94%] max-w-3xl -translate-x-1/2 rounded-2xl border border-[#1250B5]/25 bg-[#0A1D42]/95 px-4 py-3 text-white shadow-2xl backdrop-blur-md">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-3 overflow-x-auto no-scrollbar w-full sm:w-auto">
              <div className="flex items-center gap-1.5 shrink-0">
                <Scale className="size-4 text-[#FF6B00]" />
                <span className="text-[12px] font-extrabold">
                  Bandingkan ({comparedProducts.length}/3)
                </span>
              </div>

              <div className="flex items-center gap-2">
                {comparedProducts.map((p) => (
                  <div
                    key={p.id}
                    className="flex items-center gap-1.5 rounded-full bg-white/10 pl-1.5 pr-2 py-1 text-[11px] font-bold"
                  >
                    <img
                      src={p.image}
                      alt={p.name}
                      className="size-6 rounded-full bg-white object-contain p-0.5"
                    />
                    <span className="max-w-[96px] truncate">{p.name}</span>
                    <button
                      type="button"
                      onClick={() => toggleCompare(p.id)}
                      className="rounded-full p-0.5 text-white/70 hover:text-white"
                      aria-label={`Hapus ${p.name} dari perbandingan`}
                    >
                      <X className="size-3" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0 w-full sm:w-auto justify-end">
              <button
                type="button"
                onClick={clearCompare}
                className="rounded-full px-3 py-1.5 text-[11.5px] font-bold text-white/75 hover:text-white"
              >
                Reset
              </button>
              <button
                type="button"
                onClick={() => setCompareModalOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#FF6B00] px-4 py-2 text-[12px] font-extrabold text-white shadow hover:bg-[#D94E00] transition"
              >
                <span>Bandingkan Sekarang</span>
                <ArrowRight className="size-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Side-by-Side Comparison Table Modal */}
      {isCompareModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6">
          <div
            onClick={() => setCompareModalOpen(false)}
            className="fixed inset-0 bg-[#0A1D42]/70 backdrop-blur-xs"
          />
          <div className="relative z-10 flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between bg-[#1250B5] px-6 py-4 text-white">
              <div className="flex items-center gap-2.5">
                <Scale className="size-5 text-[#FFD3B0]" />
                <div>
                  <h2 className="text-[17px] font-extrabold">
                    Perbandingan Produk Side-by-Side
                  </h2>
                  <p className="text-[11.5px] text-white/80">
                    Bandingkan harga per kg, profil nutrisi, &amp; pengiriman secara objektif
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={clearCompare}
                  className="rounded-full bg-white/10 px-3 py-1.5 text-[12px] font-bold hover:bg-white/20"
                >
                  Hapus Semua
                </button>
                <button
                  type="button"
                  onClick={() => setCompareModalOpen(false)}
                  className="rounded-full bg-white/15 p-1.5 hover:bg-white/25"
                >
                  <X className="size-5" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-auto p-5">
              <div className="min-w-[640px]">
                <table className="w-full border-collapse text-left text-[13px]">
                  <thead>
                    <tr className="border-b border-[#E5E7EB]">
                      <th className="w-40 py-3 pr-4 align-bottom text-[12px] font-extrabold uppercase tracking-wider text-[#6B7280]">
                        Spesifikasi
                      </th>
                      {comparedProducts.map((p) => (
                        <th key={p.id} className="w-1/3 p-3 align-top">
                          <div className="relative rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] p-3 text-center">
                            <button
                              type="button"
                              onClick={() => toggleCompare(p.id)}
                              className="absolute right-2 top-2 rounded-full bg-white p-1 text-[#9CA3AF] hover:text-red-600 shadow-2xs"
                              aria-label="Hapus dari perbandingan"
                            >
                              <X className="size-3.5" />
                            </button>
                            <img
                              src={p.image}
                              alt={p.name}
                              className="mx-auto h-28 w-auto object-contain"
                            />
                            <p className="mt-2 text-[11px] font-extrabold text-[#1250B5]">
                              {p.brand}
                            </p>
                            <Link
                              href={`/produk/${p.slug}`}
                              onClick={() => setCompareModalOpen(false)}
                              className="mt-0.5 line-clamp-2 text-[13.5px] font-extrabold text-[#111827] hover:text-[#1250B5]"
                            >
                              {p.name}
                            </Link>
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-[#F3F4F6]">
                    {/* Harga */}
                    <tr>
                      <td className="py-3.5 pr-4 font-extrabold text-[#374151]">
                        Harga Mulai
                      </td>
                      {comparedProducts.map((p) => (
                        <td key={p.id} className="p-3 text-center">
                          <p className="text-[18px] font-extrabold text-[#FF6B00]">
                            {formatRupiah(p.variants[0].price)}
                          </p>
                          {p.variants[0].originalPrice && (
                            <p className="text-[11.5px] text-[#9CA3AF] line-through">
                              {formatRupiah(p.variants[0].originalPrice)}
                            </p>
                          )}
                        </td>
                      ))}
                    </tr>

                    {/* Harga per Satuan (Rp / kg) */}
                    <tr className="bg-[#F8FAFC]">
                      <td className="py-3.5 pr-4 font-extrabold text-[#374151]">
                        Harga per Satuan
                      </td>
                      {comparedProducts.map((p) => {
                        const uc = getUnitCostPerKg(p, 0);
                        const isBest = p.id === bestValueId;
                        return (
                          <td key={p.id} className="p-3 text-center">
                            <p className="font-extrabold text-[#111827]">
                              {uc.display}
                            </p>
                            {isBest && (
                              <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10.5px] font-extrabold text-emerald-800">
                                <Award className="size-3" /> Nilai Paling Hemat
                              </span>
                            )}
                          </td>
                        );
                      })}
                    </tr>

                    {/* Rating */}
                    <tr>
                      <td className="py-3.5 pr-4 font-extrabold text-[#374151]">
                        Rating &amp; Ulasan
                      </td>
                      {comparedProducts.map((p) => (
                        <td key={p.id} className="p-3 text-center font-bold">
                          <span className="inline-flex items-center gap-1">
                            <Star className="size-4 fill-[#FACC15] text-[#FACC15]" />
                            {p.rating.toFixed(1)} ({p.reviewCount})
                          </span>
                        </td>
                      ))}
                    </tr>

                    {/* Kemasan */}
                    <tr className="bg-[#F8FAFC]">
                      <td className="py-3.5 pr-4 font-extrabold text-[#374151]">
                        Opsi Kemasan
                      </td>
                      {comparedProducts.map((p) => (
                        <td key={p.id} className="p-3 text-center">
                          <div className="flex flex-wrap justify-center gap-1">
                            {p.variants.map((v) => (
                              <span
                                key={v.label}
                                className="rounded bg-[#0A1D42] px-2 py-0.5 text-[10.5px] font-extrabold text-white"
                              >
                                {v.label}
                              </span>
                            ))}
                          </div>
                        </td>
                      ))}
                    </tr>

                    {/* Pengiriman */}
                    <tr>
                      <td className="py-3.5 pr-4 font-extrabold text-[#374151]">
                        Estimasi Kirim
                      </td>
                      {comparedProducts.map((p) => (
                        <td key={p.id} className="p-3 text-center">
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#EBF3FF] px-3 py-1 text-[11.5px] font-bold text-[#1250B5]">
                            {p.deliveryLabel === "Kirim Instan 2 Jam" ? (
                              <Zap className="size-3.5 fill-[#1250B5]" />
                            ) : (
                              <Truck className="size-3.5" />
                            )}
                            {p.deliveryLabel}
                          </span>
                        </td>
                      ))}
                    </tr>

                    {/* Nutrisi Utama */}
                    <tr className="bg-[#F8FAFC]">
                      <td className="py-3.5 pr-4 font-extrabold text-[#374151] align-top">
                        Profil Nutrisi / Kualitas
                      </td>
                      {comparedProducts.map((p) => {
                        const extra = getProductDetailExtra(p);
                        return (
                          <td key={p.id} className="p-3 align-top">
                            <ul className="space-y-1.5 text-[12px]">
                              {extra.nutritionMetrics.slice(0, 3).map((m) => (
                                <li
                                  key={m.label}
                                  className="flex justify-between gap-2"
                                >
                                  <span className="text-[#6B7280]">{m.label}</span>
                                  <span className="font-extrabold text-[#1250B5]">
                                    {m.value}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </td>
                        );
                      })}
                    </tr>

                    {/* Keunggulan */}
                    <tr>
                      <td className="py-3.5 pr-4 font-extrabold text-[#374151] align-top">
                        Keunggulan Utama
                      </td>
                      {comparedProducts.map((p) => (
                        <td key={p.id} className="p-3 align-top">
                          <ul className="space-y-1.5 text-[12px] text-[#374151]">
                            {p.highlights.map((h) => (
                              <li key={h} className="flex items-start gap-1.5">
                                <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-emerald-600" />
                                <span>{h}</span>
                              </li>
                            ))}
                          </ul>
                        </td>
                      ))}
                    </tr>

                    {/* Action Row */}
                    <tr>
                      <td className="py-4 pr-4" />
                      {comparedProducts.map((p) => (
                        <td key={p.id} className="p-3 text-center">
                          <button
                            type="button"
                            onClick={() => {
                              addToCart(p, 0, 1);
                              setCompareModalOpen(false);
                              setCartOpen(true);
                            }}
                            className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#FF6B00] py-2.5 text-[12.5px] font-extrabold text-white shadow hover:bg-[#D94E00]"
                          >
                            <ShoppingCart className="size-4" />
                            <span>+ Keranjang</span>
                          </button>
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
