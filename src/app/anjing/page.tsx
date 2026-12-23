import { Suspense } from "react";
import type { Metadata } from "next";
import CatalogPageView from "@/components/catalog/CatalogPageView";
import { PRODUCTS } from "@/data/home-data";

export const metadata: Metadata = {
  title: "Toko Anjing — Pawland Petshop",
  description:
    "Pakan kering, snack sehat, pembersih gigi, dan mainan gigit pilihan untuk anjing kesayangan. Kirim instan 2 jam se-Jabodetabek.",
};

export default function AnjingPage() {
  const dogProducts = PRODUCTS.filter(
    (p) => p.petType === "anjing" || p.petType === "semua"
  );

  return (
    <Suspense fallback={<div className="min-h-[60vh] bg-white" />}>
      <CatalogPageView
        config={{
          breadcrumbLabel: "Anjing",
          badgeLabel: "PILIHAN DOKTER HEWAN PAWLAND",
          title: "Toko Kebutuhan Anjing Pawland",
          subtitle:
            "Pakan nutrisi lengkap ras kecil hingga ras besar, camilan dada ayam asli, perawatan gigi, dan mainan gigit tahan lama.",
          heroImage: "/images/banner-puppy.jpg",
          heroTheme: "blue",
          products: dogProducts,
        }}
      />
    </Suspense>
  );
}
