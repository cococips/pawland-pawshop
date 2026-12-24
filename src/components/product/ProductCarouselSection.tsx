"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ProductItem } from "@/data/home-data";
import ProductCard from "@/components/product/ProductCard";
import { useShopStore } from "@/store/use-shop-store";

interface ProductCarouselSectionProps {
  id: string;
  title: string;
  products: ProductItem[];
  viewAllHref?: string;
}

export default function ProductCarouselSection({
  id,
  title,
  products,
  viewAllHref,
}: ProductCarouselSectionProps) {
  const { openProductCollection } = useShopStore();
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    slidesToScroll: 1,
    containScroll: "trimSnaps",
  });

  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setCanPrev(emblaApi.canScrollPrev());
    setCanNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const raf = requestAnimationFrame(onSelect);
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      cancelAnimationFrame(raf);
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <section
      id={id}
      className="mx-auto w-full max-w-[1440px] px-3.5 sm:px-6 pt-7 sm:pt-12"
    >
      {/* Section Header (Left+Right on Mobile, Centered+Right on Tablet/Desktop) */}
      <div className="relative mb-3.5 sm:mb-6 flex items-center justify-between sm:justify-center gap-2">
        <h2 className="text-[17.5px] xs:text-[19px] sm:text-[24px] lg:text-[26px] font-extrabold tracking-tight text-[#111827] sm:text-center">
          {title}
        </h2>
        {viewAllHref ? (
          <Link
            href={viewAllHref}
            className="sm:absolute sm:right-0 rounded-full border border-[#1250B5] bg-white px-3 sm:px-5 py-1 sm:py-1.5 text-[11.5px] sm:text-[12.5px] font-bold text-[#1250B5] transition hover:bg-[#1250B5] hover:text-white shrink-0"
          >
            Lihat Semua
          </Link>
        ) : (
          <button
            type="button"
            onClick={() => openProductCollection(title, products)}
            className="sm:absolute sm:right-0 rounded-full border border-[#1250B5] bg-white px-3 sm:px-5 py-1 sm:py-1.5 text-[11.5px] sm:text-[12.5px] font-bold text-[#1250B5] transition hover:bg-[#1250B5] hover:text-white shrink-0"
          >
            Lihat Semua
          </button>
        )}
      </div>

      {/* Embla Carousel Track — Mobile shows 2.15 cards so 3rd card peeks naturally */}
      <div className="relative group/carousel">
        <div className="overflow-hidden py-1" ref={emblaRef}>
          <div className="-ml-2.5 sm:-ml-4 flex">
            {products.map((product) => (
              <div
                key={product.id}
                className="min-w-0 shrink-0 grow-0 basis-[46.5%] xs:basis-[44%] sm:basis-1/3 md:basis-1/4 lg:basis-1/5 xl:basis-1/6 pl-2.5 sm:pl-4"
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>

        {/* Clean Floating Circular Carousel Controls (Hidden on phones to avoid covering cards) */}
        {canPrev && (
          <button
            type="button"
            onClick={() => emblaApi?.scrollPrev()}
            aria-label="Geser ke kiri"
            className="hidden sm:flex absolute -left-3 top-1/2 z-20 size-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#E5E7EB] bg-white text-[#1250B5] shadow-md transition hover:bg-[#1250B5] hover:text-white"
          >
            <ChevronLeft className="size-5" />
          </button>
        )}
        {canNext && (
          <button
            type="button"
            onClick={() => emblaApi?.scrollNext()}
            aria-label="Geser ke kanan"
            className="hidden sm:flex absolute -right-3 top-1/2 z-20 size-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#E5E7EB] bg-white text-[#1250B5] shadow-md transition hover:bg-[#1250B5] hover:text-white"
          >
            <ChevronRight className="size-5" />
          </button>
        )}
      </div>
    </section>
  );
}
