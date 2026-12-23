import HeroCarousel from "@/components/home/HeroCarousel";
import MonthlyPicksSection from "@/components/home/MonthlyPicksSection";
import PetWowFeatureStrip from "@/components/home/PetWowFeatureStrip";
import ProductCarouselSection from "@/components/product/ProductCarouselSection";
import {
  LitterHygieneBanner,
  SmartValueAndJuniorSection,
} from "@/components/home/SpotlightBanners";
import {
  FeaturedCategoriesSection,
  OfficialBrandsSection,
} from "@/components/home/BrandsAndCategories";
import ExpertsAndServices from "@/components/home/ExpertsAndServices";
import { PRODUCTS } from "@/data/home-data";

export default function HomePage() {
  const hotDeals = PRODUCTS.filter((p) => p.section === "hot-deals");
  const newArrivals = PRODUCTS.filter((p) => p.section === "new-arrivals");
  const bestsellers = PRODUCTS.filter((p) => p.section === "bestsellers");

  return (
    <>
      {/* 04 Hero Banner Carousel + 05 Slim Tiered Promo Strip */}
      <HeroCarousel />

      {/* Interactive Petshop Wow Features: My Pet Profile + 30s Pet Food Finder */}
      <PetWowFeatureStrip />

      {/* 06 Monthly Special Picks (12 Circles) + 07 PawClub Rewards Strip */}
      <MonthlyPicksSection />

      {/* 08 Brand Populer, Harga Terbaik */}
      <ProductCarouselSection
        id="brand-populer"
        title="Brand Populer, Harga Terbaik"
        products={hotDeals}
        viewAllHref="/brand"
      />

      {/* 09 Pasir & Perawatan Higienis Spotlight Banner */}
      <LitterHygieneBanner />

      {/* 10 Produk Terbaru */}
      <ProductCarouselSection
        id="produk-terbaru"
        title="Produk Terbaru"
        products={newArrivals}
        viewAllHref="/produk-baru"
      />

      {/* 11 Pilihan Hemat Cerdas + 12 Dunia Anak Anjing & Kucing */}
      <SmartValueAndJuniorSection />

      {/* 13 Brand Resmi Pilihan (12 Brand Circles) */}
      <OfficialBrandsSection />

      {/* 14 Terlaris Anjing & Kucing */}
      <ProductCarouselSection
        id="terlaris"
        title="Terlaris Anjing & Kucing"
        products={bestsellers}
        viewAllHref="/promo"
      />

      {/* 15 Kategori Unggulan */}
      <FeaturedCategoriesSection />

      {/* 16 Pojok Ahli Pawland + 17 Booking Dokter Hewan & Home Grooming */}
      <ExpertsAndServices />
    </>
  );
}
