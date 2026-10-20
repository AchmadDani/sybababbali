"use client";

import React from "react";
import Image from "next/image";
import { useLocale } from "@/context/LocaleContext";
import {
  ACTIVITIES_DATA,
  WATERSPORT_PACKAGES,
  ActivityItem,
  WatersportPackage,
} from "@/data/activities";
import { createWhatsAppUrl } from "@/config/site";

export function FeaturedActivities() {
  const { locale, t } = useLocale();

  const raftingActivities = ACTIVITIES_DATA.filter((a) => a.category === "rafting");
  const atvActivities = ACTIVITIES_DATA.filter((a) => a.category === "atv");

  return (
    <section id="activities" className="py-20 lg:py-28 bg-white scroll-mt-20" aria-label="Activities">
      <div className="max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12">

        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium text-[#15262E] mb-3 tracking-tight leading-tight">
            {t("activities_title_1")}{" "}
            <span className="font-accent italic font-normal text-[#15262E]">
              {t("activities_title_accent")}
            </span>
          </h2>
          <p className="text-base sm:text-lg text-[#5E6B73] leading-relaxed">
            {t("activities_subtitle")}
          </p>
          {/* Anchor tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
            {[
              { href: "#rafting", key: "activities_tab_rafting" },
              { href: "#atv", key: "activities_tab_atv" },
              { href: "#watersport", key: "activities_tab_watersport" },
            ].map((tab) => (
              <a
                key={tab.href}
                href={tab.href}
                className="px-5 py-2 rounded-full border border-[#E6E2DA] text-xs sm:text-sm font-semibold text-[#15262E] hover:bg-[#15262E] hover:text-white transition-all duration-200 bg-white"
              >
                {t(tab.key)}
              </a>
            ))}
          </div>
        </div>

        {/* ── RAFTING & FLYING FOX ── */}
        <div id="rafting" className="mb-20 scroll-mt-24">
          {/* Sub-section Header */}
          <div className="mb-8 pb-4 border-b border-[#E6E2DA]">
            <h3 className="text-xl sm:text-2xl font-bold text-[#15262E]">
              {t("activities_tab_rafting")}
            </h3>
          </div>

          {/* Rafting Cards Grid — Reference 3 style: image top, title+price inline, compact metadata */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {raftingActivities.map((act: ActivityItem) => {
              const displayTitle = t(act.titleKey);
              const startingPrice = act.pricing[0]?.priceSar ?? 0;
              const waUrl = createWhatsAppUrl(displayTitle, startingPrice, locale);

              return (
                <div
                  key={act.id}
                  className="group bg-white rounded-[24px] border border-[#E6E2DA] shadow-[0_4px_20px_rgba(21,38,46,0.06)] hover:shadow-[0_16px_36px_rgba(21,38,46,0.12)] hover:-translate-y-1 transition-all duration-300 ease-out overflow-hidden flex flex-col"
                >
                  {/* Image — 16:9 */}
                  <div className="relative aspect-video w-full overflow-hidden bg-[#F2EFE9]">
                    <Image
                      src={act.image}
                      alt={displayTitle}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    {/* Category Badge */}
                    <div className="absolute top-4 start-4 bg-white/95 backdrop-blur-xs text-[#15262E] text-[11px] font-semibold uppercase tracking-wide px-3 py-1 rounded-full border border-black/5 shadow-xs">
                      {act.category === "rafting" && act.id.includes("fox")
                        ? "Flying Fox"
                        : "Rafting"}
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 flex flex-col flex-1 justify-between">
                    <div>
                      {/* Title + Starting Price inline — Reference 3 layout */}
                      <div className="flex items-start justify-between gap-3 mb-2">
                        <h4 className="text-xl font-bold text-[#15262E] leading-snug">
                          {displayTitle}
                        </h4>
                        <div className="shrink-0 text-end">
                          <span className="text-lg font-bold text-[#C9963D] tabular-nums">
                            {startingPrice}
                          </span>
                          <span className="text-xs font-semibold text-[#15262E] ms-1">
                            {t("cars_sar")}
                          </span>
                          <div className="text-[11px] text-[#5E6B73] mt-0.5">
                            / {t("activities_per_person")}
                          </div>
                        </div>
                      </div>

                      {/* Compact Includes Row — icons + dot separator */}
                      <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-[#5E6B73] mb-4">
                        {act.includesKeys.map((incKey, i) => (
                          <span key={incKey} className="flex items-center gap-1">
                            {i > 0 && <span className="text-[#C9963D] opacity-60">•</span>}
                            {t(incKey)}
                          </span>
                        ))}
                      </div>

                      {/* Tiered pricing — compact, no card, just divider lines */}
                      {act.pricing.length > 1 && (
                        <div className="divide-y divide-[#E6E2DA] border border-[#E6E2DA] rounded-2xl overflow-hidden mb-5">
                          {act.pricing.map((tier, idx) => (
                            <div
                              key={idx}
                              className="flex items-center justify-between px-4 py-2.5 text-xs bg-[#FAF7F2]"
                            >
                              <span className="text-[#5E6B73]">{t(tier.labelKey)}</span>
                              <span className="font-bold text-[#15262E] tabular-nums">
                                {tier.priceSar} {t("cars_sar")}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Book Now Button — SYABAB Navy, no green */}
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center bg-[#15262E] hover:bg-[#0B1419] text-white font-semibold text-xs sm:text-sm uppercase tracking-widest py-3.5 px-6 rounded-full transition-all duration-200 shadow-xs hover:shadow-md active:scale-[0.98]"
                    >
                      {t("activities_book_now")}
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── ATV ADVENTURE ── */}
        <div id="atv" className="mb-20 scroll-mt-24">
          <div className="mb-8 pb-4 border-b border-[#E6E2DA]">
            <h3 className="text-xl sm:text-2xl font-bold text-[#15262E]">
              {t("activities_tab_atv")}
            </h3>
          </div>

          {/* ATV Cards — 2 columns on sm, 4 on lg */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {atvActivities.map((act: ActivityItem) => {
              const displayTitle = t(act.titleKey);
              const startingPrice = act.pricing[0]?.priceSar ?? 0;
              const waUrl = createWhatsAppUrl(displayTitle, startingPrice, locale);

              return (
                <div
                  key={act.id}
                  className="group bg-white rounded-[20px] border border-[#E6E2DA] shadow-[0_4px_16px_rgba(21,38,46,0.06)] hover:shadow-[0_14px_28px_rgba(21,38,46,0.12)] hover:-translate-y-1 transition-all duration-300 ease-out overflow-hidden flex flex-col"
                >
                  {/* Image — 4:3 */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F2EFE9]">
                    <Image
                      src={act.image}
                      alt={displayTitle}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>

                  {/* Card Body */}
                  <div className="p-5 flex flex-col flex-1 justify-between">
                    <div>
                      {/* Title + Price */}
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h4 className="text-sm font-bold text-[#15262E] leading-snug">
                          {displayTitle}
                        </h4>
                        <div className="shrink-0 text-end">
                          <span className="text-base font-bold text-[#C9963D] tabular-nums">
                            {startingPrice}
                          </span>
                          <span className="text-[11px] font-semibold text-[#15262E] ms-0.5">
                            {t("cars_sar")}
                          </span>
                        </div>
                      </div>

                      {/* Includes — compact comma-separated */}
                      <p className="text-[11px] text-[#5E6B73] mb-3">
                        {act.includesKeys.map((k) => t(k)).join(" · ")}
                      </p>

                      {/* Tiers compact */}
                      <div className="divide-y divide-[#E6E2DA] border border-[#E6E2DA] rounded-xl overflow-hidden mb-4">
                        {act.pricing.map((tier, idx) => (
                          <div
                            key={idx}
                            className="flex items-center justify-between px-3 py-2 text-[11px] bg-[#FAF7F2]"
                          >
                            <span className="text-[#5E6B73]">{t(tier.labelKey)}</span>
                            <span className="font-bold text-[#15262E] tabular-nums">
                              {tier.priceSar} {t("cars_sar")}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Book Now Button */}
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center bg-[#15262E] hover:bg-[#0B1419] text-white font-semibold text-[11px] uppercase tracking-widest py-3 px-4 rounded-full transition-all duration-200 shadow-xs hover:shadow-md active:scale-[0.98]"
                    >
                      {t("activities_book_now")}
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── WATER SPORTS ── */}
        <div id="watersport" className="scroll-mt-24">
          <div className="mb-8 pb-4 border-b border-[#E6E2DA]">
            <h3 className="text-xl sm:text-2xl font-bold text-[#15262E]">
              {t("watersport_title")}
            </h3>
          </div>

          {/* Watersport Package Cards — 3 columns, Reference 3 compact card style */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {WATERSPORT_PACKAGES.map((pkg: WatersportPackage) => {
              const packageName = `${t("package_prefix")} ${pkg.packageLetter}`;
              const activitiesText = locale === "ar" ? pkg.activitiesAr : pkg.activitiesEn;
              const waUrl = createWhatsAppUrl(
                `${packageName}: ${activitiesText}`,
                pkg.priceSar,
                locale
              );

              return (
                <div
                  key={pkg.id}
                  className="group bg-white rounded-[20px] border border-[#E6E2DA] shadow-[0_4px_16px_rgba(21,38,46,0.06)] hover:shadow-[0_14px_28px_rgba(21,38,46,0.12)] hover:-translate-y-1 transition-all duration-300 ease-out p-5 flex flex-col justify-between"
                >
                  <div>
                    {/* Package Letter Badge + Price — inline like Reference 3 */}
                    <div className="flex items-center justify-between mb-3">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-[#15262E] text-white tracking-wide">
                        {packageName}
                      </span>
                      <div className="text-end">
                        <span className="text-lg font-bold text-[#C9963D] tabular-nums">
                          {pkg.priceSar}
                        </span>
                        <span className="text-xs font-semibold text-[#15262E] ms-1">
                          {t("cars_sar")}
                        </span>
                        <div className="text-[11px] text-[#5E6B73]">
                          / {t("activities_per_person")}
                        </div>
                      </div>
                    </div>

                    {/* Activities list — clean compact text */}
                    <p className="text-xs sm:text-[13px] text-[#15262E] font-medium leading-relaxed mb-5">
                      {activitiesText}
                    </p>
                  </div>

                  {/* Book Now Button */}
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center bg-[#15262E] hover:bg-[#0B1419] text-white font-semibold text-[11px] uppercase tracking-widest py-3 px-4 rounded-full transition-all duration-200 shadow-xs hover:shadow-md active:scale-[0.98]"
                  >
                    {t("activities_book_now")}
                  </a>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
