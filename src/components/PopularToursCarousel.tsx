"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useLocale } from "@/context/LocaleContext";
import { POPULAR_TOURS, PopularTourItem } from "@/data/popularTours";

export function PopularToursCarousel() {
  const { locale, dir, t, formatCurrency } = useLocale();
  const [activeIndex, setActiveIndex] = useState(2);

  const total = POPULAR_TOURS.length;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      if (dir === "rtl") handleNext();
      else handlePrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      if (dir === "rtl") handlePrev();
      else handleNext();
    }
  };

  return (
    <section
      id="popular-tours"
      role="region"
      aria-roledescription="carousel"
      aria-label={locale === "ar" ? "أبرز خدمات شباب بالي" : "SYABAB Bali Service Highlights"}
      className="py-20 lg:py-28 bg-[#FFFFFF] overflow-hidden scroll-mt-20"
    >
      <div className="max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12 text-center mb-12">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium text-[#15262E] tracking-tight leading-tight">
          {t("section_popular_tours_1")}{" "}
          <span
            className={
              locale !== "ar"
                ? "font-accent italic font-normal text-[#15262E]"
                : "font-bold text-[#15262E]"
            }
          >
            {t("section_popular_tours_accent")}
          </span>
          <br />
          <span className="font-medium">{t("section_popular_tours_2")}</span>
        </h2>
      </div>

      {/* 5-Card Curved Carousel Container */}
      <div
        tabIndex={0}
        onKeyDown={handleKeyDown}
        className="relative max-w-[1400px] mx-auto px-4 overflow-hidden focus-visible:outline-2 focus-visible:outline-[#15262E]"
      >
        <div className="flex items-center justify-center min-h-[460px] sm:min-h-[500px] relative">
          {POPULAR_TOURS.map((item: PopularTourItem, index: number) => {
            let diff = index - activeIndex;
            if (diff > total / 2) diff -= total;
            if (diff < -total / 2) diff += total;

            const isCenter = diff === 0;
            const isNear = Math.abs(diff) === 1;
            const isFar = Math.abs(diff) === 2;

            const directionMultiplier = dir === "rtl" ? -1 : 1;
            const translateX = diff * 210 * directionMultiplier;

            let scale = 0.78;
            let opacity = 0.35;
            let zIndex = 0;

            if (isCenter) {
              scale = 1.05;
              opacity = 1;
              zIndex = 30;
            } else if (isNear) {
              scale = 0.92;
              opacity = 0.85;
              zIndex = 20;
            } else if (isFar) {
              scale = 0.82;
              opacity = 0.6;
              zIndex = 10;
            } else {
              scale = 0.75;
              opacity = 0;
              zIndex = 0;
            }

            const title =
              locale === "ar"
                ? item.titleAr
                : locale === "id"
                  ? item.titleId
                  : item.titleEn;
            const category =
              locale === "ar"
                ? item.categoryAr
                : locale === "id"
                  ? item.categoryId
                  : item.categoryEn;
            const duration =
              locale === "ar"
                ? item.durationAr
                : locale === "id"
                  ? item.durationId
                  : item.durationEn;
            const capacity =
              locale === "ar"
                ? item.capacityAr
                : locale === "id"
                  ? item.capacityId
                  : item.capacityEn;
            const topBadge =
              item.priceSar !== undefined && item.priceIdr !== undefined
                ? `${t("carousel_from_sar")} ${formatCurrency(
                    item.priceSar,
                    item.priceIdr
                  )}`
                : locale === "ar"
                  ? item.badgeAr
                  : locale === "id"
                    ? item.badgeId
                    : item.badgeEn;

            return (
              <div
                key={item.id}
                onClick={() => setActiveIndex(index)}
                style={{
                  transform: `translateX(${translateX}px) scale(${scale})`,
                  opacity,
                  zIndex,
                }}
                className={`absolute w-[270px] sm:w-[310px] h-[390px] sm:h-[440px] rounded-3xl overflow-hidden cursor-pointer transition-all duration-500 ease-out select-none shadow-[0_16px_36px_rgba(21,38,46,0.14)] ${
                  isCenter
                    ? "ring-2 ring-white/80 shadow-[0_20px_48px_rgba(11,20,25,0.24)]"
                    : ""
                }`}
              >
                <Image
                  src={item.image}
                  alt={title}
                  fill
                  sizes="310px"
                  className="object-cover"
                  loading="lazy"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1419] via-[#0B1419]/40 to-transparent" />

                {topBadge && (
                  <div className="absolute top-4 end-4 z-10 bg-white/95 text-[#15262E] text-xs font-bold px-3 py-1.5 rounded-full shadow-sm backdrop-blur-xs tabular-nums">
                    {topBadge}
                  </div>
                )}

                <div className="absolute bottom-0 inset-x-0 p-5 text-white flex flex-col justify-end">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-white/80 mb-1">
                    {category}
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold leading-snug mb-3">
                    {title}
                  </h3>

                  <div className="flex flex-wrap items-center gap-2 mb-4">
                    <span className="text-[11px] font-medium bg-white/20 text-white px-2.5 py-1 rounded-full backdrop-blur-xs">
                      {duration}
                    </span>
                    <span className="text-[11px] font-medium bg-white/20 text-white px-2.5 py-1 rounded-full backdrop-blur-xs">
                      {capacity}
                    </span>
                  </div>

                  <a
                    href={item.anchorHref}
                    className="w-full inline-flex items-center justify-center bg-white hover:bg-slate-100 text-[#15262E] font-semibold text-xs py-2.5 rounded-full shadow-xs transition-colors"
                  >
                    {t("carousel_explore_btn")}
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Carousel Navigation Controls */}
      <div className="flex items-center justify-center gap-4 mt-8">
        <button
          type="button"
          onClick={handlePrev}
          aria-label={t("cars_prev_media")}
          className="w-12 h-12 rounded-full border border-[#E6E2DA] hover:border-[#15262E] hover:bg-slate-50 text-[#15262E] flex items-center justify-center transition-colors cursor-pointer"
        >
          <svg
            className={`w-5 h-5 ${dir === "rtl" ? "rotate-180" : ""}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>

        <a
          href="#cars"
          className="text-sm font-semibold text-[#15262E] hover:text-[#C9963D] transition-colors"
        >
          {t("carousel_view_more")}
        </a>

        <button
          type="button"
          onClick={handleNext}
          aria-label={t("cars_next_media")}
          className="w-12 h-12 rounded-full border border-[#E6E2DA] hover:border-[#15262E] hover:bg-slate-50 text-[#15262E] flex items-center justify-center transition-colors cursor-pointer"
        >
          <svg
            className={`w-5 h-5 ${dir === "rtl" ? "rotate-180" : ""}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>
      </div>
    </section>
  );
}
