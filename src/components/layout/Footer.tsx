"use client";

import React from "react";
import Link from "next/link";
import { Mail, MessageCircle, Phone, QrCode } from "lucide-react";
import { useShopStore } from "@/store/use-shop-store";

export default function Footer() {
  const { setPawClubModalOpen, showToast } = useShopStore();

  return (
    <footer className="mt-auto w-full">
      {/* 18A Footer Support Strip (#0C3B8A) */}
      <div className="bg-[#0C3B8A] text-white border-b border-white/10">
        <div className="mx-auto flex max-w-[1440px] flex-col lg:flex-row items-center justify-between gap-3 px-4 sm:px-12 py-4 text-[12.5px] sm:text-[13.5px]">
          <p className="font-semibold text-center lg:text-left text-white/95">
            Tim Spesialis Pawland siap membantu Anda setiap hari (08.00 – 21.00 WIB)
          </p>

          <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-7 font-bold">
            <a
              href="tel:+6281299887766"
              className="inline-flex items-center gap-2 hover:text-[#FF8A3D] transition"
            >
              <Phone className="size-4 text-[#FF6B00]" />
              <span>0812-9988-7766</span>
            </a>
            <Link
              href="/layanan?tab=vet"
              className="inline-flex items-center gap-2 hover:text-[#FF8A3D] transition"
            >
              <MessageCircle className="size-4 text-[#FF6B00]" />
              <span>Chat WhatsApp</span>
            </Link>
            <a
              href="mailto:halo@pawland.co.id"
              className="inline-flex items-center gap-2 hover:text-[#FF8A3D] transition"
            >
              <Mail className="size-4 text-[#FF6B00]" />
              <span>halo@pawland.co.id</span>
            </a>
          </div>
        </div>
      </div>

      {/* 18B Main Solid Blue Footer Columns (#1250B5) */}
      <div className="bg-[#1250B5] text-white">
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 sm:grid-cols-3 lg:grid-cols-12 gap-8 px-4 sm:px-12 py-10 sm:py-12">
          {/* Col 1: Kategori Belanja */}
          <div className="lg:col-span-2">
            <h3 className="mb-4 text-[14px] font-extrabold tracking-wide text-white">
              Kategori Belanja
            </h3>
            <ul className="space-y-2.5 text-[13px] text-white/85">
              {[
                { label: "Anjing", href: "/anjing" },
                { label: "Kucing", href: "/kucing" },
                { label: "Kesehatan & Vitamin", href: "/kesehatan" },
                { label: "Produk Baru", href: "/produk-baru" },
                { label: "Grooming & Dokter", href: "/layanan" },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="hover:text-white hover:underline transition"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 2: Tentang Pawland */}
          <div className="lg:col-span-2">
            <h3 className="mb-4 text-[14px] font-extrabold tracking-wide text-white">
              Tentang Pawland
            </h3>
            <ul className="space-y-2.5 text-[13px] text-white/85">
              <li>
                <Link href="/" className="hover:text-white hover:underline transition">
                  Cerita Kami
                </Link>
              </li>
              <li>
                <Link
                  href="/layanan"
                  className="hover:text-white hover:underline transition"
                >
                  Lokasi Toko &amp; Klinik
                </Link>
              </li>
              <li>
                <Link
                  href="/brand"
                  className="hover:text-white hover:underline transition"
                >
                  Mitra Brand Resmi
                </Link>
              </li>
              <li>
                <Link
                  href="/promo"
                  className="hover:text-white hover:underline transition"
                >
                  Program Promo
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Komunitas */}
          <div className="lg:col-span-2">
            <h3 className="mb-4 text-[14px] font-extrabold tracking-wide text-white">
              Komunitas
            </h3>
            <ul className="space-y-2.5 text-[13px] text-white/85">
              <li>
                <button
                  type="button"
                  onClick={() => setPawClubModalOpen(true)}
                  className="hover:text-white hover:underline transition"
                >
                  PawClub Loyalty
                </button>
              </li>
              <li>
                <Link
                  href="/#pojok-ahli"
                  className="hover:text-white hover:underline transition"
                >
                  Artikel &amp; Panduan
                </Link>
              </li>
              <li>
                <Link
                  href="/promo"
                  className="hover:text-white hover:underline transition"
                >
                  Promo Spesial
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Bantuan & Layanan */}
          <div className="lg:col-span-2">
            <h3 className="mb-4 text-[14px] font-extrabold tracking-wide text-white">
              Bantuan &amp; Layanan
            </h3>
            <ul className="space-y-2.5 text-[13px] text-white/85">
              <li>
                <Link
                  href="/lacak-pesanan"
                  className="hover:text-white hover:underline transition"
                >
                  Lacak Pesanan
                </Link>
              </li>
              <li>
                <Link
                  href="/checkout"
                  className="hover:text-white hover:underline transition"
                >
                  Checkout Keranjang
                </Link>
              </li>
              {["Retur & Penukaran", "Info Pengiriman", "FAQ"].map((item) => (
                <li key={item}>
                  <button
                    type="button"
                    onClick={() =>
                      showToast(`Info ${item} tersedia 24/7 via CS Pawland!`)
                    }
                    className="hover:text-white hover:underline transition text-left"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 5: Download Aplikasi & Metode Pembayaran */}
          <div className="col-span-2 sm:col-span-3 lg:col-span-4">
            <div className="flex items-center gap-4 rounded-[12px] bg-[#0C3B8A] p-4 ring-1 ring-white/10">
              <div className="flex size-14 shrink-0 items-center justify-center rounded-[8px] bg-white p-1.5 text-[#0A1D42]">
                <QrCode className="size-11 stroke-[1.8]" />
              </div>
              <div>
                <p className="text-[13px] font-extrabold text-white">
                  Download Aplikasi Pawland
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      showToast("Aplikasi iOS Pawland segera rilis di App Store!")
                    }
                    className="rounded-[6px] bg-[#0A1D42] px-3 py-1 text-[11px] font-bold text-white hover:bg-black transition"
                  >
                    App Store
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      showToast("Aplikasi Android Pawland segera rilis di Google Play!")
                    }
                    className="rounded-[6px] bg-[#0A1D42] px-3 py-1 text-[11px] font-bold text-white hover:bg-black transition"
                  >
                    Google Play
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-5">
              <p className="mb-2.5 text-[12px] font-bold text-white/90">
                Metode Pembayaran
              </p>
              <div className="flex flex-wrap gap-1.5">
                {[
                  { label: "BCA", color: "text-[#005BAA]" },
                  { label: "MANDIRI", color: "text-[#003D79]" },
                  { label: "BRI", color: "text-[#00529C]" },
                  { label: "GOPAY", color: "text-[#00AED6]" },
                  { label: "OVO", color: "text-[#4C3494]" },
                  { label: "QRIS", color: "text-[#D94E00]" },
                ].map((pm) => (
                  <span
                    key={pm.label}
                    className={`inline-flex h-[22px] items-center justify-center rounded-[4px] bg-white px-2.5 text-[10.5px] font-extrabold tracking-wide shadow-2xs ${pm.color}`}
                  >
                    {pm.label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 18C White Copyright Bar */}
      <div className="bg-white border-t border-[#E5E7EB]">
        <div className="mx-auto flex max-w-[1440px] flex-col sm:flex-row items-center justify-between gap-2 px-4 sm:px-12 py-4 text-[12px] text-[#6B7280]">
          <p>© 2026 PT Pawland Pet Nutrisi Indonesia. Seluruh hak cipta dilindungi.</p>
          <div className="flex items-center gap-5 font-medium">
            <Link href="/" className="hover:text-[#1250B5] transition">
              Syarat &amp; Ketentuan
            </Link>
            <Link href="/" className="hover:text-[#1250B5] transition">
              Kebijakan Privasi
            </Link>
            <Link href="/" className="hover:text-[#1250B5] transition">
              Peta Situs
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
