import { Suspense } from "react";
import type { Metadata } from "next";
import CatalogPageView from "@/components/catalog/CatalogPageView";
import { PRODUCTS } from "@/data/home-data";

export const metadata: Metadata = {
  title: "Kesehatan & Vitamin — Pawland Petshop",
  description:
    "Sampo medis anti-jamur, pembersih telinga, pasta gigi enzimatik, tisu chamomile, dan kebutuhan kesehatan anabul.",
};

export default function KesehatanPage() {
  const healthProducts = PRODUCTS.filter(
    (p) =>
      p.category === "Kesehatan" ||
      p.category === "Grooming" ||
      p.id === "dentastix-medium"
  );

  return (
    <Suspense fallback={<div className="min-h-[60vh] bg-white" />}>
      <CatalogPageView
        config={{
          breadcrumbLabel: "Kesehatan & Vitamin",
          badgeLabel: "STANDAR KLINIK DOKTER HEWAN",
          title: "Kesehatan, Vitamin & Perawatan Higienis",
          subtitle:
            "Rangkaian produk terapi kulit anti-jamur, pembersih telinga pH netral, perawatan karang gigi, dan tisu hypoallergenic.",
          heroImage: "/images/expert-dental-care.jpg",
          heroTheme: "teal",
          showPetFilter: true,
          products: healthProducts,
        }}
      />
    </Suspense>
  );
}
