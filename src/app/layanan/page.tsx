import { Suspense } from "react";
import type { Metadata } from "next";
import LayananPageView from "@/components/pages/LayananPageView";

export const metadata: Metadata = {
  title: "Booking Home Grooming & Dokter Hewan — Pawland Care",
  description:
    "Jadwalkan layanan Home Grooming bebas stres dan konsultasi atau kunjungan Dokter Hewan Pawland langsung ke rumah area Jabodetabek.",
};

export default function LayananPage() {
  return (
    <Suspense fallback={<div className="min-h-[60vh] bg-white" />}>
      <LayananPageView />
    </Suspense>
  );
}
