import { Suspense } from "react";
import type { Metadata } from "next";
import PromoPageView from "@/components/pages/PromoPageView";

export const metadata: Metadata = {
  title: "Promo Spesial — Pawland Petshop",
  description:
    "Nikmati diskon bertingkat hingga 10%, kode voucher eksklusif, dan pilihan hemat di bawah Rp 25rb–150rb di Pawland Petshop.",
};

export default function PromoPage() {
  return (
    <Suspense fallback={<div className="min-h-[60vh] bg-white" />}>
      <PromoPageView />
    </Suspense>
  );
}
