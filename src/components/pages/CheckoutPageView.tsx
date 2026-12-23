"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronRight,
  CreditCard,
  MapPin,
  Package,
  QrCode,
  RefreshCw,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Store,
  Tag,
  Truck,
  Wallet,
  Zap,
} from "lucide-react";
import { JABODETABEK_AREAS } from "@/data/home-data";
import { formatRupiah, generateOrderId, getTierDiscountRate } from "@/lib/format";
import { useHydrated } from "@/hooks/use-hydrated";
import { useShopStore, type OrderRecord } from "@/store/use-shop-store";

const FREE_SHIPPING_MIN = 250_000;

const SHIPPING_OPTIONS = [
  {
    id: "instant",
    label: "GoSend / GrabExpress Instant",
    eta: "Tiba dalam 1–2 Jam",
    baseCost: 22_000,
    freeEligible: true,
    icon: "zap" as const,
  },
  {
    id: "sameday",
    label: "Same-Day Courier Jabodetabek",
    eta: "Tiba Hari Ini (4–6 Jam)",
    baseCost: 15_000,
    freeEligible: true,
    icon: "truck" as const,
  },
  {
    id: "reguler",
    label: "Reguler J&T / SiCepat",
    eta: "Estimasi 1–2 Hari Kerja",
    baseCost: 12_000,
    freeEligible: true,
    icon: "package" as const,
  },
  {
    id: "pickup",
    label: "Ambil Sendiri di Toko Kemang",
    eta: "Siap diambil dalam 30 menit",
    baseCost: 0,
    freeEligible: true,
    icon: "store" as const,
  },
] as const;

const PAYMENT_GROUPS = [
  {
    id: "qris",
    title: "QRIS Instan (Paling Cepat)",
    subtitle: "Scan via BCA, Mandiri, GoPay, OVO, DANA, ShopeePay",
    badge: "REKOMENDASI",
    subOptions: ["QRIS Instan"],
  },
  {
    id: "va",
    title: "Transfer Virtual Account",
    subtitle: "Verifikasi otomatis tanpa perlu upload bukti",
    subOptions: ["BCA Virtual Account", "Mandiri Virtual Account", "BRI Virtual Account"],
  },
  {
    id: "ewallet",
    title: "E-Wallet",
    subtitle: "Bayar langsung dari saldo dompet digital",
    subOptions: ["GoPay", "OVO"],
  },
  {
    id: "cod",
    title: "Bayar di Tempat (COD)",
    subtitle: "Khusus kurir resmi Pawland area Jabodetabek",
    subOptions: ["COD (Tunai / QRIS Kurir)"],
  },
] as const;

function computeVoucherDiscount(code: string, subtotal: number): {
  valid: boolean;
  amount: number;
  message: string;
} {
  const clean = code.trim().toUpperCase();
  if (!clean) return { valid: false, amount: 0, message: "" };
  if (clean === "PAWFEST25") {
    if (subtotal < 150_000) {
      return {
        valid: false,
        amount: 0,
        message: "PAWFEST25 berlaku min. belanja Rp 150.000",
      };
    }
    const amt = Math.min(75_000, Math.round(subtotal * 0.25));
    return {
      valid: true,
      amount: amt,
      message: `PAWFEST25 aktif! Hemat ${formatRupiah(amt)}`,
    };
  }
  if (clean === "HEMATKARUNG150") {
    if (subtotal < 500_000) {
      return {
        valid: false,
        amount: 0,
        message: "HEMATKARUNG150 berlaku min. belanja Rp 500.000",
      };
    }
    return {
      valid: true,
      amount: 150_000,
      message: "HEMATKARUNG150 aktif! Potongan langsung Rp 150.000",
    };
  }
  if (clean === "FIRSTPAW20") {
    const amt = Math.min(50_000, Math.round(subtotal * 0.2));
    return {
      valid: true,
      amount: amt,
      message: `FIRSTPAW20 aktif! Hemat ${formatRupiah(amt)}`,
    };
  }
  return {
    valid: false,
    amount: 0,
    message: "Kode tidak dikenal. Coba PAWFEST25, FIRSTPAW20, atau HEMATKARUNG150.",
  };
}

