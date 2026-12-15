"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useLocale } from "@/context/LocaleContext";
import { TOUR_ROUTES_DATA, TourRouteArea } from "@/data/tourRoutes";
import { createTourWhatsAppUrl } from "@/config/site";

export function TourRoutesSection() {
  const { locale, dir, t } = useLocale();
  const [activeAreaId, setActiveAreaId] = useState<string>(
    TOUR_ROUTES_DATA[0].id
  );

  const activeArea: TourRouteArea =
    TOUR_ROUTES_DATA.find((area) => area.id === activeAreaId) ??
    TOUR_ROUTES_DATA[0];

  const areaName =
    locale === "ar"
      ? activeArea.nameAr
      : locale === "id"
        ? activeArea.nameId
        : activeArea.nameEn;
  const areaTagline =
    locale === "ar"
      ? activeArea.taglineAr
      : locale === "id"
        ? activeArea.taglineId
        : activeArea.taglineEn;
  const waUrl = createTourWhatsAppUrl(areaName, locale);

  return (
    <section
      id="tours"
      className="py-20 lg:py-28 bg-[#FAF7F2] border-t border-[#E6E2DA] scroll-mt-20"
      aria-label="Bali Tour Routes by Region"
    >
      <div className="max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12">
        <div className="max-w-2xl mx-auto text-center mb-10 sm:mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium text-[#15262E] mb-3 tracking-tight leading-tight">
            {t("tours_title_1")}{" "}
            <span
              className={
                locale !== "ar"
                  ? "font-accent italic font-normal text-[#15262E]"
                  : "font-bold text-[#15262E]"
              }
            >
              {t("tours_title_accent")}
            </span>
          </h2>
          <p className="text-base sm:text-lg text-[#5E6B73] leading-relaxed">
            {t("tours_subtitle")}
          </p>
        </div>

        {/* Regional Area Tabs */}
        <div
          role="tablist"
          aria-label={t("tours_title_1")}
          className="flex items-center justify-start md:justify-center gap-2 overflow-x-auto pb-2 mb-8 sm:mb-10"
        >
          {TOUR_ROUTES_DATA.map((area) => {
            const isActive = area.id === activeArea.id;
            const label =
              locale === "ar"
                ? area.nameAr
                : locale === "id"
                  ? area.nameId
                  : area.nameEn;

            return (
              <button
                key={area.id}
                type="button"
                role="tab"
                id={`tour-tab-${area.id}`}
                aria-selected={isActive}
                aria-controls={`tour-panel-${area.id}`}
                onClick={() => setActiveAreaId(area.id)}
                className={`shrink-0 whitespace-nowrap px-4 sm:px-5 py-2.5 rounded-full text-sm sm:text-[15px] font-semibold transition-all duration-200 cursor-pointer flex items-center gap-2 ${
                  isActive
                    ? "bg-[#15262E] text-white shadow-xs"
                    : "bg-white text-[#15262E] border border-[#E6E2DA] hover:border-[#15262E]"
                }`}
              >
                <span>{label}</span>
                <span
                  className={`text-xs font-bold px-2 py-0.5 rounded-full tabular-nums ${
                    isActive
                      ? "bg-white/15 text-white"
                      : "bg-[#FAF7F2] text-[#5E6B73]"
                  }`}
                >
                  {area.spots.length}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Area Split Panel */}
        <div
          role="tabpanel"
          id={`tour-panel-${activeArea.id}`}
          aria-labelledby={`tour-tab-${activeArea.id}`}
          className="bg-white rounded-[24px] sm:rounded-[28px] border border-[#E6E2DA] shadow-[0_6px_20px_rgba(21,38,46,0.06)] overflow-hidden grid grid-cols-1 lg:grid-cols-12"
        >
          {/* Visual & WhatsApp CTA Column */}
          <div className="lg:col-span-5 relative min-h-[320px] sm:min-h-[360px] lg:min-h-[460px] bg-[#0B1419] text-white flex flex-col justify-between p-6 sm:p-8">
            <Image
              src={activeArea.image}
              alt={areaName}
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B1419] via-[#0B1419]/60 to-[#0B1419]/30" />

            <div className="relative z-10 flex items-center justify-between">
              <span className="inline-flex items-center bg-white/95 text-[#15262E] text-xs sm:text-sm font-bold px-4 py-1.5 rounded-full shadow-xs tabular-nums">
                {activeArea.spots.length} {t("tours_stops_label")}
              </span>
            </div>

            <div className="relative z-10 mt-auto pt-12">
              <h3 className="text-2xl sm:text-3xl font-bold text-white leading-snug mb-2.5">
                {areaName}
              </h3>
              <p className="text-sm sm:text-base text-[#E6E2DA]/95 leading-relaxed mb-6">
                {areaTagline}
              </p>

              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#25D366] hover:bg-[#20ba59] text-[#15262E] font-bold text-sm sm:text-[15px] px-6 py-3.5 rounded-full transition-colors duration-150 shadow-md"
              >
                <svg
                  className="w-4 h-4 shrink-0"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z" />
                </svg>
                <span>{t("tours_cta_wa")}</span>
              </a>
            </div>
          </div>

          {/* Numbered Stops List Column */}
          <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#E6E2DA]">
                <h4 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#5E6B73]">
                  {t("tours_itinerary_heading")}
                </h4>
                <span className="text-xs sm:text-sm font-semibold text-[#15262E] tabular-nums">
                  {t("tours_daily_limit_label")}
                </span>
              </div>

              <p className="text-xs sm:text-sm text-[#5E6B73] leading-relaxed mt-3 mb-3">
                {t("tours_daily_limit_note")}
              </p>

              <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-6">
                {activeArea.spots.map((spot, index) => {
                  const spotName =
                    locale === "ar"
                      ? spot.nameAr
                      : locale === "id"
                        ? spot.nameId
                        : spot.nameEn;
                  const stepNumber = String(index + 1).padStart(2, "0");

                  return (
                    <li
                      key={spot.id}
                      className="flex items-center justify-between gap-2.5 py-3.5 border-b border-[#E6E2DA]/80"
                    >
                      <div className="flex items-baseline gap-3 min-w-0">
                        <span className="text-sm font-bold text-[#C9963D] tabular-nums shrink-0">
                          {stepNumber}
                        </span>
                        <span className="text-[15px] sm:text-base font-medium text-[#15262E] leading-snug">
                          {spotName}
                        </span>
                      </div>

                      {spot.anchorHref && (
                        <a
                          href={spot.anchorHref}
                          className="shrink-0 text-xs font-semibold text-[#15262E] bg-[#FAF7F2] hover:bg-[#15262E] hover:text-white border border-[#E6E2DA] px-3 py-1 rounded-full transition-colors"
                        >
                          {t("tours_view_price")}
                        </a>
                      )}
                    </li>
                  );
                })}
              </ol>
            </div>

            <div className="mt-6 rounded-2xl bg-[#FAF7F2] border border-[#E6E2DA] px-4 py-3.5 sm:px-5 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-sm font-medium text-[#15262E]/85 leading-snug">
                {t("tours_car_note")}
              </p>
              <a
                href="#cars"
                className="shrink-0 inline-flex items-center justify-center gap-2 bg-[#15262E] hover:bg-[#0D1A20] text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors duration-150 shadow-xs"
              >
                <span>{t("tours_view_cars")}</span>
                <svg
                  className={`w-4 h-4 ${dir === "rtl" ? "rotate-180" : ""}`}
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
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
