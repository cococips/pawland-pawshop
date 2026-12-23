import type { Metadata } from "next";
import CheckoutPageView from "@/components/pages/CheckoutPageView";

export const metadata: Metadata = {
  title: "Checkout — Pawland Petshop",
  description:
    "Selesaikan pesanan kebutuhan anabul Anda dengan pengiriman instan 2 jam, voucher diskon, dan pembayaran QRIS/VA aman.",
};

export default function CheckoutPage() {
  return <CheckoutPageView />;
}