export default function CheckoutPageView() {
  const {
    cart,
    selectedCity,
    tierPromoClaimed,
    claimTierPromo,
    placeOrder,
  } = useShopStore();

  const mounted = useHydrated();

  // Address Form
  const [recipientName, setRecipientName] = useState("");
  const [phone, setPhone] = useState("");
  const [cityOverride, setCityOverride] = useState<string | null>(null);
  const [address, setAddress] = useState("");
  const [courierNote, setCourierNote] = useState("");

  // Shipping, Voucher & Payment
  const [shippingId, setShippingId] =
    useState<(typeof SHIPPING_OPTIONS)[number]["id"]>("instant");
  const [paymentGroup, setPaymentGroup] =
    useState<(typeof PAYMENT_GROUPS)[number]["id"]>("qris");
  const [paymentSub, setPaymentSub] = useState<string>("QRIS Instan");
  const [voucherInput, setVoucherInput] = useState("");
  const [appliedVoucher, setAppliedVoucher] = useState("");

  // Completed Order State
  const [completedOrder, setCompletedOrder] = useState<OrderRecord | null>(null);

  if (!mounted) {
    return <div className="min-h-[65vh] bg-white" />;
  }

  const city = cityOverride ?? selectedCity;

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tierRate = getTierDiscountRate(subtotal, tierPromoClaimed);
  const tierDiscount = Math.round(subtotal * tierRate);
  const voucherCheck = computeVoucherDiscount(appliedVoucher, subtotal);
  const voucherDiscount = voucherCheck.valid ? voucherCheck.amount : 0;

  const selectedShip =
    SHIPPING_OPTIONS.find((s) => s.id === shippingId) ?? SHIPPING_OPTIONS[0];
  const isFreeShipping =
    selectedShip.baseCost === 0 || subtotal >= FREE_SHIPPING_MIN;
  const finalShippingCost = isFreeShipping ? 0 : selectedShip.baseCost;

  const totalDiscount = tierDiscount + voucherDiscount;
  const grandTotal = Math.max(0, subtotal - totalDiscount + finalShippingCost);
  const cashbackEarned = Math.round(grandTotal * 0.03);

  const fillDemoAddress = () => {
    setRecipientName("Nadia Rahmawati");
    setPhone("0812-8899-4455");
    setCityOverride(selectedCity);
    setAddress(
      `Jl. Kemang Selatan VIII No. 24, RT 04/RW 02, ${selectedCity}`
    );
    setCourierNote("Rumah pagar abu-abu, titip ke pos satpam jika sedang rapat.");
  };

  const handleApplyVoucher = (codeToUse?: string) => {
    const target = (codeToUse ?? voucherInput).trim().toUpperCase();
    setVoucherInput(target);
    setAppliedVoucher(target);
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    const orderId = generateOrderId();
    const newOrder: OrderRecord = {
      id: orderId,
      createdAtLabel: "Baru saja",
      recipientName: recipientName.trim() || "Sahabat Bulu Pawland",
      phone: phone.trim() || "0812-0000-0000",
      city,
      address: address.trim() || `Area ${city}`,
      shippingMethod: `${selectedShip.label} (${selectedShip.eta})`,
      shippingCost: finalShippingCost,
      paymentMethod: paymentSub,
      voucherCode: voucherCheck.valid ? appliedVoucher : undefined,
      subtotal,
      discountTotal: totalDiscount,
      grandTotal,
      cashbackEarned,
      statusStep: 2,
      courierName:
        shippingId === "pickup"
          ? "Pick-Up Toko Kemang (Konter Utama)"
          : "Menunggu Penjemputan Kurir Pawland",
      etaLabel:
        shippingId === "instant"
          ? "Estimasi tiba dalam 1–2 jam"
          : selectedShip.eta,
      items: [...cart],
    };

    placeOrder(newOrder);
    setCompletedOrder(newOrder);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // STEP 3: ORDER CONFIRMATION & PAYMENT SUCCESS SCREEN
  if (completedOrder) {
    return (
      <div className="mx-auto w-full max-w-3xl px-4 sm:px-6 py-10 sm:py-14">
        <div className="overflow-hidden rounded-[18px] border border-[#E5E7EB] bg-white shadow-lg">
          <div className="bg-gradient-to-r from-[#1250B5] via-[#0C3B8A] to-[#0A1D42] px-6 py-8 text-center text-white">
            <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-emerald-500 text-white shadow-lg">
              <CheckCircle2 className="size-9" />
            </span>
            <p className="mt-4 text-[12px] font-extrabold uppercase tracking-widest text-[#FFD3B0]">
              PESANAN BERHASIL DIBUAT
            </p>
            <h1 className="mt-1 text-[26px] sm:text-[32px] font-extrabold">
              Terima Kasih, {completedOrder.recipientName}!
            </h1>
            <p className="mt-1.5 text-[14px] text-white/85">
              Nomor Pesanan:{" "}
              <strong className="rounded bg-white/15 px-2.5 py-0.5 font-mono text-white">
                {completedOrder.id}
              </strong>
            </p>
          </div>

          <div className="p-6 sm:p-8 space-y-6">
            {/* Payment Visual Instruction Card */}
            <div className="flex flex-col sm:flex-row items-center gap-5 rounded-2xl border border-[#1250B5]/20 bg-[#EBF3FF]/60 p-5">
              <div className="flex size-24 shrink-0 flex-col items-center justify-center rounded-xl bg-white p-2 text-[#0A1D42] shadow-xs border border-[#E5E7EB]">
                <QrCode className="size-16 stroke-[1.7]" />
                <span className="mt-0.5 text-[9px] font-extrabold text-[#1250B5]">
                  PAWLAND PAY
                </span>
              </div>
              <div className="text-center sm:text-left">
                <span className="inline-block rounded-full bg-emerald-100 px-3 py-0.5 text-[11px] font-extrabold text-emerald-800">
                  Metode: {completedOrder.paymentMethod}
                </span>
                <p className="mt-1.5 text-[13.5px] font-bold text-[#111827]">
                  Total Pembayaran:{" "}
                  <span className="text-[19px] font-extrabold text-[#FF6B00]">
                    {formatRupiah(completedOrder.grandTotal)}
                  </span>
                </p>
                <p className="mt-1 text-[12px] text-[#4B5563]">
                  Pesananmu sudah diteruskan ke gudang Pawland Kemang &amp; berhak
                  mendapat{" "}
                  <strong className="text-[#1250B5]">
                    +{formatRupiah(completedOrder.cashbackEarned)} Cashback PawClub
                  </strong>
                  .
                </p>
              </div>
            </div>

            {/* Order Details Summary */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-xl bg-[#F8FAFC] p-4 border border-[#E5E7EB] text-[13px]">
              <div>
                <p className="text-[11px] font-extrabold uppercase text-[#6B7280]">
                  Alamat Pengiriman
                </p>
                <p className="mt-1 font-bold text-[#111827]">
                  {completedOrder.recipientName} ({completedOrder.phone})
                </p>
                <p className="text-[#4B5563]">{completedOrder.address}</p>
              </div>
              <div>
                <p className="text-[11px] font-extrabold uppercase text-[#6B7280]">
                  Pengiriman
                </p>
                <p className="mt-1 font-bold text-[#1250B5]">
                  {completedOrder.shippingMethod}
                </p>
                <p className="text-[#4B5563]">{completedOrder.etaLabel}</p>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <Link
                href={`/lacak-pesanan?order=${completedOrder.id}`}
                className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#FF6B00] py-3.5 text-[14px] font-extrabold text-white shadow-md hover:bg-[#D94E00] transition"
              >
                <Truck className="size-4.5" />
                <span>Lacak Pesanan Real-Time</span>
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/"
                className="flex items-center justify-center rounded-full border border-[#E5E7EB] bg-white px-6 py-3.5 text-[13.5px] font-extrabold text-[#374151] hover:border-[#1250B5] hover:text-[#1250B5] transition"
              >
                Kembali ke Beranda
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // EMPTY CART GUARD
  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-[#EBF3FF] text-[#1250B5]">
          <ShoppingBag className="size-8" />
        </div>
        <h1 className="text-[22px] font-extrabold text-[#111827]">
          Keranjang Belanja Kamu Kosong
        </h1>
        <p className="mt-2 text-[14px] text-[#6B7280]">
          Tambahkan pakan atau kebutuhan anabul ke keranjang terlebih dahulu sebelum
          melanjutkan ke halaman checkout.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/kucing"
            className="rounded-full bg-[#FF6B00] px-6 py-3 text-[13.5px] font-extrabold text-white shadow hover:bg-[#D94E00]"
          >
            Belanja Kebutuhan Kucing
          </Link>
          <Link
            href="/lacak-pesanan"
            className="rounded-full border border-[#1250B5] px-6 py-3 text-[13.5px] font-extrabold text-[#1250B5] hover:bg-[#EBF3FF]"
          >
            Lacak Pesanan Sebelumnya
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 py-5 sm:py-8">
      {/* Breadcrumb + Stepper */}
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E5E7EB] pb-5">
        <div>
          <nav aria-label="Breadcrumb" className="mb-1.5 flex items-center gap-1.5 text-[12px]">
            <Link href="/" className="font-semibold text-[#6B7280] hover:text-[#1250B5]">
              Beranda
            </Link>
            <ChevronRight className="size-3.5 text-[#9CA3AF]" />
            <span className="font-extrabold text-[#1250B5]">Checkout</span>
          </nav>
          <h1 className="text-[24px] sm:text-[28px] font-extrabold text-[#111827]">
            Checkout Aman &amp; Instan
          </h1>
        </div>

        {/* 3-Step Visual Checkout Stepper */}
        <div className="flex items-center gap-2 sm:gap-3 text-[12px] font-extrabold">
          <span className="inline-flex items-center gap-1.5 text-emerald-700">
            <span className="flex size-6 items-center justify-center rounded-full bg-emerald-600 text-[11px] text-white">
              ✓
            </span>
            <span className="hidden xs:inline">Keranjang</span>
          </span>
          <span className="h-0.5 w-6 bg-[#1250B5]" />
          <span className="inline-flex items-center gap-1.5 text-[#1250B5]">
            <span className="flex size-6 items-center justify-center rounded-full bg-[#1250B5] text-[11px] text-white">
              2
            </span>
            <span>Pengiriman &amp; Bayar</span>
          </span>
          <span className="h-0.5 w-6 bg-[#E5E7EB]" />
          <span className="inline-flex items-center gap-1.5 text-[#9CA3AF]">
            <span className="flex size-6 items-center justify-center rounded-full bg-[#E5E7EB] text-[11px] text-[#6B7280]">
              3
            </span>
            <span className="hidden xs:inline">Selesai</span>
          </span>
        </div>
      </div>

      <form
        onSubmit={handlePlaceOrder}
        className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start"
      >
        {/* LEFT COLUMN: Address + Shipping + Payment */}
        <div className="lg:col-span-7 space-y-6">
          {/* 1. Alamat Pengiriman */}
          <section className="rounded-[14px] border border-[#E5E7EB] bg-white p-5 sm:p-6 shadow-2xs">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <h2 className="flex items-center gap-2 text-[17px] font-extrabold text-[#111827]">
                <MapPin className="size-5 text-[#FF6B00]" />
                <span>1. Alamat Pengiriman</span>
              </h2>
              <button
                type="button"
                onClick={fillDemoAddress}
                className="rounded-full bg-[#EBF3FF] px-3.5 py-1 text-[11.5px] font-extrabold text-[#1250B5] hover:bg-[#1250B5] hover:text-white transition"
              >
                ⚡ Isi Contoh Alamat Cepat
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="mb-1 block text-[12px] font-bold text-[#374151]">
                  Nama Penerima *
                </label>
                <input
                  type="text"
                  required
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  placeholder="Nama lengkap penerima"
                  className="w-full rounded-xl border border-[#E5E7EB] px-3.5 py-2.5 text-[13.5px] focus:border-[#1250B5] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-[12px] font-bold text-[#374151]">
                  Nomor WhatsApp Aktif *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="0812-xxxx-xxxx"
                  className="w-full rounded-xl border border-[#E5E7EB] px-3.5 py-2.5 text-[13.5px] focus:border-[#1250B5] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-[12px] font-bold text-[#374151]">
                  Area Kota / Kabupaten *
                </label>
                <select
                  value={city}
                  onChange={(e) => setCityOverride(e.target.value)}
                  className="w-full rounded-xl border border-[#E5E7EB] px-3.5 py-2.5 text-[13.5px] focus:border-[#1250B5] focus:outline-none"
                >
                  {JABODETABEK_AREAS.map((area) => (
                    <option key={area} value={area}>
                      {area}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-[12px] font-bold text-[#374151]">
                  Patokan / Catatan Kurir (Opsional)
                </label>
                <input
                  type="text"
                  value={courierNote}
                  onChange={(e) => setCourierNote(e.target.value)}
                  placeholder="Contoh: Pagar putih / titip resepsionis"
                  className="w-full rounded-xl border border-[#E5E7EB] px-3.5 py-2.5 text-[13.5px] focus:border-[#1250B5] focus:outline-none"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-[12px] font-bold text-[#374151]">
                  Alamat Lengkap *
                </label>
                <textarea
                  required
                  rows={2}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Nama jalan, nomor rumah/apartemen, RT/RW, kecamatan..."
                  className="w-full rounded-xl border border-[#E5E7EB] px-3.5 py-2.5 text-[13.5px] focus:border-[#1250B5] focus:outline-none"
                />
              </div>
            </div>
          </section>

          {/* 2. Metode Pengiriman */}
          <section className="rounded-[14px] border border-[#E5E7EB] bg-white p-5 sm:p-6 shadow-2xs">
            <h2 className="mb-4 flex items-center gap-2 text-[17px] font-extrabold text-[#111827]">
              <Truck className="size-5 text-[#1250B5]" />
              <span>2. Pilih Metode Pengiriman</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SHIPPING_OPTIONS.map((opt) => {
                const selected = shippingId === opt.id;
                const freeNow = opt.baseCost === 0 || subtotal >= FREE_SHIPPING_MIN;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setShippingId(opt.id)}
                    className={`flex items-start justify-between gap-3 rounded-xl border p-4 text-left transition ${
                      selected
                        ? "border-[#1250B5] bg-[#EBF3FF]/60 ring-2 ring-[#1250B5]/20"
                        : "border-[#E5E7EB] bg-white hover:border-[#1250B5]/40"
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <span className="mt-0.5 text-[#1250B5]">
                        {opt.icon === "zap" ? (
                          <Zap className="size-4.5 fill-[#1250B5]" />
                        ) : opt.icon === "store" ? (
                          <Store className="size-4.5" />
                        ) : opt.icon === "package" ? (
                          <Package className="size-4.5" />
                        ) : (
                          <Truck className="size-4.5" />
                        )}
                      </span>
                      <div>
                        <p className="text-[13px] font-extrabold text-[#111827]">
                          {opt.label}
                        </p>
                        <p className="mt-0.5 text-[11.5px] text-[#4B5563]">
                          {opt.eta}
                        </p>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      {freeNow ? (
                        <>
                          <span className="inline-block rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-extrabold text-emerald-800">
                            GRATIS
                          </span>
                          {opt.baseCost > 0 && (
                            <p className="mt-0.5 text-[10.5px] text-[#9CA3AF] line-through">
                              {formatRupiah(opt.baseCost)}
                            </p>
                          )}
                        </>
                      ) : (
                        <span className="text-[13px] font-extrabold text-[#111827]">
                          {formatRupiah(opt.baseCost)}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* 3. Metode Pembayaran */}
          <section className="rounded-[14px] border border-[#E5E7EB] bg-white p-5 sm:p-6 shadow-2xs">
            <h2 className="mb-4 flex items-center gap-2 text-[17px] font-extrabold text-[#111827]">
              <CreditCard className="size-5 text-[#FF6B00]" />
              <span>3. Metode Pembayaran</span>
            </h2>

            <div className="space-y-3">
              {PAYMENT_GROUPS.map((grp) => {
                const active = paymentGroup === grp.id;
                return (
                  <div
                    key={grp.id}
                    className={`rounded-xl border p-4 transition ${
                      active
                        ? "border-[#1250B5] bg-[#EBF3FF]/45 ring-1 ring-[#1250B5]"
                        : "border-[#E5E7EB] bg-white hover:border-[#1250B5]/40"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setPaymentGroup(grp.id);
                        setPaymentSub(grp.subOptions[0]);
                      }}
                      className="flex w-full items-center justify-between gap-3 text-left"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex size-9 items-center justify-center rounded-lg bg-white text-[#1250B5] shadow-2xs border border-[#E5E7EB]">
                          {grp.id === "qris" ? (
                            <QrCode className="size-5" />
                          ) : grp.id === "va" ? (
                            <Building2 className="size-5" />
                          ) : grp.id === "ewallet" ? (
                            <Wallet className="size-5" />
                          ) : (
                            <Truck className="size-5" />
                          )}
                        </span>
                        <div>
                          <div className="flex items-center gap-2">
                            <p className="text-[13.5px] font-extrabold text-[#111827]">
                              {grp.title}
                            </p>
                            {"badge" in grp && grp.badge && (
                              <span className="rounded-full bg-[#FF6B00] px-2 py-0.5 text-[9.5px] font-extrabold text-white">
                                {grp.badge}
                              </span>
                            )}
                          </div>
                          <p className="text-[11.5px] text-[#6B7280]">
                            {grp.subtitle}
                          </p>
                        </div>
                      </div>
                      <span
                        className={`flex size-5 items-center justify-center rounded-full border-2 ${
                          active
                            ? "border-[#1250B5] bg-[#1250B5]"
                            : "border-[#D1D5DB]"
                        }`}
                      >
                        {active && <span className="size-2 rounded-full bg-white" />}
                      </span>
                    </button>

                    {active && grp.subOptions.length > 1 && (
                      <div className="mt-3 flex flex-wrap gap-2 border-t border-[#1250B5]/10 pt-3">
                        {grp.subOptions.map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setPaymentSub(opt)}
                            className={`rounded-full px-3.5 py-1.5 text-[12px] font-extrabold transition ${
                              paymentSub === opt
                                ? "bg-[#1250B5] text-white shadow-xs"
                                : "border border-[#E5E7EB] bg-white text-[#374151] hover:border-[#1250B5]"
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* RIGHT COLUMN: Sticky Order Summary + Voucher + Pay CTA */}
        <aside className="lg:col-span-5 lg:sticky lg:top-[192px] space-y-4">
          <div className="rounded-[14px] border border-[#E5E7EB] bg-white p-5 sm:p-6 shadow-sm">
            <h2 className="mb-4 text-[17px] font-extrabold text-[#111827]">
              Ringkasan Pesanan ({cart.reduce((a, b) => a + b.quantity, 0)} Item)
            </h2>

            {/* Cart Items Mini List */}
            <div className="max-h-[240px] divide-y divide-[#F3F4F6] overflow-y-auto pr-1">
              {cart.map((item) => (
                <div key={item.key} className="flex items-center gap-3 py-3 first:pt-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="size-12 shrink-0 rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] object-contain p-1"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="truncate text-[12.5px] font-bold text-[#111827]">
                      {item.name}
                    </p>
                    <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-[11px] text-[#6B7280]">
                      <span className="font-bold text-[#0A1D42]">
                        {item.variantLabel}
                      </span>
                      <span>× {item.quantity}</span>
                      {item.purchaseMode === "subscribe" && (
                        <span className="inline-flex items-center gap-0.5 rounded bg-[#FFF1E6] px-1.5 py-0.5 text-[10px] font-extrabold text-[#CC4B00]">
                          <RefreshCw className="size-2.5" /> Auto-Restock -5%
                        </span>
                      )}
                    </div>
                  </div>
                  <span className="text-[13px] font-extrabold text-[#111827] shrink-0">
                    {formatRupiah(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            {/* Interactive Voucher Box */}
            <div className="mt-4 border-t border-[#E5E7EB] pt-4">
              <label className="mb-2 flex items-center gap-1.5 text-[12px] font-extrabold text-[#374151]">
                <Tag className="size-3.5 text-[#FF6B00]" />
                <span>Punya Kode Voucher?</span>
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={voucherInput}
                  onChange={(e) => setVoucherInput(e.target.value)}
                  placeholder="Masukkan kode (misal PAWFEST25)"
                  className="flex-1 rounded-full border border-[#E5E7EB] px-4 py-2 text-[12.5px] font-bold uppercase focus:border-[#1250B5] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => handleApplyVoucher()}
                  className="rounded-full bg-[#0A1D42] px-4 py-2 text-[12px] font-extrabold text-white hover:bg-[#1250B5] transition"
                >
                  Pakai
                </button>
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {["FIRSTPAW20", "PAWFEST25", "HEMATKARUNG150"].map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => handleApplyVoucher(code)}
                    className={`rounded-full px-2.5 py-0.5 text-[10.5px] font-extrabold transition ${
                      appliedVoucher === code && voucherCheck.valid
                        ? "bg-emerald-600 text-white"
                        : "bg-[#FFF1E6] text-[#CC4B00] hover:bg-[#FF6B00] hover:text-white"
                    }`}
                  >
                    {code}
                  </button>
                ))}
              </div>
              {appliedVoucher && voucherCheck.message && (
                <p
                  className={`mt-2 text-[11.5px] font-bold ${
                    voucherCheck.valid ? "text-emerald-700" : "text-red-600"
                  }`}
                >
                  {voucherCheck.valid ? "✓ " : "⚠ "}
                  {voucherCheck.message}
                </p>
              )}
            </div>

            {/* Tiered Discount Quick Claim if eligible */}
            {!tierPromoClaimed && subtotal >= 500_000 && (
              <div className="mt-3 flex items-center justify-between rounded-xl bg-[#FFF1E6] px-3.5 py-2.5 text-[12px]">
                <span className="font-bold text-[#9A3412]">
                  Kamu berhak Diskon Bertingkat!
                </span>
                <button
                  type="button"
                  onClick={claimTierPromo}
                  className="rounded-full bg-[#FF6B00] px-3 py-1 text-[11px] font-extrabold text-white"
                >
                  Aktifkan
                </button>
              </div>
            )}

            {/* Totals Breakdown */}
            <div className="mt-4 space-y-2 border-t border-[#E5E7EB] pt-4 text-[13px]">
              <div className="flex justify-between text-[#4B5563]">
                <span>Subtotal Produk</span>
                <span className="font-bold text-[#111827]">
                  {formatRupiah(subtotal)}
                </span>
              </div>
              {tierDiscount > 0 && (
                <div className="flex justify-between font-bold text-emerald-700">
                  <span>Diskon Belanja Hemat ({Math.round(tierRate * 100)}%)</span>
                  <span>- {formatRupiah(tierDiscount)}</span>
                </div>
              )}
              {voucherDiscount > 0 && (
                <div className="flex justify-between font-bold text-emerald-700">
                  <span>Voucher ({appliedVoucher})</span>
                  <span>- {formatRupiah(voucherDiscount)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#4B5563]">
                <span>Ongkos Kirim</span>
                <span
                  className={`font-bold ${
                    finalShippingCost === 0 ? "text-emerald-700" : "text-[#111827]"
                  }`}
                >
                  {finalShippingCost === 0
                    ? "GRATIS"
                    : formatRupiah(finalShippingCost)}
                </span>
              </div>
              <div className="flex justify-between text-[12px] font-bold text-[#1250B5]">
                <span className="flex items-center gap-1">
                  <Sparkles className="size-3.5 text-[#FF6B00]" />
                  Cashback PawClub (3%)
                </span>
                <span>+ {formatRupiah(cashbackEarned)}</span>
              </div>

              <div className="flex items-baseline justify-between border-t border-[#E5E7EB] pt-3">
                <span className="text-[15px] font-extrabold text-[#111827]">
                  Total Bayar
                </span>
                <span className="text-[24px] font-extrabold text-[#FF6B00]">
                  {formatRupiah(grandTotal)}
                </span>
              </div>
            </div>

            <button
              type="submit"
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#FF6B00] py-3.5 text-[15px] font-extrabold text-white shadow-md transition hover:bg-[#D94E00] active:scale-[0.99]"
            >
              <ShieldCheck className="size-5" />
              <span>Bayar &amp; Buat Pesanan</span>
            </button>

            <p className="mt-3 text-center text-[11px] text-[#6B7280]">
              Transaksi terenkripsi aman • Garansi 100% produk original Pawland
            </p>
          </div>
        </aside>
      </form>
    </div>
  );
}
