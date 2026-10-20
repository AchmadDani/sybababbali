"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useLocale } from "@/context/LocaleContext";
import { CARS_DATA, CarItem } from "@/data/cars";
import { createWhatsAppUrl } from "@/config/site";

export function FeaturedCars() {
  const { locale, t } = useLocale();
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const filteredCars =
    activeCategory === "all"
      ? CARS_DATA
      : CARS_DATA.filter((car) => car.category === activeCategory);

  return (
    <section
      id="cars"
      className="py-20 lg:py-28 bg-[#F8F5EF] border-t border-[#E6E2DA] scroll-mt-20"
      aria-label="Vehicle Catalog"
    >
      <div className="max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium text-[#15262E] mb-3 tracking-tight leading-tight">
            {t("cars_title_1")}{" "}
            <span className="font-accent italic font-normal text-[#15262E]">
              {t("cars_title_accent")}
            </span>
          </h2>
          <p className="text-base sm:text-lg text-[#5E6B73] leading-relaxed">
            {t("cars_subtitle")}
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {[
            { id: "all", labelKey: "cars_filter_all" },
            { id: "family", labelKey: "cars_filter_family" },
            { id: "van", labelKey: "cars_filter_van" },
            { id: "premium", labelKey: "cars_filter_premium" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveCategory(tab.id)}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${activeCategory === tab.id
                  ? "bg-[#15262E] text-white shadow-xs scale-102"
                  : "bg-white text-[#15262E] border border-[#E6E2DA] hover:bg-slate-50"
                }`}
            >
              {t(tab.labelKey)}
            </button>
          ))}
        </div>

        {/* Vehicle Cards Grid - Inspired by Reference Image (Clean Minimalist White Card Style) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredCars.map((car: CarItem) => {
            const displayName = locale === "ar" ? car.nameAr : car.name;
            const description =
              locale === "ar" ? car.descriptionAr : car.descriptionEn;
            const waUrl = createWhatsAppUrl(displayName, car.priceSar, locale);

            return (
              <div
                key={car.id}
                className="group bg-white rounded-[24px] sm:rounded-[28px] border border-[#E6E2DA] shadow-[0_4px_20px_rgba(21,38,46,0.06)] hover:shadow-[0_16px_36px_rgba(21,38,46,0.12)] hover:-translate-y-1.5 transition-all duration-300 ease-out overflow-hidden flex flex-col justify-between"
              >
                {/* Image Container with 4:3 Ratio matching Reference Image */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F2EFE9]">
                  <Image
                    src={car.image}
                    alt={`${car.name} private rental car in Bali`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    loading="lazy"
                  />

                  {/* Top-Left Floating Circle Badge (Inspired by Reference Image) */}
                  {/* <div className="absolute top-4 start-4 w-9 h-9 rounded-full bg-white/95 backdrop-blur-xs flex items-center justify-center shadow-xs border border-black/5">
                    <span className="text-[#C9963D] text-xs">★</span>
                  </div> */}

                  {/* Top-Right Category Badge */}
                  <div className="absolute top-4 end-4 bg-white/95 backdrop-blur-xs text-[#15262E] text-[11px] font-semibold tracking-wider uppercase px-3 py-1 rounded-full border border-black/5 shadow-xs">
                    {car.category === "premium"
                      ? "VIP Luxury"
                      : car.category === "family"
                        ? "Family MPV"
                        : "Touring Van"}
                  </div>
                </div>

                {/* Card Body - Clean, Less Wording, Refined Typography */}
                <div className="p-6 sm:p-7 flex flex-col justify-between flex-1">
                  <div>
                    {/* Vehicle Title (Styled like 'Baked Bread' in Reference Image) */}
                    <h3 className="text-2xl font-medium text-[#15262E] tracking-tight leading-snug mb-1">
                      {displayName}
                    </h3>

                    {/* Price Line (Styled like '29.99$' in Reference Image) */}
                    <div className="flex items-baseline gap-2 mb-3">
                      <span className="text-xl sm:text-2xl font-bold text-[#15262E] tabular-nums">
                        {car.priceSar}{" "}
                        <span className="text-sm font-semibold text-[#C9963D]">
                          {t("cars_sar")}
                        </span>
                      </span>
                      <span className="text-xs text-[#5E6B73]">
                        / {t("cars_per_day")}
                      </span>
                    </div>

                    {/* Clean Short Editorial Note (Less Wording, Calm & Elegant) */}
                    <p className="text-xs sm:text-[13px] text-[#5E6B73] leading-relaxed mb-4 line-clamp-2">
                      {description}
                    </p>

                    {/* Minimalist Specs Row */}
                    <div className="flex items-center gap-2 text-xs text-[#5E6B73] font-medium mb-6">
                      <span className="flex items-center gap-1">
                        <svg
                          className="w-3.5 h-3.5 text-[#5E6B73] shrink-0"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
                          />
                        </svg>
                        <span>
                          {car.capacity} {t("cars_seats")}
                        </span>
                      </span>
                      <span>•</span>
                      <span>{t("cars_chauffeur_fuel")}</span>
                      <span>•</span>
                      <span>{t("cars_duration_short")}</span>
                    </div>
                  </div>

                  {/* Clean Pill Button (Styled like 'BUY NOW' in Reference Image) */}
                  <div>
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 bg-[#15262E] hover:bg-[#0B1419] text-white font-semibold text-xs sm:text-sm uppercase tracking-widest py-3.5 px-6 rounded-full transition-all duration-200 cursor-pointer shadow-xs hover:shadow-md active:scale-[0.98]"
                    >
                      <span>{t("cars_book_now")}</span>
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
