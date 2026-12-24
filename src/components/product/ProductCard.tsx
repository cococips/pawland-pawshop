"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Check,
  Eye,
  Heart,
  Scale,
  ShoppingCart,
  Star,
  Truck,
  Zap,
} from "lucide-react";
import type { ProductItem } from "@/data/home-data";
import { scoreProductForPet } from "@/lib/pet-matching";
import { formatRupiah } from "@/lib/format";
import { useHydrated } from "@/hooks/use-hydrated";
import { useShopStore } from "@/store/use-shop-store";

interface ProductCardProps {
  product: ProductItem;
}

export default function ProductCard({ product }: ProductCardProps) {
  const {
    wishlist,
    compareIds,
    pets,
    activePetId,
    addToCart,
    toggleWishlist,
    toggleCompare,
    openQuickView,
  } = useShopStore();
  const mounted = useHydrated();
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [justAdded, setJustAdded] = useState(false);

  const activeVariant = product.variants[selectedVariantIdx] ?? product.variants[0];
  const isWishlisted = mounted && wishlist.includes(product.id);
  const isCompared = mounted && compareIds.includes(product.id);
  const activePet = mounted
    ? pets.find((p) => p.id === activePetId) ?? null
    : null;
  const petMatch = activePet ? scoreProductForPet(product, activePet) : null;
  const hasDiscount = product.discountPercent > 0 && !!activeVariant.originalPrice;

  const badgeStyles =
    product.badgeType === "SALE"
      ? "bg-[#FF6B00] text-white"
      : product.badgeType === "DEAL"
      ? "bg-[#1250B5] text-white"
      : "bg-[#0A1D42] text-white";

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, selectedVariantIdx, 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1100);
  };

  return (
    <article className="group relative flex h-full flex-col justify-between rounded-[10px] border border-[#E5E7EB] bg-white p-2.5 sm:p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1250B5]/45 hover:shadow-[0_12px_28px_rgba(18,80,181,0.1)]">
      {/* Top Section: Badge + Quick Actions + Product Packshot */}
      <div>
        <div className="relative mb-2 sm:mb-3 flex aspect-square w-full items-center justify-center overflow-hidden rounded-[8px] bg-[#F8FAFC] p-2 sm:p-3">
          {/* Top-left Status Badge (SALE / DEAL / BARU) */}
          <span
            className={`absolute left-1.5 top-1.5 sm:left-2 sm:top-2 z-10 rounded-[5px] px-1.5 sm:px-2 py-0.5 text-[9.5px] sm:text-[10px] font-extrabold uppercase tracking-wider shadow-2xs ${badgeStyles}`}
          >
            {product.badgeType}
          </span>

          {/* Top-right Wishlist, Compare & (Desktop) Quick-View Buttons */}
          <div className="absolute right-1.5 top-1.5 sm:right-2 sm:top-2 z-10 flex flex-col gap-1 sm:gap-1.5">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                toggleWishlist(product.id);
              }}
              aria-label="Simpan ke Wishlist"
              className="flex size-6.5 sm:size-7 items-center justify-center rounded-full bg-white/95 text-[#4B5563] shadow-xs ring-1 ring-black/5 transition hover:scale-105 hover:text-[#FF6B00]"
            >
              <Heart
                className={`size-3.5 ${
                  isWishlisted ? "fill-[#FF6B00] text-[#FF6B00]" : ""
                }`}
              />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                toggleCompare(product.id);
              }}
              title={isCompared ? "Hapus dari Bandingkan" : "Bandingkan Produk"}
              aria-label="Bandingkan Produk"
              className={`flex size-6.5 sm:size-7 items-center justify-center rounded-full shadow-xs ring-1 ring-black/5 transition hover:scale-105 ${
                isCompared
                  ? "bg-[#1250B5] text-white opacity-100"
                  : "bg-white/95 text-[#4B5563] opacity-90 sm:opacity-0 sm:group-hover:opacity-100 hover:text-[#1250B5]"
              }`}
            >
              <Scale className="size-3 sm:size-3.5" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                openQuickView(product);
              }}
              aria-label="Lihat Detail Cepat"
              className="hidden sm:flex size-7 items-center justify-center rounded-full bg-white/95 text-[#4B5563] sm:opacity-0 sm:group-hover:opacity-100 shadow-xs ring-1 ring-black/5 transition hover:scale-105 hover:text-[#1250B5]"
            >
              <Eye className="size-3.5" />
            </button>
          </div>

          {/* Personalized Pet Profile Match Badge */}
          {activePet && petMatch?.matched && (
            <span className="absolute bottom-1.5 left-1.5 sm:bottom-2 sm:left-2 z-10 inline-flex items-center gap-1 rounded-full bg-emerald-600/95 px-2 sm:px-2.5 py-0.5 text-[9.5px] sm:text-[10px] font-extrabold text-white shadow-xs backdrop-blur-xs">
              <span>🐾</span>
              <span className="max-w-[96px] sm:max-w-[125px] truncate">
                Cocok u/ {activePet.name}
              </span>
            </span>
          )}

          <Link
            href={`/produk/${product.slug}`}
            className="flex size-full items-center justify-center focus:outline-none"
          >
            <img
              src={product.image}
              alt={product.name}
              loading="lazy"
              className="max-h-[114px] xs:max-h-[130px] sm:max-h-[152px] w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </Link>
        </div>

        {/* Fixed-Height Discount Label Row */}
        <div className="mb-0.5 flex h-4 items-center justify-between">
          {hasDiscount ? (
            <span className="text-[10px] sm:text-[11px] font-extrabold tracking-wide text-[#FF6B00]">
              {product.discountPercent}% OFF
            </span>
          ) : (
            <span className="text-[10px] sm:text-[10.5px] font-bold tracking-wide text-[#1250B5]">
              HARGA RESMI
            </span>
          )}
          <span className="inline-flex items-center gap-0.5 text-[10.5px] sm:text-[11px] font-bold text-[#4B5563]">
            <Star className="size-3 fill-[#FACC15] text-[#FACC15]" />
            {product.rating.toFixed(1)}
          </span>
        </div>

        {/* Price + Signature Orange Cart Button Row */}
        <div className="mb-1.5 sm:mb-2 flex min-h-[40px] sm:min-h-[44px] items-center justify-between gap-1.5">
          <div className="min-w-0">
            <p
              className={`truncate text-[13.5px] xs:text-[14.5px] sm:text-[16px] font-extrabold leading-tight ${
                hasDiscount ? "text-[#FF6B00]" : "text-[#111827]"
              }`}
            >
              {formatRupiah(activeVariant.price)}
            </p>
            <div className="h-3.5 sm:h-4">
              {hasDiscount && activeVariant.originalPrice ? (
                <p className="truncate text-[10px] sm:text-[11px] font-medium text-[#9CA3AF] line-through">
                  {formatRupiah(activeVariant.originalPrice)}
                </p>
              ) : (
                <p className="truncate text-[10px] sm:text-[10.5px] font-medium text-[#6B7280]">
                  Stok Segar
                </p>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            aria-label={`Tambah ${product.name} ke keranjang`}
            className={`flex size-8 sm:size-9 shrink-0 items-center justify-center rounded-full text-white shadow-sm transition active:scale-95 ${
              justAdded
                ? "bg-emerald-600"
                : "bg-[#FF6B00] hover:bg-[#D94E00]"
            }`}
          >
            {justAdded ? (
              <Check className="size-3.5 sm:size-4 stroke-[2.8]" />
            ) : (
              <ShoppingCart className="size-3.5 sm:size-4 stroke-[2.3]" />
            )}
          </button>
        </div>

        {/* Product Title (2-line fixed height) */}
        <h3 className="mb-2 sm:mb-2.5 min-h-[34px] sm:min-h-[36px]">
          <Link
            href={`/produk/${product.slug}`}
            className="line-clamp-2 block text-left text-[12px] sm:text-[13px] font-bold leading-[17px] sm:leading-[18px] text-[#111827] group-hover:text-[#1250B5] transition"
          >
            {product.name}
          </Link>
        </h3>
      </div>

      {/* Bottom Anchored Section: Interactive Variant Selector + Delivery Pill */}
      <div className="pt-0.5 sm:pt-1">
        {/* Clickable Size / Weight Variant Pills */}
        <div className="mb-2 sm:mb-2.5 flex flex-wrap items-center gap-1 sm:gap-1.5 min-h-[22px] sm:min-h-[24px]">
          {product.variants.map((variant, idx) => {
            const isSelected = idx === selectedVariantIdx;
            return (
              <button
                key={variant.label}
                type="button"
                onClick={() => setSelectedVariantIdx(idx)}
                className={`rounded-[5px] px-1.5 sm:px-2 py-0.5 text-[10px] sm:text-[10.5px] font-extrabold tracking-wide transition ${
                  isSelected
                    ? "bg-[#0A1D42] text-white shadow-2xs"
                    : "border border-[#E5E7EB] bg-[#F8FAFC] text-[#4B5563] hover:border-[#1250B5] hover:text-[#1250B5]"
                }`}
              >
                {variant.label}
              </button>
            );
          })}
        </div>

        {/* Delivery Guarantee Bar */}
        <div className="flex h-6.5 sm:h-7 w-full items-center justify-center gap-1 sm:gap-1.5 rounded-[6px] bg-[#EBF3FF] px-1.5 sm:px-2 text-[10px] sm:text-[11px] font-bold text-[#1250B5]">
          {product.deliveryLabel === "Kirim Instan 2 Jam" ? (
            <Zap className="size-3 fill-[#1250B5] text-[#1250B5] shrink-0" />
          ) : (
            <Truck className="size-3 text-[#1250B5] shrink-0" />
          )}
          <span className="truncate">{product.deliveryLabel}</span>
        </div>
      </div>
    </article>
  );
}
