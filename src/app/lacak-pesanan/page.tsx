import { Suspense } from "react";
import type { Metadata } from "next";
import OrderTrackingView from "@/components/pages/OrderTrackingView";

export const metadata: Metadata = {
  title: "Lacak Pesanan — Pawland Petshop",
  description:
    "Pantau status pengiriman instan 2 jam dan riwayat pesanan kebutuhan anabul Anda secara real-time di Pawland Petshop.",
};

export default function LacakPesananPage() {
  return (
    <Suspense fallback={<div className="min-h-[60vh] bg-white" />}>
      <OrderTrackingView />
    </Suspense>
  );
}
