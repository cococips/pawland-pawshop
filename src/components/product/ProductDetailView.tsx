"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Award,
  Calculator,
  Check,
  CheckCircle2,
  ChevronRight,
  Heart,
  MapPin,
  Minus,
  PackageCheck,
  PawPrint,
  Plus,
  RefreshCw,
  Scale,
  Share2,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Sparkles,
  Star,
  ThumbsUp,
  Truck,
  Zap,
} from "lucide-react";
import { PRODUCTS, type ProductItem } from "@/data/home-data";
import { getProductDetailExtra, type ProductReview } from "@/data/product-details";
import { scoreProductForPet } from "@/lib/pet-matching";
import { formatRupiah } from "@/lib/format";
import { useHydrated } from "@/hooks/use-hydrated";
import { useShopStore } from "@/store/use-shop-store";
import ProductCard from "@/components/product/ProductCard";

interface ProductDetailViewProps {
  product: ProductItem;
}

export default function ProductDetailView({ product }: ProductDetailViewProps) {
  const {
    wishlist,
    compareIds,
    pets,
    activePetId,
    selectedCity,
    addToCart,
    toggleWishlist,
    toggleCompare,
    setCartOpen,
    setLocationModalOpen,
    setPetProfileModalOpen,
    showToast,
  } = useShopStore();

  const detail = useMemo(() => getProductDetailExtra(product), [product]);

  const mounted = useHydrated();
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [purchaseMode, setPurchaseMode] = useState<"once" | "subscribe">("once");
  const [subInterval, setSubInterval] = useState<"2-minggu" | "4-minggu">("4-minggu");
  const [quantity, setQuantity] = useState(1);
  const [activeSlide, setActiveSlide] = useState<0 | 1 | 2>(0);
  const [activeTab, setActiveTab] = useState<"deskripsi" | "nutrisi" | "ulasan">(
    "deskripsi"
  );

  // Interactive Feeding / Usage Calculator state
  const [petWeightKg, setPetWeightKg] = useState<number>(
    product.petType === "anjing" ? 12 : 4
  );
  const [activityLevel, setActivityLevel] = useState<"indoor" | "normal" | "aktif">(
    "normal"
  );

  // Interactive Reviews state
  const [reviews, setReviews] = useState<ProductReview[]>(detail.reviews);
  const [helpfulClicked, setHelpfulClicked] = useState<string[]>([]);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [newReviewerName, setNewReviewerName] = useState("");
  const [newPetBadge, setNewPetBadge] = useState("");
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewComment, setNewReviewComment] = useState("");

  // Frequently Bought Together state
  const bundleCandidates = useMemo(() => {
    const others = PRODUCTS.filter(
      (p) =>
        p.id !== product.id &&
        (p.petType === product.petType || p.petType === "semua")
    );
    const diffCat = others.filter((p) => p.category !== product.category);
    return [...diffCat, ...others]
      .filter((item, index, arr) => arr.findIndex((x) => x.id === item.id) === index)
      .slice(0, 2);
  }, [product]);

  const [bundleChecked, setBundleChecked] = useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = { [product.id]: true };
    bundleCandidates.forEach((b) => {
      init[b.id] = true;
    });
    return init;
  });

  const relatedProducts = useMemo(() => {
    return PRODUCTS.filter(
      (p) =>
        p.id !== product.id &&
        (p.petType === product.petType || p.category === product.category)
    ).slice(0, 4);
  }, [product]);

  const activeVariant = product.variants[selectedVariantIdx] ?? product.variants[0];
  const activeMeasure =
    detail.variantMeasures[selectedVariantIdx] ?? detail.variantMeasures[0];

  const baseUnitPrice = activeVariant.price;
  const effectiveUnitPrice =
    purchaseMode === "subscribe" ? Math.round(baseUnitPrice * 0.95) : baseUnitPrice;
  const effectiveOriginalPrice =
    activeVariant.originalPrice ??
    (purchaseMode === "subscribe" ? baseUnitPrice : undefined);
  const savingsAmount = effectiveOriginalPrice
    ? Math.max(0, effectiveOriginalPrice - effectiveUnitPrice)
    : 0;

  // Smart Unit Price (Rp / kg or Rp / 100ml)
  const unitPriceText = useMemo(() => {
    if (activeMeasure.unit === "gr" && activeMeasure.amount >= 250) {
      const perKg = Math.round((effectiveUnitPrice / activeMeasure.amount) * 1000);
      return `≈ ${formatRupiah(perKg)} / kg`;
    }
    if (activeMeasure.unit === "ml" && activeMeasure.amount > 0) {
      const per100ml = Math.round((effectiveUnitPrice / activeMeasure.amount) * 100);
      return `≈ ${formatRupiah(per100ml)} / 100 ml`;
    }
    if (activeMeasure.unit === "lbr" && activeMeasure.amount > 0) {
      const perSheet = Math.round(effectiveUnitPrice / activeMeasure.amount);
      return `≈ ${formatRupiah(perSheet)} / lembar`;
    }
    return null;
  }, [activeMeasure, effectiveUnitPrice]);

  // Interactive Calculator Computations
  const calcResult = useMemo(() => {
    const mult =
      activityLevel === "indoor" ? 0.88 : activityLevel === "aktif" ? 1.18 : 1.0;

    if (detail.calculatorMode === "food") {
      const dailyGrams = Math.max(
        15,
        Math.round(petWeightKg * detail.usageFactor * mult)
      );
      const daysLast = Math.max(1, Math.round(activeMeasure.amount / dailyGrams));
      const dailyCost = Math.round(effectiveUnitPrice / daysLast);
      return {
        primaryMetric: `${dailyGrams} gr / hari`,
        primaryLabel: "Rekomendasi Takaran Harian",
        durationMetric: `± ${daysLast} hari`,
        durationLabel: `Estimasi awet kemasan ${activeVariant.label}`,
        costMetric: `${formatRupiah(dailyCost)} / hari`,
        costLabel: "Estimasi biaya nutrisi harian",
      };
    }

    if (detail.calculatorMode === "care") {
      const perSession =
        activeMeasure.unit === "lbr"
          ? Math.max(2, Math.round(2 + petWeightKg * 0.15))
          : Math.max(5, Math.round((detail.usageFactor + petWeightKg * 0.5) * mult));
      const sessionsCount = Math.max(
        1,
        Math.round(activeMeasure.amount / perSession)
      );
      const costPerSession = Math.round(effectiveUnitPrice / sessionsCount);
      return {
        primaryMetric: `${perSession} ${activeMeasure.unit} / pakai`,
        primaryLabel: "Anjuran Takaran per Sesi",
        durationMetric: `± ${sessionsCount}x pakai`,
        durationLabel: `Estimasi kapasitas ${activeVariant.label}`,
        costMetric: `${formatRupiah(costPerSession)} / sesi`,
        costLabel: "Biaya perawatan per sesi",
      };
    }

    return {
      primaryMetric: petWeightKg > 15 ? "Ukuran M / L" : "Ukuran S",
      primaryLabel: "Rekomendasi Ukuran Rahang",
      durationMetric: "12+ Bulan",
      durationLabel: "Ketahanan karet alami heavy-duty",
      costMetric: "20–30 mnt / hari",
      costLabel: "Stimulasi mental optimal",
    };
  }, [
    activityLevel,
    petWeightKg,
    detail.calculatorMode,
    detail.usageFactor,
    activeMeasure,
    activeVariant.label,
    effectiveUnitPrice,
  ]);

  const categoryBreadcrumb =
    product.petType === "anjing"
      ? { label: "Anjing", href: "/anjing" }
      : product.petType === "kucing"
      ? { label: "Kucing", href: "/kucing" }
      : { label: "Kesehatan & Vitamin", href: "/kesehatan" };

  const isWishlisted = mounted && wishlist.includes(product.id);
  const isCompared = mounted && compareIds.includes(product.id);
  const activePet = mounted
    ? pets.find((p) => p.id === activePetId) ?? null
    : null;
  const petMatch = activePet ? scoreProductForPet(product, activePet) : null;
  const cityLabel = mounted ? selectedCity : "Jakarta Selatan";

  const handleShare = () => {
    if (typeof window !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
    }
    showToast("Link halaman produk disalin ke clipboard!");
  };

  const handleAddMain = (openCartAfter: boolean) => {
    addToCart(product, selectedVariantIdx, quantity, {
      purchaseMode,
      subInterval,
    });
    if (openCartAfter) setCartOpen(true);
  };

  // Bundle total calculation
  const selectedBundleProducts = [product, ...bundleCandidates].filter(
    (item) => bundleChecked[item.id]
  );
  const bundleTotal = selectedBundleProducts.reduce((sum, item) => {
    const price = item.id === product.id ? baseUnitPrice : item.variants[0].price;
    return sum + price;
  }, 0);

  const handleAddBundle = () => {
    selectedBundleProducts.forEach((item) => {
      if (item.id === product.id) {
        addToCart(item, selectedVariantIdx, 1);
      } else {
        addToCart(item, 0, 1);
      }
    });
    setCartOpen(true);
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewerName.trim() || !newReviewComment.trim()) return;
    const entry: ProductReview = {
      id: `user-rev-${Date.now()}`,
      author: newReviewerName.trim(),
      petBadge: newPetBadge.trim() || "Sahabat Bulu Pawland",
      rating: newReviewRating,
      dateLabel: "Baru saja",
      variantBought: activeVariant.label,
      comment: newReviewComment.trim(),
      helpfulCount: 1,
    };
    setReviews((prev) => [entry, ...prev]);
    setNewReviewerName("");
    setNewPetBadge("");
    setNewReviewComment("");
    setShowReviewForm(false);
    showToast("Terima kasih! Ulasan anabul kamu berhasil ditambahkan.");
  };

  return (
    <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 pt-5 pb-24 lg:pb-14">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mb-5 flex flex-wrap items-center gap-1.5 text-[12.5px]"
      >
        <Link href="/" className="font-semibold text-[#6B7280] hover:text-[#1250B5]">
          Beranda
        </Link>
        <ChevronRight className="size-3.5 text-[#9CA3AF]" />
        <Link
          href={categoryBreadcrumb.href}
          className="font-semibold text-[#6B7280] hover:text-[#1250B5]"
        >
          {categoryBreadcrumb.label}
        </Link>
        <ChevronRight className="size-3.5 text-[#9CA3AF]" />
        <span className="font-extrabold text-[#1250B5] line-clamp-1">
          {product.name}
        </span>
      </nav>

      {/* Main 2-Column Product Hero */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-7 xl:gap-10 items-start">
        {/* LEFT COLUMN: Interactive Gallery & Trust Guarantees */}
        <div className="lg:col-span-5 lg:sticky lg:top-[192px]">
          <div className="relative overflow-hidden rounded-[16px] border border-[#E5E7EB] bg-[#F8FAFC] shadow-2xs">
            {/* Status & Discount Badges */}
            <div className="absolute left-4 top-4 z-10 flex items-center gap-2">
              <span
                className={`rounded-md px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white shadow-xs ${
                  product.badgeType === "SALE"
                    ? "bg-[#FF6B00]"
                    : product.badgeType === "DEAL"
                    ? "bg-[#1250B5]"
                    : "bg-[#0A1D42]"
                }`}
              >
                {product.badgeType}
              </span>
              {product.discountPercent > 0 && (
                <span className="rounded-md bg-[#FFF1E6] px-2.5 py-1 text-[11px] font-extrabold text-[#CC4B00] ring-1 ring-[#FF6B00]/25">
                  Hemat {product.discountPercent}%
                </span>
              )}
            </div>

            {/* Wishlist, Compare & Share Actions */}
            <div className="absolute right-4 top-4 z-10 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label="Simpan ke Wishlist"
                className="flex size-10 items-center justify-center rounded-full bg-white text-[#4B5563] shadow-sm ring-1 ring-black/5 hover:scale-105 hover:text-[#FF6B00] transition"
              >
                <Heart
                  className={`size-5 ${
                    isWishlisted ? "fill-[#FF6B00] text-[#FF6B00]" : ""
                  }`}
                />
              </button>
              <button
                type="button"
                onClick={() => toggleCompare(product.id)}
                aria-label="Bandingkan Produk"
                title="Bandingkan Produk"
                className={`flex size-10 items-center justify-center rounded-full shadow-sm ring-1 ring-black/5 hover:scale-105 transition ${
                  isCompared
                    ? "bg-[#1250B5] text-white"
                    : "bg-white text-[#4B5563] hover:text-[#1250B5]"
                }`}
              >
                <Scale className="size-4" />
              </button>
              <button
                type="button"
                onClick={handleShare}
                aria-label="Bagikan link produk"
                className="flex size-10 items-center justify-center rounded-full bg-white text-[#4B5563] shadow-sm ring-1 ring-black/5 hover:scale-105 hover:text-[#1250B5] transition"
              >
                <Share2 className="size-4" />
              </button>
            </div>

            {/* Active Stage Preview */}
            <div className="flex aspect-square w-full items-center justify-center p-8 sm:p-10">
              {activeSlide === 0 && (
                <img
                  src={product.image}
                  alt={product.name}
                  className="max-h-[340px] w-auto object-contain transition-transform duration-300 hover:scale-105"
                />
              )}

              {activeSlide === 1 && (
                <div className="w-full max-w-sm rounded-2xl border border-[#1250B5]/15 bg-white p-6 shadow-sm">
                  <span className="inline-block rounded-full bg-[#EBF3FF] px-3 py-1 text-[11px] font-extrabold text-[#1250B5]">
                    RINGKASAN KANDUNGAN &amp; NILAI
                  </span>
                  <h3 className="mt-3 text-[16px] font-extrabold text-[#111827]">
                    {product.brand} — {activeVariant.label}
                  </h3>
                  <div className="mt-4 space-y-3">
                    {detail.nutritionMetrics.map((m) => (
                      <div key={m.label}>
                        <div className="mb-1 flex justify-between text-[12px] font-bold">
                          <span className="text-[#4B5563]">{m.label}</span>
                          <span className="text-[#1250B5]">{m.value}</span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-[#EBF3FF]">
                          <div
                            className="h-full rounded-full bg-[#1250B5]"
                            style={{ width: `${m.percent}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeSlide === 2 && (
                <div className="w-full max-w-sm rounded-2xl bg-gradient-to-br from-[#0A1D42] to-[#1250B5] p-6 text-white shadow-md">
                  <ShieldCheck className="size-10 text-[#FF6B00]" />
                  <h3 className="mt-3 text-[18px] font-extrabold">
                    Jaminan 100% Produk Resmi
                  </h3>
                  <ul className="mt-4 space-y-2.5 text-[12.5px] text-white/90">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#FFD3B0]" />
                      <span>
                        <strong>Asal Resmi:</strong> {detail.origin}
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#FFD3B0]" />
                      <span>
                        <strong>Masa Kedaluwarsa:</strong> {detail.expiryGuarantee}
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#FFD3B0]" />
                      <span>
                        <strong>Penyimpanan Gudang:</strong> Suhu terkontrol &amp;
                        bebas lembap.
                      </span>
                    </li>
                  </ul>
                </div>
              )}
            </div>
          </div>

          {/* 3 Interactive Thumbnails */}
          <div className="mt-3 grid grid-cols-3 gap-3">
            <button
              type="button"
              onClick={() => setActiveSlide(0)}
              className={`flex h-20 items-center justify-center rounded-xl border bg-white p-2 transition ${
                activeSlide === 0
                  ? "border-[#1250B5] ring-2 ring-[#1250B5]/25"
                  : "border-[#E5E7EB] hover:border-[#1250B5]/50"
              }`}
            >
              <img
                src={product.image}
                alt="Foto Produk"
                className="max-h-full w-auto object-contain"
              />
            </button>
            <button
              type="button"
              onClick={() => setActiveSlide(1)}
              className={`flex h-20 flex-col items-center justify-center rounded-xl border bg-[#EBF3FF]/60 p-2 text-center transition ${
                activeSlide === 1
                  ? "border-[#1250B5] ring-2 ring-[#1250B5]/25"
                  : "border-[#E5E7EB] hover:border-[#1250B5]/50"
              }`}
            >
              <Award className="size-5 text-[#1250B5]" />
              <span className="mt-1 text-[11px] font-extrabold text-[#1250B5]">
                Info Nutrisi
              </span>
            </button>
            <button
              type="button"
              onClick={() => setActiveSlide(2)}
              className={`flex h-20 flex-col items-center justify-center rounded-xl border bg-[#0A1D42]/5 p-2 text-center transition ${
                activeSlide === 2
                  ? "border-[#1250B5] ring-2 ring-[#1250B5]/25"
                  : "border-[#E5E7EB] hover:border-[#1250B5]/50"
              }`}
            >
              <ShieldCheck className="size-5 text-[#FF6B00]" />
              <span className="mt-1 text-[11px] font-extrabold text-[#0A1D42]">
                Garansi Ori
              </span>
            </button>
          </div>

          {/* Mini Trust Bar */}
          <div className="mt-4 grid grid-cols-3 gap-2 rounded-xl border border-[#E5E7EB] bg-white p-3 text-center text-[11px] font-bold text-[#4B5563]">
            <div className="flex flex-col items-center gap-1">
              <ShieldCheck className="size-4 text-[#1250B5]" />
              <span>100% Original</span>
            </div>
            <div className="flex flex-col items-center gap-1 border-x border-[#F3F4F6]">
              <PackageCheck className="size-4 text-[#FF6B00]" />
              <span>Batch Segar</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <RefreshCw className="size-4 text-emerald-600" />
              <span>Retur 7 Hari</span>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Product Specs, Pricing, Variant & Buy Box */}
        <div className="lg:col-span-7 space-y-5">
          {/* Brand, Rating & SKU */}
          <div>
            <div className="flex flex-wrap items-center gap-2.5 text-[12px]">
              <Link
                href={`/brand?brand=${encodeURIComponent(product.brand)}`}
                className="rounded-full bg-[#EBF3FF] px-3 py-1 font-extrabold text-[#1250B5] hover:bg-[#1250B5] hover:text-white transition"
              >
                {product.brand}
              </Link>
              <button
                type="button"
                onClick={() => setActiveTab("ulasan")}
                className="inline-flex items-center gap-1 font-bold text-[#111827] hover:text-[#1250B5]"
              >
                <Star className="size-4 fill-[#FACC15] text-[#FACC15]" />
                <span>{product.rating.toFixed(1)}</span>
                <span className="text-[#6B7280] font-medium">
                  ({product.reviewCount + reviews.length - detail.reviews.length} ulasan)
                </span>
              </button>
              <span className="text-[#9CA3AF]">•</span>
              <span className="font-semibold text-[#6B7280]">SKU: {detail.sku}</span>
            </div>

            <h1 className="mt-2.5 text-[24px] sm:text-[30px] font-extrabold leading-[1.2] tracking-tight text-[#111827]">
              {product.name}
            </h1>
            <p className="mt-2 text-[14px] leading-relaxed text-[#4B5563]">
              {product.description}
            </p>
          </div>

          {/* Highlight Pills */}
          <div className="flex flex-wrap gap-2">
            {activePet && petMatch?.matched && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-3.5 py-1 text-[12px] font-extrabold text-white shadow-xs">
                <PawPrint className="size-3.5" />
                Cocok untuk {activePet.name} ({petMatch.score}%)
              </span>
            )}
            {product.highlights.map((h) => (
              <span
                key={h}
                className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[12px] font-bold text-emerald-800"
              >
                <CheckCircle2 className="size-3.5 text-emerald-600" />
                {h}
              </span>
            ))}
          </div>

          {/* Price Card */}
          <div className="rounded-[14px] border border-[#E5E7EB] bg-[#F8FAFC] p-5">
            <div className="flex flex-wrap items-baseline gap-3">
              <span className="text-[30px] sm:text-[34px] font-extrabold tracking-tight text-[#FF6B00]">
                {formatRupiah(effectiveUnitPrice)}
              </span>
              {effectiveOriginalPrice && (
                <span className="text-[16px] font-semibold text-[#9CA3AF] line-through">
                  {formatRupiah(effectiveOriginalPrice)}
                </span>
              )}
              {savingsAmount > 0 && (
                <span className="rounded-full bg-emerald-100 px-3 py-0.5 text-[12px] font-extrabold text-emerald-800">
                  Hemat {formatRupiah(savingsAmount)}
                </span>
              )}
            </div>

            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[12.5px]">
              {unitPriceText && (
                <span className="font-bold text-[#4B5563]">{unitPriceText}</span>
              )}
              <span className="inline-flex items-center gap-1 font-bold text-[#1250B5]">
                <Sparkles className="size-3.5 text-[#FF6B00]" />
                Cashback PawClub 3% (+{formatRupiah(Math.round(effectiveUnitPrice * 0.03))})
              </span>
            </div>
          </div>

          {/* Variant Selector Cards */}
          <div>
            <div className="mb-2.5 flex items-center justify-between">
              <p className="text-[13px] font-extrabold text-[#111827]">
                Pilih Ukuran Kemasan:{" "}
                <span className="text-[#1250B5]">{activeVariant.label}</span>
              </p>
              <span className="text-[11.5px] font-semibold text-emerald-700">
                ✓ Stok Tersedia
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {product.variants.map((v, idx) => {
                const isSelected = idx === selectedVariantIdx;
                const isEconomyPack = idx > 0;
                return (
                  <button
                    key={v.label}
                    type="button"
                    onClick={() => setSelectedVariantIdx(idx)}
                    className={`relative flex flex-col items-start rounded-xl border p-3.5 text-left transition ${
                      isSelected
                        ? "border-[#1250B5] bg-[#EBF3FF]/70 ring-2 ring-[#1250B5]/20"
                        : "border-[#E5E7EB] bg-white hover:border-[#1250B5]/50"
                    }`}
                  >
                    {isEconomyPack && (
                      <span className="absolute -top-2.5 right-2.5 rounded-full bg-[#FF6B00] px-2 py-0.5 text-[9.5px] font-extrabold text-white shadow-2xs">
                        Lebih Hemat
                      </span>
                    )}
                    <span className="text-[13.5px] font-extrabold text-[#0A1D42]">
                      {v.label}
                    </span>
                    <span className="mt-0.5 text-[13px] font-extrabold text-[#FF6B00]">
                      {formatRupiah(v.price)}
                    </span>
                    {v.originalPrice && (
                      <span className="text-[11px] text-[#9CA3AF] line-through">
                        {formatRupiah(v.originalPrice)}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Beli Sekali vs Langganan Auto-Ship Toggle */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setPurchaseMode("once")}
              className={`flex items-start gap-3 rounded-xl border p-3.5 text-left transition ${
                purchaseMode === "once"
                  ? "border-[#1250B5] bg-[#EBF3FF]/50 ring-1 ring-[#1250B5]"
                  : "border-[#E5E7EB] bg-white hover:border-[#1250B5]/40"
              }`}
            >
              <span
                className={`mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full border-2 ${
                  purchaseMode === "once"
                    ? "border-[#1250B5] bg-[#1250B5]"
                    : "border-[#9CA3AF]"
                }`}
              >
                {purchaseMode === "once" && (
                  <span className="size-1.5 rounded-full bg-white" />
                )}
              </span>
              <div>
                <p className="text-[13px] font-extrabold text-[#111827]">
                  Beli Sekali
                </p>
                <p className="text-[11.5px] text-[#6B7280]">
                  {formatRupiah(baseUnitPrice)} • Tanpa komitmen rutin
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setPurchaseMode("subscribe")}
              className={`flex items-start gap-3 rounded-xl border p-3.5 text-left transition ${
                purchaseMode === "subscribe"
                  ? "border-[#FF6B00] bg-[#FFF1E6]/70 ring-1 ring-[#FF6B00]"
                  : "border-[#E5E7EB] bg-white hover:border-[#FF6B00]/50"
              }`}
            >
              <span
                className={`mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full border-2 ${
                  purchaseMode === "subscribe"
                    ? "border-[#FF6B00] bg-[#FF6B00]"
                    : "border-[#9CA3AF]"
                }`}
              >
                {purchaseMode === "subscribe" && (
                  <span className="size-1.5 rounded-full bg-white" />
                )}
              </span>
              <div className="flex-1">
                <div className="flex items-center justify-between gap-1">
                  <p className="text-[13px] font-extrabold text-[#111827]">
                    Auto-Restock
                  </p>
                  <span className="rounded bg-[#FF6B00] px-1.5 py-0.5 text-[10px] font-extrabold text-white">
                    -5% EKSTRA
                  </span>
                </div>
                <p className="text-[11.5px] text-[#4B5563]">
                  {formatRupiah(Math.round(baseUnitPrice * 0.95))} • Batal kapan saja
                </p>
                {purchaseMode === "subscribe" && (
                  <div className="mt-2 flex gap-1.5">
                    {(["2-minggu", "4-minggu"] as const).map((intv) => (
                      <span
                        key={intv}
                        onClick={(e) => {
                          e.stopPropagation();
                          setSubInterval(intv);
                        }}
                        className={`rounded-full px-2.5 py-0.5 text-[10.5px] font-bold ${
                          subInterval === intv
                            ? "bg-[#0A1D42] text-white"
                            : "bg-white text-[#4B5563] border border-[#E5E7EB]"
                        }`}
                      >
                        Tiap {intv.replace("-", " ")}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </button>
          </div>

          {/* Quantity + Action Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
            <div className="flex h-12 items-center justify-between rounded-full border border-[#E5E7EB] bg-white px-3 sm:w-[132px]">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="flex size-8 items-center justify-center rounded-full text-[#111827] hover:bg-gray-100"
                aria-label="Kurangi jumlah"
              >
                <Minus className="size-4" />
              </button>
              <span className="text-[15px] font-extrabold text-[#111827]">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                className="flex size-8 items-center justify-center rounded-full text-[#111827] hover:bg-gray-100"
                aria-label="Tambah jumlah"
              >
                <Plus className="size-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => handleAddMain(false)}
              className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[#FF6B00] px-6 text-[14.5px] font-extrabold text-white shadow-md transition hover:bg-[#D94E00] active:scale-[0.99]"
            >
              <ShoppingCart className="size-4.5 stroke-[2.3]" />
              <span>
                + Keranjang ({formatRupiah(effectiveUnitPrice * quantity)})
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleAddMain(true)}
              className="flex h-12 items-center justify-center gap-2 rounded-full bg-[#1250B5] px-6 text-[14px] font-extrabold text-white shadow-sm transition hover:bg-[#0C3B8A]"
            >
              <ShoppingBag className="size-4" />
              <span>Beli Sekarang</span>
            </button>
          </div>

          {/* Live Delivery Info Box */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-[#1250B5]/15 bg-[#EBF3FF]/70 px-4 py-3.5">
            <div className="flex items-start gap-3">
              {product.deliveryLabel === "Kirim Instan 2 Jam" ? (
                <Zap className="mt-0.5 size-5 shrink-0 fill-[#1250B5] text-[#1250B5]" />
              ) : (
                <Truck className="mt-0.5 size-5 shrink-0 text-[#1250B5]" />
              )}
              <div>
                <p className="text-[13px] font-extrabold text-[#0A1D42]">
                  {product.deliveryLabel} ke{" "}
                  <span className="text-[#1250B5]">{cityLabel}</span>
                </p>
                <p className="text-[12px] text-[#4B5563]">
                  GoSend / GrabExpress Instant tersedia • Gratis ongkir min. Rp
                  250.000
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setLocationModalOpen(true)}
              className="inline-flex shrink-0 items-center gap-1 self-start sm:self-center rounded-full bg-white px-3.5 py-1.5 text-[12px] font-extrabold text-[#1250B5] shadow-2xs hover:bg-[#1250B5] hover:text-white transition"
            >
              <MapPin className="size-3.5" />
              <span>Ubah Area</span>
            </button>
          </div>
        </div>
      </section>

      {/* SIGNATURE PETSHOP WIDGET: Kalkulator Takaran & Estimasi Awetnya Kemasan */}
      <section className="mt-12 rounded-[16px] border border-[#1250B5]/15 bg-gradient-to-br from-[#EBF3FF] via-white to-[#FFF8F2] p-6 sm:p-8 shadow-2xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-lg">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1250B5] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white">
              <Calculator className="size-3.5" />
              KALKULATOR PINTAR PAWLAND
            </span>
            <h2 className="mt-2.5 text-[21px] sm:text-[24px] font-extrabold text-[#111827]">
              {detail.calculatorMode === "food"
                ? "Hitung Takaran Harian & Lama Pemakaian Pakan"
                : detail.calculatorMode === "care"
                ? "Estimasi Pemakaian Produk Perawatan"
                : "Rekomendasi Ukuran Mainan Sesuai Berat Anabul"}
            </h2>
            <p className="mt-1 text-[13px] text-[#4B5563]">
              Geser berat badan anabul kamu — estimasi langsung menyesuaikan dengan
              kemasan <strong>{activeVariant.label}</strong> yang dipilih.
            </p>

            {/* Quick sync with Active Pet Profile */}
            <div className="mt-3">
              {activePet ? (
                <button
                  type="button"
                  onClick={() => setPetWeightKg(activePet.weightKg)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3.5 py-1 text-[12px] font-extrabold text-emerald-800 hover:bg-emerald-600 hover:text-white transition"
                >
                  <PawPrint className="size-3.5" />
                  <span>
                    Pakai berat {activePet.name} ({activePet.weightKg} kg)
                  </span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setPetProfileModalOpen(true)}
                  className="inline-flex items-center gap-1.5 text-[12px] font-extrabold text-[#1250B5] hover:underline"
                >
                  <PawPrint className="size-3.5" />
                  <span>+ Simpan data berat di Profil Anabul Saya</span>
                </button>
              )}
            </div>

            {/* Controls */}
            <div className="mt-5 space-y-4">
              <div>
                <div className="mb-1.5 flex items-center justify-between text-[13px] font-bold">
                  <span className="text-[#374151]">Berat Badan Anabul</span>
                  <span className="rounded-full bg-[#0A1D42] px-3 py-0.5 text-[12.5px] font-extrabold text-white">
                    {petWeightKg} kg
                  </span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={product.petType === "anjing" ? 40 : 12}
                  step={1}
                  value={petWeightKg}
                  onChange={(e) => setPetWeightKg(Number(e.target.value))}
                  className="w-full accent-[#FF6B00] cursor-pointer"
                />
                <div className="mt-1 flex justify-between text-[11px] font-semibold text-[#6B7280]">
                  <span>1 kg (Kecil)</span>
                  <span>
                    {product.petType === "anjing" ? "20 kg (Sedang)" : "6 kg (Dewasa)"}
                  </span>
                  <span>
                    {product.petType === "anjing" ? "40 kg (Besar)" : "12 kg (Jumbo)"}
                  </span>
                </div>
              </div>

              {detail.calculatorMode !== "toy" && (
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[12px] font-bold text-[#4B5563] mr-1">
                    Tingkat Aktivitas:
                  </span>
                  {(
                    [
                      { id: "indoor", label: "Indoor / Santai" },
                      { id: "normal", label: "Normal" },
                      { id: "aktif", label: "Sangat Aktif" },
                    ] as const
                  ).map((lvl) => (
                    <button
                      key={lvl.id}
                      type="button"
                      onClick={() => setActivityLevel(lvl.id)}
                      className={`rounded-full px-3.5 py-1 text-[12px] font-extrabold transition ${
                        activityLevel === lvl.id
                          ? "bg-[#1250B5] text-white shadow-xs"
                          : "bg-white text-[#4B5563] border border-[#E5E7EB] hover:border-[#1250B5]"
                      }`}
                    >
                      {lvl.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Live Calculated Output Cards */}
          <div className="grid w-full lg:w-auto lg:min-w-[500px] grid-cols-1 sm:grid-cols-3 gap-3.5">
            <div className="rounded-2xl border border-[#E5E7EB] bg-white p-4 shadow-2xs">
              <p className="text-[11.5px] font-bold text-[#6B7280]">
                {calcResult.primaryLabel}
              </p>
              <p className="mt-1.5 font-display text-[22px] font-extrabold text-[#1250B5]">
                {calcResult.primaryMetric}
              </p>
            </div>
            <div className="rounded-2xl border border-[#FF6B00]/25 bg-[#FFF1E6]/60 p-4 shadow-2xs">
              <p className="text-[11.5px] font-bold text-[#9A3412]">
                {calcResult.durationLabel}
              </p>
              <p className="mt-1.5 font-display text-[22px] font-extrabold text-[#FF6B00]">
                {calcResult.durationMetric}
              </p>
            </div>
            <div className="rounded-2xl border border-[#E5E7EB] bg-white p-4 shadow-2xs">
              <p className="text-[11.5px] font-bold text-[#6B7280]">
                {calcResult.costLabel}
              </p>
              <p className="mt-1.5 font-display text-[22px] font-extrabold text-[#0A1D42]">
                {calcResult.costMetric}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FREQUENTLY BOUGHT TOGETHER BUNDLE */}
      <section className="mt-10 rounded-[16px] border border-[#E5E7EB] bg-white p-6 sm:p-7 shadow-2xs">
        <div className="mb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-[19px] sm:text-[21px] font-extrabold text-[#111827]">
              Sering Dibeli Bersamaan
            </h2>
            <p className="text-[13px] text-[#6B7280]">
              Lengkapi kebutuhan harian anabul sekalian dalam 1x ongkir instan.
            </p>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-6">
          <div className="grid flex-1 grid-cols-1 sm:grid-cols-3 gap-3.5">
            {[product, ...bundleCandidates].map((item, index) => {
              const checked = !!bundleChecked[item.id];
              const price =
                item.id === product.id ? baseUnitPrice : item.variants[0].price;
              return (
                <label
                  key={item.id}
                  className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3.5 transition ${
                    checked
                      ? "border-[#1250B5] bg-[#EBF3FF]/40"
                      : "border-[#E5E7EB] opacity-65"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() =>
                      setBundleChecked((prev) => ({
                        ...prev,
                        [item.id]: !prev[item.id],
                      }))
                    }
                    className="size-4 accent-[#1250B5] shrink-0"
                  />
                  <img
                    src={item.image}
                    alt={item.name}
                    className="size-14 shrink-0 rounded-lg bg-white object-contain p-1 border border-[#E5E7EB]"
                  />
                  <div className="min-w-0">
                    {index === 0 && (
                      <span className="text-[10px] font-extrabold uppercase text-[#1250B5]">
                        Produk ini
                      </span>
                    )}
                    <p className="line-clamp-2 text-[12.5px] font-bold leading-snug text-[#111827]">
                      {item.name}
                    </p>
                    <p className="mt-0.5 text-[13px] font-extrabold text-[#FF6B00]">
                      {formatRupiah(price)}
                    </p>
                  </div>
                </label>
              );
            })}
          </div>

          <div className="flex flex-col justify-center rounded-xl bg-[#F8FAFC] p-5 border border-[#E5E7EB] lg:w-[270px] shrink-0">
            <p className="text-[12px] font-bold text-[#6B7280]">
              Total {selectedBundleProducts.length} Produk Terpilih
            </p>
            <p className="mt-1 text-[22px] font-extrabold text-[#111827]">
              {formatRupiah(bundleTotal)}
            </p>
            <button
              type="button"
              disabled={selectedBundleProducts.length === 0}
              onClick={handleAddBundle}
              className="mt-3.5 w-full rounded-full bg-[#1250B5] py-2.5 text-[13px] font-extrabold text-white shadow hover:bg-[#0C3B8A] disabled:opacity-40 transition"
            >
              Masukkan Semua ke Keranjang
            </button>
          </div>
        </div>
      </section>

      {/* TABBED DEEP-DIVE: Deskripsi | Komposisi & Nutrisi | Ulasan Pembeli */}
      <section className="mt-10 rounded-[16px] border border-[#E5E7EB] bg-white overflow-hidden shadow-2xs">
        <div className="flex overflow-x-auto no-scrollbar border-b border-[#E5E7EB] bg-[#F8FAFC] px-4 sm:px-7">
          {(
            [
              { id: "deskripsi", label: "Deskripsi & Penyimpanan" },
              { id: "nutrisi", label: "Komposisi & Analisis Nutrisi" },
              { id: "ulasan", label: `Ulasan Pembeli (${reviews.length})` },
            ] as const
          ).map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`relative shrink-0 px-4 sm:px-6 py-4 text-[13.5px] font-extrabold transition ${
                  active
                    ? "text-[#1250B5]"
                    : "text-[#6B7280] hover:text-[#111827]"
                }`}
              >
                {tab.label}
                {active && (
                  <span className="absolute bottom-0 left-0 right-0 h-[3px] rounded-t-full bg-[#FF6B00]" />
                )}
              </button>
            );
          })}
        </div>

        <div className="p-6 sm:p-8">
          {activeTab === "deskripsi" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-7 space-y-4">
                <h3 className="text-[18px] font-extrabold text-[#111827]">
                  Tentang {product.name}
                </h3>
                <p className="text-[14px] leading-relaxed text-[#374151]">
                  {product.description}
                </p>
                <div className="space-y-2 pt-1">
                  <p className="text-[13px] font-extrabold text-[#111827]">
                    Manfaat Utama untuk Anabul:
                  </p>
                  {product.highlights.map((h) => (
                    <div
                      key={h}
                      className="flex items-center gap-2 text-[13.5px] text-[#374151]"
                    >
                      <Check className="size-4 text-emerald-600 shrink-0 stroke-[2.5]" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 space-y-3 rounded-xl bg-[#F8FAFC] p-5 border border-[#E5E7EB]">
                <h4 className="text-[14px] font-extrabold text-[#0A1D42]">
                  Spesifikasi &amp; Penyimpanan
                </h4>
                <dl className="space-y-2.5 text-[13px]">
                  <div className="flex justify-between gap-4 border-b border-[#E5E7EB] pb-2">
                    <dt className="text-[#6B7280]">Merek Resmi</dt>
                    <dd className="font-bold text-[#111827] text-right">
                      {product.brand}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-[#E5E7EB] pb-2">
                    <dt className="text-[#6B7280]">Asal Distribusi</dt>
                    <dd className="font-bold text-[#111827] text-right">
                      {detail.origin}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-[#E5E7EB] pb-2">
                    <dt className="text-[#6B7280]">Garansi Expired</dt>
                    <dd className="font-bold text-emerald-700 text-right">
                      {detail.expiryGuarantee}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#6B7280] mb-1">Tips Penyimpanan</dt>
                    <dd className="text-[#374151] leading-relaxed">
                      {detail.storageTip}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          )}

          {activeTab === "nutrisi" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-6 space-y-4">
                <h3 className="text-[17px] font-extrabold text-[#111827]">
                  Guaranteed Analysis / Profil Kualitas
                </h3>
                <div className="space-y-3.5">
                  {detail.nutritionMetrics.map((m) => (
                    <div key={m.label}>
                      <div className="mb-1 flex justify-between text-[13px] font-bold">
                        <span className="text-[#374151]">{m.label}</span>
                        <span className="text-[#1250B5]">{m.value}</span>
                      </div>
                      <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#EBF3FF]">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#1250B5] to-[#FF6B00]"
                          style={{ width: `${m.percent}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6 rounded-xl bg-[#F8FAFC] p-5 border border-[#E5E7EB]">
                <h3 className="text-[17px] font-extrabold text-[#111827]">
                  Komposisi Utama
                </h3>
                <ul className="mt-3.5 space-y-2.5">
                  {detail.ingredients.map((ing) => (
                    <li
                      key={ing}
                      className="flex items-start gap-2.5 text-[13.5px] text-[#374151]"
                    >
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#1250B5]" />
                      <span>{ing}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {activeTab === "ulasan" && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl bg-[#EBF3FF]/60 p-5">
                <div className="flex items-center gap-4">
                  <div className="text-center">
                    <p className="font-display text-[38px] font-extrabold leading-none text-[#1250B5]">
                      {product.rating.toFixed(1)}
                    </p>
                    <div className="mt-1 flex justify-center gap-0.5">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star
                          key={s}
                          className="size-3.5 fill-[#FACC15] text-[#FACC15]"
                        />
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-[15px] font-extrabold text-[#111827]">
                      98% Pemilik Anabul Merekomendasikan Produk Ini
                    </p>
                    <p className="text-[12.5px] text-[#4B5563]">
                      Berdasarkan {product.reviewCount} transaksi terverifikasi di
                      Pawland
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setShowReviewForm((prev) => !prev)}
                  className="rounded-full bg-[#1250B5] px-5 py-2.5 text-[13px] font-extrabold text-white hover:bg-[#0C3B8A] transition shrink-0"
                >
                  {showReviewForm ? "Tutup Form" : "Tulis Ulasan Anabul"}
                </button>
              </div>

              {showReviewForm && (
                <form
                  onSubmit={handleSubmitReview}
                  className="rounded-xl border border-[#1250B5]/20 bg-[#F8FAFC] p-5 space-y-3.5"
                >
                  <p className="text-[14px] font-extrabold text-[#111827]">
                    Bagikan Pengalaman Anabul Kamu
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <input
                      type="text"
                      required
                      value={newReviewerName}
                      onChange={(e) => setNewReviewerName(e.target.value)}
                      placeholder="Nama kamu"
                      className="rounded-xl border border-[#E5E7EB] bg-white px-3.5 py-2 text-[13px] focus:border-[#1250B5] focus:outline-none"
                    />
                    <input
                      type="text"
                      value={newPetBadge}
                      onChange={(e) => setNewPetBadge(e.target.value)}
                      placeholder="Ras & Umur (mis: Persia • 2 Thn)"
                      className="rounded-xl border border-[#E5E7EB] bg-white px-3.5 py-2 text-[13px] focus:border-[#1250B5] focus:outline-none"
                    />
                    <select
                      value={newReviewRating}
                      onChange={(e) => setNewReviewRating(Number(e.target.value))}
                      className="rounded-xl border border-[#E5E7EB] bg-white px-3.5 py-2 text-[13px] font-bold focus:border-[#1250B5] focus:outline-none"
                    >
                      <option value={5}>★★★★★ (5 - Sangat Suka)</option>
                      <option value={4}>★★★★☆ (4 - Cocok)</option>
                      <option value={3}>★★★☆☆ (3 - Cukup)</option>
                    </select>
                  </div>
                  <textarea
                    required
                    rows={3}
                    value={newReviewComment}
                    onChange={(e) => setNewReviewComment(e.target.value)}
                    placeholder="Ceritakan reaksi anabul, kondisi kemasan, atau manfaat yang terasa..."
                    className="w-full rounded-xl border border-[#E5E7EB] bg-white px-3.5 py-2 text-[13px] focus:border-[#1250B5] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="rounded-full bg-[#FF6B00] px-6 py-2 text-[13px] font-extrabold text-white hover:bg-[#D94E00]"
                  >
                    Kirim Ulasan
                  </button>
                </form>
              )}

              <div className="divide-y divide-[#F3F4F6]">
                {reviews.map((rev) => {
                  const voted = helpfulClicked.includes(rev.id);
                  return (
                    <div key={rev.id} className="py-5 first:pt-0 last:pb-0">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[14px] font-extrabold text-[#111827]">
                            {rev.author}
                          </span>
                          <span className="rounded-full bg-[#FFF1E6] px-2.5 py-0.5 text-[11px] font-extrabold text-[#CC4B00]">
                            🐾 {rev.petBadge}
                          </span>
                          <span className="rounded bg-[#F3F4F6] px-2 py-0.5 text-[10.5px] font-bold text-[#4B5563]">
                            Varian: {rev.variantBought}
                          </span>
                        </div>
                        <span className="text-[12px] text-[#9CA3AF]">
                          {rev.dateLabel}
                        </span>
                      </div>

                      <div className="mt-1.5 flex items-center gap-0.5">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star
                            key={s}
                            className={`size-3.5 ${
                              s <= rev.rating
                                ? "fill-[#FACC15] text-[#FACC15]"
                                : "text-gray-200"
                            }`}
                          />
                        ))}
                      </div>

                      <p className="mt-2 text-[13.5px] leading-relaxed text-[#374151]">
                        {rev.comment}
                      </p>

                      <button
                        type="button"
                        onClick={() => {
                          if (!voted) setHelpfulClicked((p) => [...p, rev.id]);
                        }}
                        className={`mt-2.5 inline-flex items-center gap-1.5 text-[12px] font-bold transition ${
                          voted
                            ? "text-[#1250B5]"
                            : "text-[#6B7280] hover:text-[#1250B5]"
                        }`}
                      >
                        <ThumbsUp className="size-3.5" />
                        <span>
                          Membantu ({rev.helpfulCount + (voted ? 1 : 0)})
                        </span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Related Products Grid */}
      <section className="mt-12">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-[20px] sm:text-[24px] font-extrabold text-[#111827]">
            Produk Serupa Rekomendasi Pawland
          </h2>
          <Link
            href={categoryBreadcrumb.href}
            className="text-[13px] font-extrabold text-[#1250B5] hover:underline"
          >
            Lihat Semua →
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-4">
          {relatedProducts.map((rel) => (
            <ProductCard key={rel.id} product={rel} />
          ))}
        </div>
      </section>

      {/* Sticky Mobile Bottom Buy Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 flex lg:hidden items-center justify-between gap-3 border-t border-[#E5E7EB] bg-white/95 px-4 py-3 shadow-[0_-6px_20px_rgba(0,0,0,0.08)] backdrop-blur-md">
        <div>
          <p className="text-[10.5px] font-bold text-[#6B7280]">
            {activeVariant.label} • {quantity}x
          </p>
          <p className="text-[17px] font-extrabold text-[#FF6B00] leading-tight">
            {formatRupiah(effectiveUnitPrice * quantity)}
          </p>
        </div>
        <button
          type="button"
          onClick={() => handleAddMain(false)}
          className="inline-flex flex-1 max-w-[220px] items-center justify-center gap-2 rounded-full bg-[#FF6B00] py-3 text-[13.5px] font-extrabold text-white shadow hover:bg-[#D94E00]"
        >
          <ShoppingCart className="size-4" />
          <span>+ Keranjang</span>
        </button>
      </div>
    </div>
  );
}
