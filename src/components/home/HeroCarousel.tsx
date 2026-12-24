"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { CheckCircle2, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { HERO_SLIDES } from "@/data/home-data";
import { useHydrated } from "@/hooks/use-hydrated";
import { useShopStore } from "@/store/use-shop-store";

export default function HeroCarousel() {
  const { tierPromoClaimed, claimTierPromo } = useShopStore();
  const mounted = useHydrated();
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  // Relaxed, non-distracting 7.5s auto-glide that pauses on hover or hidden tab
  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      if (typeof document !== "undefined" && document.hidden) return;
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 7500);
    return () => clearInterval(timer);
  }, [paused]);

  const prevSlide = () =>
    setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const nextSlide = () =>
    setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    setPaused(true);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(delta) > 40) {
      if (delta < 0) nextSlide();
      else prevSlide();
    }
    touchStartX.current = null;
    setPaused(false);
  };

  const isClaimed = mounted && tierPromoClaimed;

  return (
    <div className="mx-auto w-full max-w-[1440px] px-3.5 sm:px-6">
      {/* 04 Hero Banner Section with Smooth Calm Horizontal Glide */}
      <section
        aria-label="Promo Utama Pawland"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="pt-3 sm:pt-4"
      >
        <div className="relative overflow-hidden rounded-[12px] shadow-[0_10px_30px_rgba(18,80,181,0.12)]">
          {/* Silky Smooth Horizontal Sliding Track (850ms relaxed cubic-bezier) */}
          <div
            className="flex transition-transform duration-[850ms] ease-[cubic-bezier(0.25,1,0.5,1)] will-change-transform motion-reduce:transition-none"
            style={{ transform: `translate3d(-${activeSlide * 100}%, 0, 0)` }}
          >
            {HERO_SLIDES.map((slide) => (
              <div key={slide.id} className="w-full shrink-0">
                {slide.type === "pawfest" ? (
                  /* Slide 1: Exact Figma 12.12 Paw Fest (Responsive Mobile + Desktop) */
                  <div className="relative min-h-[218px] sm:min-h-[360px] lg:h-[420px] w-full bg-[#1250B5]">
                    <img
                      src={slide.bgImage}
                      alt="12.12 Paw Fest Promo"
                      className="absolute inset-0 size-full object-cover object-[78%_center] sm:object-center"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#0A1D42]/80 via-[#0A1D42]/35 to-transparent md:hidden" />

                    {/* Mobile Layout (< md): Compact, unobstructed pets on right, zero arrow overlap */}
                    <div className="relative z-10 flex min-h-[218px] flex-col justify-between px-4 pt-4 pb-10 sm:px-10 sm:py-7 md:hidden">
                      <div className="flex items-center gap-3">
                        <div className="rotate-1 rounded-[12px] bg-white px-3 py-2 shadow-lg ring-1 ring-black/5">
                          <p className="text-[11px] font-extrabold leading-tight text-[#1250B5]">
                            {slide.stickerTop}
                          </p>
                          <p className="font-display text-[32px] xs:text-[38px] font-extrabold leading-[0.9] text-[#FF6B00]">
                            {slide.stickerBig}
                          </p>
                          <p className="mt-0.5 text-[10.5px] font-extrabold leading-tight text-[#0A1D42]">
                            {slide.stickerBottom}
                          </p>
                        </div>

                        <div>
                          <p className="font-display text-[38px] xs:text-[46px] font-extrabold leading-[0.86] tracking-[-1px] text-white drop-shadow-xs">
                            {slide.headlineTop}
                          </p>
                          <p className="font-display text-[23px] xs:text-[28px] font-extrabold leading-[0.95] tracking-[-0.5px] text-white drop-shadow-xs">
                            {slide.headlineBottom}
                          </p>
                        </div>
                      </div>

                      <div className="mt-3.5 flex flex-wrap items-center gap-2.5">
                        <Link
                          href={slide.ctaHref}
                          className="inline-flex items-center justify-center rounded-full bg-[#FF6B00] px-4.5 py-2 text-[12.5px] font-extrabold text-white shadow-md active:scale-95"
                        >
                          {slide.ctaLabel}
                        </Link>
                        <span className="text-[10px] font-semibold text-white/90 drop-shadow-2xs">
                          {slide.footnote}
                        </span>
                      </div>
                    </div>

                    {/* Desktop / Tablet Layout (md:+): Exact Figma 144:52 Composition */}
                    <div className="relative z-10 hidden md:flex h-full min-h-[360px] lg:h-[420px] flex-col justify-center px-14 lg:px-[70px] py-8">
                      <div className="flex items-center gap-10 lg:gap-14">
                        <div className="flex flex-col items-start gap-5">
                          <div className="rotate-2 rounded-[16px] bg-white px-6 py-4 shadow-xl ring-1 ring-black/5">
                            <p className="text-[21px] font-extrabold leading-tight text-[#1250B5]">
                              {slide.stickerTop}
                            </p>
                            <p className="font-display text-[78px] lg:text-[84px] font-extrabold leading-[0.92] text-[#FF6B00]">
                              {slide.stickerBig}
                            </p>
                            <p className="mt-0.5 text-[19px] font-extrabold leading-tight text-[#0A1D42]">
                              {slide.stickerBottom}
                            </p>
                          </div>

                          <Link
                            href={slide.ctaHref}
                            className="inline-flex items-center justify-center rounded-full bg-[#FF6B00] px-8 py-3.5 text-[17px] font-extrabold text-white shadow-lg transition hover:scale-[1.03] hover:bg-[#D94E00]"
                          >
                            {slide.ctaLabel}
                          </Link>
                        </div>

                        <div className="pb-6">
                          <p className="font-display text-[92px] xl:text-[116px] font-extrabold leading-[0.86] tracking-[-2px] text-white drop-shadow-xs">
                            {slide.headlineTop}
                          </p>
                          <p className="font-display text-[56px] xl:text-[68px] font-extrabold leading-[0.95] tracking-[-1px] text-[#0A1D42]">
                            {slide.headlineBottom}
                          </p>
                          <p className="mt-3 text-[12.5px] font-semibold text-white/95">
                            {slide.footnote}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Slide 2 & Slide 3: Campaign Slides */
                  <div
                    className={`relative flex min-h-[218px] sm:min-h-[360px] lg:h-[420px] w-full flex-row items-center justify-between gap-3 overflow-hidden px-4 pt-4 pb-10 sm:px-16 sm:py-8 lg:px-20 ${
                      slide.theme === "blue"
                        ? "bg-gradient-to-r from-[#1250B5] via-[#175FD4] to-[#FF6B00]"
                        : "bg-gradient-to-r from-[#0A1D42] via-[#102C63] to-[#1250B5]"
                    }`}
                  >
                    <div className="relative z-10 max-w-xl text-white">
                      <span className="mb-2 sm:mb-3 inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 sm:px-3.5 py-0.5 sm:py-1 text-[10px] sm:text-[11.5px] font-extrabold uppercase tracking-wider text-[#FFD3B0] backdrop-blur-xs">
                        <Sparkles className="size-3 sm:size-3.5" />
                        {slide.badge}
                      </span>
                      <h2 className="text-[19px] xs:text-[22px] sm:text-[36px] lg:text-[42px] font-extrabold leading-[1.14] tracking-tight">
                        {slide.title}
                      </h2>
                      <p className="mt-1.5 sm:mt-3 max-w-lg line-clamp-2 sm:line-clamp-none text-[12px] sm:text-[15.5px] leading-relaxed text-white/90">
                        {slide.subtitle}
                      </p>
                      <div className="mt-3.5 sm:mt-6">
                        <Link
                          href={slide.ctaHref}
                          className="inline-flex items-center justify-center rounded-full bg-[#FF6B00] px-4.5 sm:px-8 py-2 sm:py-3.5 text-[12.5px] sm:text-[16px] font-extrabold text-white shadow-lg transition hover:scale-[1.03] hover:bg-[#D94E00]"
                        >
                          {slide.ctaLabel}
                        </Link>
                      </div>
                    </div>

                    <div className="relative z-10 flex size-[96px] xs:size-[118px] sm:size-[230px] lg:size-[310px] shrink-0 items-center justify-center overflow-hidden rounded-full border-4 sm:border-8 border-white/25 bg-white shadow-xl sm:shadow-2xl">
                      <img
                        src={slide.accentImage}
                        alt={slide.title}
                        className="size-full object-cover"
                      />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Left & Right Orange Circular Navigation Arrows (Desktop/Tablet only — Mobile uses swipe + dots) */}
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Slide sebelumnya"
            className="hidden md:flex absolute left-[18px] top-1/2 z-20 size-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#FF6B00]/95 text-white shadow-md backdrop-blur-xs transition hover:scale-105 hover:bg-[#D94E00]"
          >
            <ChevronLeft className="size-5 stroke-[2.6]" />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Slide berikutnya"
            className="hidden md:flex absolute right-[18px] top-1/2 z-20 size-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#FF6B00]/95 text-white shadow-md backdrop-blur-xs transition hover:scale-105 hover:bg-[#D94E00]"
          >
            <ChevronRight className="size-5 stroke-[2.6]" />
          </button>

          {/* Calm Minimal Slide Indicator Dots */}
          <div className="absolute bottom-2.5 sm:bottom-3.5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1.5 sm:gap-2 rounded-full bg-[#0A1D42]/45 px-2.5 py-1 sm:px-3 sm:py-1.5 backdrop-blur-xs">
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setActiveSlide(idx)}
                aria-label={`Pilih slide ${idx + 1}`}
                className={`h-1.5 sm:h-2 rounded-full transition-all duration-500 ${
                  idx === activeSlide
                    ? "w-6 sm:w-7 bg-[#FF6B00]"
                    : "w-1.5 sm:w-2 bg-white/75 hover:bg-white"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 05 Slim Promo Strip ("Belanja Banyak, Makin Hemat") */}
      <section id="promo-hemat" className="pt-3 sm:pt-[18px]">
        <div className="flex flex-col xl:flex-row items-center justify-between gap-3 sm:gap-5 rounded-[12px] bg-[#FF6B00] px-3.5 py-3.5 sm:px-9 sm:py-5 lg:px-11 lg:py-6 shadow-sm">
          <div className="flex w-full xl:w-auto items-center justify-between gap-2 xl:block text-left text-white">
            <div>
              <h2 className="text-[16px] sm:text-[27px] font-extrabold leading-tight tracking-tight">
                Belanja Banyak, Makin Hemat
              </h2>
              <p className="mt-0.5 text-[11px] sm:text-[13.5px] font-medium text-white/95">
                Potongan otomatis saat checkout • semua brand
              </p>
            </div>

            {/* Compact Mobile Claim Pill inline with header to save vertical height */}
            <button
              type="button"
              onClick={claimTierPromo}
              className={`inline-flex sm:hidden shrink-0 items-center gap-1 rounded-full px-3.5 py-2 text-[11.5px] font-extrabold text-white shadow-sm transition active:scale-95 ${
                isClaimed ? "bg-emerald-700" : "bg-[#0A1D42]"
              }`}
            >
              {isClaimed && <CheckCircle2 className="size-3.5" />}
              <span>{isClaimed ? "Aktif" : "Klaim"}</span>
            </button>
          </div>

          <div className="grid w-full sm:w-auto grid-cols-3 gap-2 sm:gap-4">
            {[
              { min: "Min. Rp 500rb", off: "DISKON 5%" },
              { min: "Min. Rp 750rb", off: "DISKON 8%" },
              { min: "Min. Rp 1 Juta", off: "DISKON 10%" },
            ].map((tier) => (
              <div
                key={tier.off}
                className="flex flex-col items-center justify-center rounded-[9px] sm:rounded-[10px] bg-white px-2 py-2 sm:px-6 sm:py-3 text-center shadow-xs"
              >
                <span className="text-[10px] sm:text-[12px] font-semibold text-[#4B5563]">
                  {tier.min}
                </span>
                <span className="mt-0.5 text-[12.5px] xs:text-[13.5px] sm:text-[19px] font-extrabold tracking-tight text-[#1250B5]">
                  {tier.off}
                </span>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={claimTierPromo}
            className={`hidden sm:inline-flex shrink-0 items-center gap-2 rounded-full px-6 py-3 text-[13.5px] font-extrabold text-white shadow-md transition ${
              isClaimed
                ? "bg-emerald-700 hover:bg-emerald-800"
                : "bg-[#0A1D42] hover:bg-[#102A5E] hover:scale-[1.02]"
            }`}
          >
            {isClaimed && <CheckCircle2 className="size-4" />}
            <span>{isClaimed ? "Promo Aktif di Cart" : "Klaim Sekarang"}</span>
          </button>
        </div>
      </section>
    </div>
  );
}
