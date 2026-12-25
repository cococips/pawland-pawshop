"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  CheckCircle2,
  ChevronRight,
  Clock,
  FastForward,
  MapPin,
  Package,
  Search,
  Sparkles,
  Truck,
} from "lucide-react";
import { formatRupiah } from "@/lib/format";
import { useHydrated } from "@/hooks/use-hydrated";
import { useShopStore } from "@/store/use-shop-store";

const TIMELINE_STEPS = [
  {
    step: 1,
    title: "Pesanan Dikonfirmasi",
    desc: "Pembayaran terverifikasi & pesanan masuk antrean prioritas.",
  },
  {
    step: 2,
    title: "Dikemas di Gudang Kemang",
    desc: "Tim quality-check memastikan segel utuh & expiry panjang.",
  },
  {
    step: 3,
    title: "Kurir Menjemput Paket",
    desc: "Kurir instan telah ditugaskan mengambil paket dari gudang.",
  },
  {
    step: 4,
    title: "Sedang Diantar ke Alamat",
    desc: "Paket dalam perjalanan menuju alamat penerima.",
  },
  {
    step: 5,
    title: "Tiba di Tujuan",
    desc: "Paket diterima dengan baik — selamat menikmati anabul!",
  },
] as const;

export default function OrderTrackingView() {
  const searchParams = useSearchParams();
  const urlOrderParam = searchParams.get("order") ?? "";

  const { orders, advanceOrderStatus } = useShopStore();
  const mounted = useHydrated();
  const [queryId, setQueryId] = useState(urlOrderParam);
  const [selectedOrderId, setSelectedOrderId] = useState<string>(urlOrderParam);
  const [prevUrlOrder, setPrevUrlOrder] = useState<string>(urlOrderParam);

  if (urlOrderParam !== prevUrlOrder) {
    setPrevUrlOrder(urlOrderParam);
    if (urlOrderParam) {
      setSelectedOrderId(urlOrderParam);
      setQueryId(urlOrderParam);
    }
  }

  const exactMatchedOrder = useMemo(() => {
    if (!mounted || !selectedOrderId.trim()) return null;
    return (
      orders.find(
        (o) => o.id.toLowerCase() === selectedOrderId.trim().toLowerCase()
      ) ?? null
    );
  }, [mounted, orders, selectedOrderId]);

  const notFoundQuery =
    mounted && selectedOrderId.trim().length > 0 && !exactMatchedOrder;

  const activeOrder = useMemo(() => {
    if (!mounted || orders.length === 0) return null;
    return exactMatchedOrder ?? orders[0];
  }, [mounted, orders, exactMatchedOrder]);

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    if (queryId.trim()) {
      setSelectedOrderId(queryId.trim());
    }
  };

  if (!mounted) {
    return <div className="min-h-[65vh] bg-white" />;
  }

  return (
    <div className="mx-auto w-full max-w-[1440px] px-3.5 sm:px-6 py-4 sm:py-8">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-3 sm:mb-4 flex items-center gap-1.5 text-[12px] sm:text-[12.5px]">
        <Link href="/" className="font-semibold text-[#6B7280] hover:text-[#1250B5]">
          Beranda
        </Link>
        <ChevronRight className="size-3.5 text-[#9CA3AF]" />
        <span className="font-extrabold text-[#1250B5]">Lacak Pesanan</span>
      </nav>

      {/* Top Search Banner */}
      <section className="mb-6 sm:mb-8 rounded-[14px] sm:rounded-[16px] bg-gradient-to-r from-[#0A1D42] via-[#1250B5] to-[#175FD4] px-4 py-5 sm:px-11 sm:py-8 text-white shadow-md">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 sm:gap-6">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FF6B00] px-3 py-0.5 sm:py-1 text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider">
              <Truck className="size-3 sm:size-3.5" />
              LIVE ORDER TRACKER
            </span>
            <h1 className="mt-2 sm:mt-2.5 text-[21px] sm:text-[34px] font-extrabold leading-tight">
              Lacak Pengiriman Pesanan Anabul
            </h1>
            <p className="mt-1 sm:mt-1.5 text-[12.5px] sm:text-[14px] text-white/85">
              Pantau posisi kurir instan 2 jam atau status pengemasan gudang secara
              real-time.
            </p>
          </div>

          <form
            onSubmit={handleLookup}
            className="flex w-full lg:w-[400px] items-center rounded-full bg-white p-1.5 shadow-lg"
          >
            <Search className="ml-2.5 sm:ml-3 size-4 sm:size-4.5 text-[#6B7280] shrink-0" />
            <input
              type="text"
              value={queryId}
              onChange={(e) => setQueryId(e.target.value)}
              placeholder="Nomor pesanan (misal: PWL-2026-7901)"
              className="min-w-0 flex-1 bg-transparent px-2.5 sm:px-3 py-1.5 sm:py-2 text-[12.5px] sm:text-[13px] font-bold text-[#111827] focus:outline-none"
            />
            <button
              type="submit"
              className="shrink-0 rounded-full bg-[#FF6B00] px-4 sm:px-5 py-2 text-[12px] sm:text-[12.5px] font-extrabold text-white hover:bg-[#D94E00] transition"
            >
              Lacak
            </button>
          </form>
        </div>
      </section>

      {notFoundQuery && (
        <div className="mb-6 flex items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-[13px] font-bold text-amber-900">
          <span className="flex items-center gap-2">
            <AlertCircle className="size-4.5 shrink-0 text-amber-600" />
            <span>
              Nomor pesanan <strong>{selectedOrderId}</strong> tidak ditemukan.
              Menampilkan pesanan terbaru di akunmu.
            </span>
          </span>
          <button
            type="button"
            onClick={() => {
              setSelectedOrderId("");
              setQueryId("");
            }}
            className="shrink-0 text-[12px] font-extrabold text-[#1250B5] hover:underline"
          >
            Tutup
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        {/* Left: Saved Orders History Selector */}
        <aside className="lg:col-span-4 space-y-3">
          <h2 className="text-[15px] font-extrabold uppercase tracking-wider text-[#4B5563]">
            Pesanan Tersimpan ({orders.length})
          </h2>
          {orders.map((ord) => {
            const isSelected = activeOrder?.id === ord.id;
            return (
              <button
                key={ord.id}
                type="button"
                onClick={() => {
                  setSelectedOrderId(ord.id);
                  setQueryId(ord.id);
                }}
                className={`w-full rounded-[14px] border p-4 text-left transition ${
                  isSelected
                    ? "border-[#1250B5] bg-[#EBF3FF]/70 ring-2 ring-[#1250B5]/20"
                    : "border-[#E5E7EB] bg-white hover:border-[#1250B5]/40"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[13.5px] font-extrabold text-[#1250B5]">
                    {ord.id}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10.5px] font-extrabold ${
                      ord.statusStep === 5
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-[#FFF1E6] text-[#CC4B00]"
                    }`}
                  >
                    {TIMELINE_STEPS[ord.statusStep - 1]?.title}
                  </span>
                </div>
                <p className="mt-1.5 text-[12px] text-[#4B5563]">
                  {ord.createdAtLabel} • {ord.items.length} produk
                </p>
                <p className="mt-1 text-[14.5px] font-extrabold text-[#111827]">
                  {formatRupiah(ord.grandTotal)}
                </p>
              </button>
            );
          })}
        </aside>

        {/* Right: Active Order Live Timeline & Details */}
        {activeOrder && (
          <div className="lg:col-span-8 space-y-6">
            <div className="rounded-[16px] border border-[#E5E7EB] bg-white p-6 sm:p-7 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E5E7EB] pb-5">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[16px] font-extrabold text-[#1250B5]">
                      {activeOrder.id}
                    </span>
                    <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-extrabold text-emerald-800">
                      {activeOrder.paymentMethod}
                    </span>
                  </div>
                  <p className="mt-1 flex items-center gap-1.5 text-[13.5px] font-bold text-[#FF6B00]">
                    <Clock className="size-4" />
                    <span>{activeOrder.etaLabel}</span>
                  </p>
                </div>

                {activeOrder.statusStep < 5 && (
                  <button
                    type="button"
                    onClick={() => advanceOrderStatus(activeOrder.id)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#0A1D42] px-4 py-2 text-[12px] font-extrabold text-white hover:bg-[#1250B5] transition shrink-0"
                  >
                    <FastForward className="size-3.5 text-[#FF6B00]" />
                    <span>Simulasi Tahap Berikutnya</span>
                  </button>
                )}
              </div>

              {/* 5-Step Vertical / Horizontal Timeline */}
              <div className="mt-6 space-y-4">
                {TIMELINE_STEPS.map((st) => {
                  const isDone = st.step < activeOrder.statusStep;
                  const isCurrent = st.step === activeOrder.statusStep;
                  return (
                    <div
                      key={st.step}
                      className={`flex items-start gap-4 rounded-xl border p-4 transition ${
                        isCurrent
                          ? "border-[#FF6B00] bg-[#FFF1E6]/60 ring-1 ring-[#FF6B00]/25"
                          : isDone
                          ? "border-emerald-200 bg-emerald-50/40"
                          : "border-[#F3F4F6] bg-[#F8FAFC] opacity-60"
                      }`}
                    >
                      <span
                        className={`flex size-8 shrink-0 items-center justify-center rounded-full text-[13px] font-extrabold ${
                          isCurrent
                            ? "bg-[#FF6B00] text-white shadow"
                            : isDone
                            ? "bg-emerald-600 text-white"
                            : "bg-[#E5E7EB] text-[#6B7280]"
                        }`}
                      >
                        {isDone ? <CheckCircle2 className="size-4.5" /> : st.step}
                      </span>
                      <div>
                        <p className="text-[14px] font-extrabold text-[#111827]">
                          {st.title}
                        </p>
                        <p className="mt-0.5 text-[12.5px] text-[#4B5563]">
                          {st.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Courier & Address Cards */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-[#E5E7EB] pt-5 text-[13px]">
                <div className="rounded-xl bg-[#F8FAFC] p-4 border border-[#E5E7EB]">
                  <p className="flex items-center gap-1.5 text-[11.5px] font-extrabold uppercase text-[#6B7280]">
                    <MapPin className="size-3.5 text-[#FF6B00]" />
                    Alamat Tujuan
                  </p>
                  <p className="mt-1.5 font-extrabold text-[#111827]">
                    {activeOrder.recipientName} • {activeOrder.phone}
                  </p>
                  <p className="mt-0.5 text-[#4B5563]">{activeOrder.address}</p>
                </div>

                <div className="rounded-xl bg-[#EBF3FF]/60 p-4 border border-[#1250B5]/15">
                  <p className="flex items-center gap-1.5 text-[11.5px] font-extrabold uppercase text-[#1250B5]">
                    <Package className="size-3.5" />
                    Kurir &amp; Cashback
                  </p>
                  <p className="mt-1.5 font-extrabold text-[#111827]">
                    {activeOrder.courierName}
                  </p>
                  <p className="mt-0.5 text-[#4B5563]">
                    {activeOrder.shippingMethod}
                  </p>
                  <p className="mt-1.5 inline-flex items-center gap-1 text-[12px] font-extrabold text-emerald-700">
                    <Sparkles className="size-3.5" />
                    +{formatRupiah(activeOrder.cashbackEarned)} Cashback PawClub
                  </p>
                </div>
              </div>

              {/* Ordered Items List */}
              <div className="mt-6 border-t border-[#E5E7EB] pt-5">
                <h3 className="mb-3 text-[14px] font-extrabold text-[#111827]">
                  Item dalam Paket Ini
                </h3>
                <div className="divide-y divide-[#F3F4F6]">
                  {activeOrder.items.map((item) => (
                    <div
                      key={item.key}
                      className="flex items-center justify-between gap-3 py-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="size-12 rounded-lg border border-[#E5E7EB] bg-white object-contain p-1 shrink-0"
                        />
                        <div className="min-w-0">
                          <Link
                            href={item.slug ? `/produk/${item.slug}` : "/"}
                            className="truncate block text-[13px] font-bold text-[#111827] hover:text-[#1250B5]"
                          >
                            {item.name}
                          </Link>
                          <p className="text-[11.5px] text-[#6B7280]">
                            {item.variantLabel} × {item.quantity}
                          </p>
                        </div>
                      </div>
                      <span className="text-[13.5px] font-extrabold text-[#111827] shrink-0">
                        {formatRupiah(item.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
