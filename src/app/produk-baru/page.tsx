import { Suspense } from "react";
import type { Metadata } from "next";
import CatalogPageView from "@/components/catalog/CatalogPageView";
import { PRODUCTS } from "@/data/home-data";

export const metadata: Metadata = {
  title: "Produk Baru — Pawland Petshop",
  description:
    "Koleksi nutrisi kering, makanan basah, dan produk perawatan anabul terbaru yang baru tiba di gudang Pawland.",
};

export default function ProdukBaruPage() {
  const freshProducts = [
    ...PRODUCTS.filter((p) => p.section === "new-arrivals"),
    ...PRODUCTS.filter((p) => p.section !== "new-arrivals"),
  ];

  return (
    <Suspense fallback={<div className="min-h-[60vh] bg-white" />}>
      <CatalogPageView
        config={{
          breadcrumbLabel: "Produk Baru",
          badgeLabel: "STOK SEGAR MINGGU INI",
          title: "Koleksi Produk Terbaru Pawland",
          subtitle:
            "Eksplorasi varian pakan terbaru, perawatan higienis berstandar klinik, dan camilan segar yang baru tiba di gudang kami.",
          heroImage: "/images/prod-chester.png",
          heroTheme: "navy",
          showPetFilter: true,
          products: freshProducts,
        }}
      />
    </Suspense>
  );
}
