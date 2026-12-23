import { Suspense } from "react";
import type { Metadata } from "next";
import BrandDirectoryView from "@/components/pages/BrandDirectoryView";

export const metadata: Metadata = {
  title: "Brand Resmi — Pawland Petshop",
  description:
    "Direktori lengkap mitra brand resmi 100% original di Pawland Petshop: Royal Canin, Whiskas, Pro Plan, Virbac, KONG, dan lainnya.",
};

export default function BrandPage() {
  return (
    <Suspense fallback={<div className="min-h-[60vh] bg-white" />}>
      <BrandDirectoryView />
    </Suspense>
  );
}
