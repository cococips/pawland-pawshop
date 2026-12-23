import { Suspense } from "react";
import type { Metadata } from "next";
import CatalogPageView from "@/components/catalog/CatalogPageView";
import { PRODUCTS } from "@/data/home-data";

export const metadata: Metadata = {
  title: "Toko Kucing — Pawland Petshop",
  description:
    "Dry food kitten & adult, wet food kaleng/pouch, pasir higienis, dan perawatan bulu khusus kucing kesayangan.",
};

export default function KucingPage() {
  const catProducts = PRODUCTS.filter(
    (p) => p.petType === "kucing" || p.petType === "semua"
  );

  return (
    <Suspense fallback={<div className="min-h-[60vh] bg-white" />}>
      <CatalogPageView
        config={{
          breadcrumbLabel: "Kucing",
          badgeLabel: "FAVORIT PECINTA KUCING",
          title: "Toko Kebutuhan Kucing Pawland",
          subtitle:
            "Formula khusus kitten, kucing indoor, grain-free wet food, hingga sampo terapi & perawatan bulu lembut berkilau.",
          heroImage: "/images/banner-kitten.svg",
          heroTheme: "orange",
          products: catProducts,
        }}
      />
    </Suspense>
  );
}
