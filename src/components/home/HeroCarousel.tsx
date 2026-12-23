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
    if (Math.abs(delta) > 45) {
      if (delta < 0) nextSlide();
      else prevSlide();
    }
    touchStartX.current = null;
    setPaused(false);
  };

  const isClaimed = mounted && tierPromoClaimed;

  return (
    <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6">
      {/* 04 Hero Banner Section with Smooth Calm Horizontal Glide */}
      <section
        aria-label="Promo Utama Pawland"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="pt-4"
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
                  /* Slide 1: Exact Figma 12.12 Paw Fest */
                  <div className="relative min-h-[340px] sm:min-h-[390px] lg:h-[420px] w-full bg-[#1250B5]">
                    <img
                      src={slide.bgImage}
                      alt="12.12 Paw Fest Promo"
                      className="absolute inset-0 size-full object-cover object-[72%_center] sm:object-center"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#0A1D42]/75 via-[#0A1D42]/30 to-transparent md:hidden" />

                    <div className="relative z-10 flex h-full min-h-[340px] sm:min-h-[390px] lg:h-[420px] flex-col justify-center px-6 py-8 sm:px-14 lg:px-[70px]">
                      <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-10 lg:gap-14">
                        <div className="flex flex-col items-start gap-5">
                          <div className="rotate-2 rounded-[16px] bg-white px-5 py-3.5 sm:px-6 sm:py-4 shadow-xl ring-1 ring-black/5">
                            <p className="text-[16px] sm:text-[21px] font-extrabold leading-tight text-[#1250B5]">
                              {slide.stickerTop}
                            </p>
                            <p className="font-display text-[56px] sm:text-[78px] lg:text-[84px] font-extrabold leading-[0.92] text-[#FF6B00]">
                              {slide.stickerBig}
                            </p>
                            <p className="mt-0.5 text-[15px] sm:text-[19px] font-extrabold leading-tight text-[#0A1D42]">
                              {slide.stickerBottom}
                            </p>
                          </div>

                          <Link
                            href={slide.ctaHref}
                            className="inline-flex items-center justify-center rounded-full bg-[#FF6B00] px-7 sm:px-8 py-3 sm:py-3.5 text-[15px] sm:text-[17px] font-extrabold text-white shadow-lg transition hover:scale-[1.03] hover:bg-[#D94E00]"
                          >
                            {slide.ctaLabel}
                          </Link>
                        </div>

                        <div className="md:pb-6">
                          <p className="font-display text-[64px] sm:text-[92px] xl:text-[116px] font-extrabold leading-[0.86] tracking-[-2px] text-white drop-shadow-xs">
                            {slide.headlineTop}
                          </p>
                          <p className="font-display text-[40px] sm:text-[56px] xl:text-[68px] font-extrabold leading-[0.95] tracking-[-1px] text-white md:text-[#0A1D42]">
                            {slide.headlineBottom}
                          </p>
                          <p className="mt-3 text-[11.5px] sm:text-[12.5px] font-semibold text-white/95">
                            {slide.footnote}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Slide 2 & Slide 3: Campaign Slides */
                  <div
                    className={`relative flex min-h-[340px] sm:min-h-[390px] lg:h-[420px] w-full flex-col md:flex-row items-center justify-between overflow-hidden px-6 py-8 sm:px-16 lg:px-20 ${
                      slide.theme === "blue"
                        ? "bg-gradient-to-r from-[#1250B5] via-[#175FD4] to-[#FF6B00]"
                        : "bg-gradient-to-r from-[#0A1D42] via-[#102C63] to-[#1250B5]"
                    }`}
                  >
                    <div className="relative z-10 max-w-xl text-white">
                      <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1 text-[11.5px] font-extrabold uppercase tracking-wider text-[#FFD3B0] backdrop-blur-xs">
                        <Sparkles className="size-3.5" />
                        {slide.badge}
                      </span>
                      <h2 className="text-[26px] sm:text-[36px] lg:text-[42px] font-extrabold leading-[1.12] tracking-tight">
                        {slide.title}
                      </h2>
                      <p className="mt-3 max-w-lg text-[13.5px] sm:text-[15.5px] leading-relaxed text-white/90">
                        {slide.subtitle}
                      </p>
                      <div className="mt-6">
                        <Link
                          href={slide.ctaHref}
                          className="inline-flex items-center justify-center rounded-full bg-[#FF6B00] px-8 py-3.5 text-[15px] sm:text-[16px] font-extrabold text-white shadow-lg transition hover:scale-[1.03] hover:bg-[#D94E00]"
                        >
                          {slide.ctaLabel}
                        </Link>
                      </div>
                    </div>

                    <div className="relative z-10 mt-6 md:mt-0 hidden sm:flex size-[230px] lg:size-[310px] shrink-0 items-center justify-center overflow-hidden rounded-full border-8 border-white/25 bg-white shadow-2xl">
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

          {/* Left & Right Orange Circular Navigation Arrows */}
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Slide sebelumnya"
            className="absolute left-3 sm:left-[18px] top-1/2 z-20 flex size-9 sm:size-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#FF6B00]/95 text-white shadow-md backdrop-blur-xs transition hover:scale-105 hover:bg-[#D94E00]"
          >
            <ChevronLeft className="size-5 stroke-[2.6]" />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Slide berikutnya"
            className="absolute right-3 sm:right-[18px] top-1/2 z-20 flex size-9 sm:size-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#FF6B00]/95 text-white shadow-md backdrop-blur-xs transition hover:scale-105 hover:bg-[#D94E00]"
          >
            <ChevronRight className="size-5 stroke-[2.6]" />
          </button>

          {/* Calm Minimal Slide Indicator Dots */}
          <div className="absolute bottom-3.5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 rounded-full bg-[#0A1D42]/45 px-3 py-1.5 backdrop-blur-xs">
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setActiveSlide(idx)}
                aria-label={`Pilih slide ${idx + 1}`}
                className={`h-2 rounded-full transition-all duration-500 ${
                  idx === activeSlide
                    ? "w-7 bg-[#FF6B00]"
                    : "w-2 bg-white/75 hover:bg-white"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 05 Slim Promo Strip ("Belanja Banyak, Makin Hemat") */}
      <section id="promo-hemat" className="pt-4 sm:pt-[18px]">
        <div className="flex flex-col xl:flex-row items-center justify-between gap-5 rounded-[12px] bg-[#FF6B00] px-5 py-5 sm:px-9 lg:px-11 lg:py-6 shadow-sm">
          <div className="text-center xl:text-left text-white">
            <h2 className="text-[22px] sm:text-[27px] font-extrabold leading-tight tracking-tight">
              Belanja Banyak, Makin Hemat
            </h2>
            <p className="mt-1 text-[13px] sm:text-[13.5px] font-medium text-white/95">
              Otomatis terpotong saat checkout — berlaku semua brand
            </p>
          </div>

          <div className="grid w-full sm:w-auto grid-cols-3 gap-2.5 sm:gap-4">
            {[
              { min: "Min. Rp 500rb", off: "DISKON 5%" },
              { min: "Min. Rp 750rb", off: "DISKON 8%" },
              { min: "Min. Rp 1 Juta", off: "DISKON 10%" },
            ].map((tier) => (
              <div
                key={tier.off}
                className="flex flex-col items-center justify-center rounded-[10px] bg-white px-3 py-2.5 sm:px-6 sm:py-3 text-center shadow-xs"
              >
                <span className="text-[10.5px] sm:text-[12px] font-semibold text-[#4B5563]">
                  {tier.min}
                </span>
                <span className="mt-0.5 text-[14px] sm:text-[19px] font-extrabold tracking-tight text-[#1250B5]">
                  {tier.off}
                </span>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={claimTierPromo}
            className={`inline-flex shrink-0 items-center gap-2 rounded-full px-6 py-2.5 sm:py-3 text-[13px] sm:text-[13.5px] font-extrabold text-white shadow-md transition ${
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
