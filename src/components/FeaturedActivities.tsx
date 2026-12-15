"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { useLocale } from "@/context/LocaleContext";
import {
  ACTIVITIES_DATA,
  WATERSPORT_PACKAGES,
  ActivityItem,
  WatersportPackage,
} from "@/data/activities";
import { createWhatsAppUrl, Locale } from "@/config/site";

interface ActivityPricingCardProps {
  act: ActivityItem;
  locale: Locale;
  idrToUsdRate: number;
  idrToSarRate: number | null;
  formatCurrency: (priceSar: number, priceIdr: number) => string;
  t: (key: string) => string;
  variant: "wide" | "compact";
  badgeLabel?: string;
}

function ActivityPricingCard({
  act,
  locale,
  idrToUsdRate,
  idrToSarRate,
  formatCurrency,
  t,
  variant,
  badgeLabel,
}: ActivityPricingCardProps) {
  const photos = act.gallery?.length ? act.gallery : [act.image];
  const hasMultiplePhotos = photos.length > 1;
  const [slideIndex, setSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [selectedTierIndex, setSelectedTierIndex] = useState(0);

  useEffect(() => {
    if (!hasMultiplePhotos || isPaused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % photos.length);
    }, 3500);

    return () => window.clearInterval(timer);
  }, [hasMultiplePhotos, isPaused, photos.length]);

  const displayTitle = t(act.titleKey);
  const hasMultipleTiers = act.pricing.length > 1;
  const lowestTier = act.pricing.reduce((min, curr) =>
    curr.priceSar < min.priceSar ? curr : min
  );
  const selectedTier = act.pricing[selectedTierIndex] ?? act.pricing[0];
  const selectedPrice = selectedTier?.priceSar ?? 0;
  const selectedPriceIdr = selectedTier?.priceIdr ?? 0;

  const waServiceName = hasMultipleTiers
    ? `${displayTitle} (${t(selectedTier.labelKey)})`
    : displayTitle;
  const waUrl = createWhatsAppUrl(
    waServiceName,
    selectedPrice,
    locale,
    selectedPriceIdr,
    idrToUsdRate,
    idrToSarRate
  );
  const headlinePriceText = hasMultipleTiers
    ? formatCurrency(lowestTier.priceSar, lowestTier.priceIdr)
    : formatCurrency(selectedPrice, selectedPriceIdr);
  const selectedPriceText = formatCurrency(selectedPrice, selectedPriceIdr);

  const isWide = variant === "wide";

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className={`group bg-white border border-[#E6E2DA] hover:-translate-y-1 transition-all duration-300 ease-out overflow-hidden flex flex-col ${
        isWide
          ? "rounded-[24px] shadow-[0_4px_20px_rgba(21,38,46,0.06)] hover:shadow-[0_16px_36px_rgba(21,38,46,0.12)]"
          : "rounded-[20px] shadow-[0_4px_16px_rgba(21,38,46,0.06)] hover:shadow-[0_14px_28px_rgba(21,38,46,0.12)]"
      }`}
    >
      {/* Image Area */}
      <div
        className={`relative w-full overflow-hidden bg-[#F2EFE9] ${
          isWide ? "aspect-video" : "aspect-[4/3]"
        }`}
      >
        {photos.map((src, idx) => (
          <Image
            key={src}
            src={src}
            alt={displayTitle}
            fill
            sizes={
              isWide
                ? "(max-width: 768px) 100vw, 50vw"
                : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            }
            className={`object-cover transition-all duration-700 ease-out group-hover:scale-105 ${
              idx === slideIndex ? "opacity-100" : "opacity-0"
            }`}
            loading="lazy"
          />
        ))}

        {badgeLabel && (
          <div className="absolute top-4 start-4 z-10 bg-white/95 backdrop-blur-xs text-[#15262E] text-[11px] font-semibold uppercase tracking-wide px-3 py-1 rounded-full border border-[#E6E2DA] shadow-xs">
            {badgeLabel}
          </div>
        )}

        {hasMultiplePhotos && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2.5 start-2.5 z-10 flex items-center gap-1.5 bg-[#0B1419]/45 backdrop-blur-xs px-2 py-1 rounded-full"
          >
            {photos.map((src, idx) => (
              <span
                key={src}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === slideIndex ? "w-4 bg-white" : "w-1.5 bg-white/55"
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Card Body */}
      <div
        className={`flex flex-col flex-1 justify-between ${
          isWide ? "p-6" : "p-5"
        }`}
      >
        <div>
          {/* Title + Headline Starting Price */}
          <div className="flex items-start justify-between gap-3 mb-3">
            <h4
              className={`font-bold text-[#15262E] leading-snug ${
                isWide ? "text-xl" : "text-[15px]"
              }`}
            >
              {displayTitle}
            </h4>
            <div className="shrink-0 text-end">
              {hasMultipleTiers && (
                <div className="text-[11px] font-semibold text-[#5E6B73] leading-none mb-0.5">
                  {t("carousel_from_sar")}
                </div>
              )}
              <div className="flex items-baseline justify-end gap-1">
                <span
                  className={`font-bold text-[#15262E] tabular-nums leading-none whitespace-nowrap ${
                    isWide ? "text-xl" : "text-base sm:text-lg"
                  }`}
                >
                  {headlinePriceText}
                </span>
              </div>
              <div className="text-[11px] text-[#5E6B73] mt-0.5">
                / {t("activities_per_person")}
              </div>
            </div>
          </div>

          {/* Includes Tags */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {act.includesKeys.map((incKey) => (
              <span
                key={incKey}
                className="text-[11px] font-medium text-[#5E6B73] bg-[#FAF7F2] border border-[#E6E2DA]/80 px-2.5 py-0.5 rounded-full"
              >
                {t(incKey)}
              </span>
            ))}
          </div>

          {/* Interactive Tier Selector */}
          {hasMultipleTiers && (
            <div
              role="radiogroup"
              aria-label={displayTitle}
              className="space-y-2 mb-5"
            >
              {act.pricing.map((tier, idx) => {
                const isSelected = idx === selectedTierIndex;

                return (
                  <button
                    key={tier.labelKey}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => setSelectedTierIndex(idx)}
                    className={`w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl border text-start transition-all duration-150 cursor-pointer ${
                      isSelected
                        ? "border-[#15262E] bg-[#FAF7F2] shadow-2xs"
                        : "border-[#E6E2DA] bg-white hover:bg-[#FAF7F2]/60"
                    }`}
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <span
                        aria-hidden="true"
                        className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center shrink-0 ${
                          isSelected
                            ? "border-[#15262E] bg-[#15262E]"
                            : "border-[#5E6B73]/50 bg-white"
                        }`}
                      >
                        {isSelected && (
                          <span className="w-1.5 h-1.5 rounded-full bg-[#C9963D]" />
                        )}
                      </span>
                      <span
                        className={`text-xs leading-snug ${
                          isSelected
                            ? "font-semibold text-[#15262E]"
                            : "font-medium text-[#5E6B73]"
                        }`}
                      >
                        {t(tier.labelKey)}
                      </span>
                    </span>

                    <span className="shrink-0 text-xs font-bold text-[#15262E] tabular-nums whitespace-nowrap">
                      {formatCurrency(tier.priceSar, tier.priceIdr)}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Dynamic Book Now Button */}
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`w-full inline-flex items-center justify-center gap-2 bg-[#15262E] hover:bg-[#0B1419] text-white font-semibold uppercase tracking-wider rounded-full transition-all duration-200 shadow-xs hover:shadow-md active:scale-[0.98] ${
            isWide ? "text-xs sm:text-sm py-3.5 px-6" : "text-xs py-3 px-4"
          }`}
        >
          <span>{t("activities_book_now")}</span>
          <span className="text-[#E6E2DA] font-bold tabular-nums whitespace-nowrap">
            · {selectedPriceText}
          </span>
        </a>
      </div>
    </div>
  );
}

export function FeaturedActivities() {
  const { locale, idrToUsdRate, idrToSarRate, t, formatCurrency } = useLocale();
  const [activeWsPrice, setActiveWsPrice] = useState<number | "all">("all");

  const raftingActivities = ACTIVITIES_DATA.filter(
    (a) => a.category === "rafting"
  );
  const atvActivities = ACTIVITIES_DATA.filter((a) => a.category === "atv");
  const wsPriceTiers = Array.from(
    new Set(WATERSPORT_PACKAGES.map((pkg) => pkg.priceSar))
  ).sort((a, b) => a - b);
  const filteredWatersports =
    activeWsPrice === "all"
      ? WATERSPORT_PACKAGES
      : WATERSPORT_PACKAGES.filter((pkg) => pkg.priceSar === activeWsPrice);

  return (
    <section
      id="activities"
      className="py-20 lg:py-28 bg-white scroll-mt-20"
      aria-label="Activities"
    >
      <div className="max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium text-[#15262E] mb-3 tracking-tight leading-tight">
            {t("activities_title_1")}{" "}
            <span
              className={
                locale !== "ar"
                  ? "font-accent italic font-normal text-[#15262E]"
                  : "font-bold text-[#15262E]"
              }
            >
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

        {/* Rafting & Flying Fox */}
        <div id="rafting" className="mb-20 scroll-mt-24">
          <div className="mb-8 pb-4 border-b border-[#E6E2DA]">
            <h3 className="text-xl sm:text-2xl font-bold text-[#15262E]">
              {t("activities_tab_rafting")}
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {raftingActivities.map((act: ActivityItem) => (
              <ActivityPricingCard
                key={act.id}
                act={act}
                locale={locale}
                idrToUsdRate={idrToUsdRate}
                idrToSarRate={idrToSarRate}
                formatCurrency={formatCurrency}
                t={t}
                variant="wide"
                badgeLabel={
                  act.id.includes("fox")
                    ? t("badge_flying_fox")
                    : t("badge_rafting")
                }
              />
            ))}
          </div>
        </div>

        {/* ATV Adventure */}
        <div id="atv" className="mb-20 scroll-mt-24">
          <div className="mb-8 pb-4 border-b border-[#E6E2DA]">
            <h3 className="text-xl sm:text-2xl font-bold text-[#15262E]">
              {t("activities_tab_atv")}
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {atvActivities.map((act: ActivityItem) => (
              <ActivityPricingCard
                key={act.id}
                act={act}
                locale={locale}
                idrToUsdRate={idrToUsdRate}
                idrToSarRate={idrToSarRate}
                formatCurrency={formatCurrency}
                t={t}
                variant="compact"
              />
            ))}
          </div>
        </div>

        {/* Water Sports */}
        <div id="watersport" className="scroll-mt-24">
          <div className="mb-6 pb-4 border-b border-[#E6E2DA] flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <h3 className="text-xl sm:text-2xl font-bold text-[#15262E]">
              {t("watersport_title")}
            </h3>
            <p className="text-xs sm:text-sm text-[#5E6B73]">
              {t("watersport_note")}
            </p>
          </div>

          {/* Water Sports 2-Photo Visual Showcase */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
            <div className="relative aspect-[16/9] rounded-[20px] overflow-hidden border border-[#E6E2DA] bg-[#F2EFE9] shadow-[0_4px_16px_rgba(21,38,46,0.06)]">
              <Image
                src="/images/activities/watersport-jetski.webp"
                alt={
                  locale === "ar"
                    ? "رياضة الدراجة المائية جيت سكي في تانجونج بينوا بالي"
                    : "Jet Ski water sports at Tanjung Benoa Bali"
                }
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1419]/80 via-[#0B1419]/15 to-transparent" />
              <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5">
                <span className="inline-block text-xs sm:text-sm font-semibold text-white">
                  {locale === "ar"
                    ? "جيت سكي · باراسيلنج · سنوركلينج · المشي تحت الماء"
                    : "Jet Ski · Parasailing · Snorkeling · Sea Walker"}
                </span>
              </div>
            </div>

            <div className="relative aspect-[16/9] rounded-[20px] overflow-hidden border border-[#E6E2DA] bg-[#F2EFE9] shadow-[0_4px_16px_rgba(21,38,46,0.06)]">
              <Image
                src="/images/activities/watersport-banana.webp"
                alt={
                  locale === "ar"
                    ? "قارب الموز والأنشطة البحرية في تانجونج بينوا بالي"
                    : "Banana Boat and ocean rides at Tanjung Benoa Bali"
                }
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1419]/80 via-[#0B1419]/15 to-transparent" />
              <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5">
                <span className="inline-block text-xs sm:text-sm font-semibold text-white">
                  {locale === "ar"
                    ? "قارب الموز · السمكة الطائرة · رولينج دونات"
                    : "Banana Boat · Flying Fish · Rolling Donut"}
                </span>
              </div>
            </div>
          </div>

          {/* Quick Price Tier Filter */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-6">
            <button
              type="button"
              onClick={() => setActiveWsPrice("all")}
              className={`shrink-0 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-150 cursor-pointer flex items-center gap-1.5 ${
                activeWsPrice === "all"
                  ? "bg-[#15262E] text-white shadow-xs"
                  : "bg-white text-[#15262E] border border-[#E6E2DA] hover:border-[#15262E]"
              }`}
            >
              <span>{t("watersport_filter_all")}</span>
              <span
                className={`text-[11px] font-bold px-2 py-0.5 rounded-full tabular-nums ${
                  activeWsPrice === "all"
                    ? "bg-white/15 text-white"
                    : "bg-[#FAF7F2] text-[#5E6B73]"
                }`}
              >
                {WATERSPORT_PACKAGES.length}
              </span>
            </button>

            {wsPriceTiers.map((price) => {
              const matchingPkgs = WATERSPORT_PACKAGES.filter(
                (pkg) => pkg.priceSar === price
              );
              const count = matchingPkgs.length;
              const sampleIdr = matchingPkgs[0]?.priceIdr ?? 0;
              const isSelected = activeWsPrice === price;

              return (
                <button
                  key={price}
                  type="button"
                  onClick={() => setActiveWsPrice(price)}
                  className={`shrink-0 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-150 cursor-pointer flex items-center gap-1.5 tabular-nums ${
                    isSelected
                      ? "bg-[#15262E] text-white shadow-xs"
                      : "bg-white text-[#15262E] border border-[#E6E2DA] hover:border-[#15262E]"
                  }`}
                >
                  <span>{formatCurrency(price, sampleIdr)}</span>
                  <span
                    className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                      isSelected
                        ? "bg-white/15 text-white"
                        : "bg-[#FAF7F2] text-[#5E6B73]"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Symmetric 2-Column Editorial Menu Grid (5 x 2 = 10 packages, zero orphans) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {filteredWatersports.map((pkg: WatersportPackage) => {
              const packageName = `${t("package_prefix")} ${pkg.packageLetter}`;
              const activitiesText =
                locale === "ar"
                  ? pkg.activitiesAr
                  : locale === "id"
                    ? pkg.activitiesId
                    : pkg.activitiesEn;
              const activityItems = activitiesText
                .split(" + ")
                .map((s) => s.trim())
                .filter(Boolean);
              const waUrl = createWhatsAppUrl(
                `${packageName}: ${activitiesText}`,
                pkg.priceSar,
                locale,
                pkg.priceIdr,
                idrToUsdRate,
                idrToSarRate
              );

              return (
                <div
                  key={pkg.id}
                  className="bg-white rounded-[20px] border border-[#E6E2DA] shadow-[0_4px_14px_rgba(21,38,46,0.05)] hover:shadow-[0_12px_24px_rgba(21,38,46,0.1)] hover:border-[#15262E]/30 transition-all duration-200 ease-out p-5 sm:p-6 flex flex-col justify-between gap-4"
                >
                  {/* Header: Letter Monogram + Title + Price */}
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        aria-hidden="true"
                        className="w-10 h-10 rounded-xl bg-[#FAF7F2] border border-[#E6E2DA] text-[#15262E] font-bold text-sm flex items-center justify-center shrink-0"
                      >
                        {pkg.packageLetter}
                      </span>
                      <div>
                        <h4 className="text-sm sm:text-base font-bold text-[#15262E] leading-tight">
                          {packageName}
                        </h4>
                        <span className="text-xs font-medium text-[#5E6B73] tabular-nums">
                          {activityItems.length} {t("watersport_rides_unit")}
                        </span>
                      </div>
                    </div>

                    <div className="text-end shrink-0">
                      <div className="flex items-baseline justify-end gap-1">
                        <span className="text-xl sm:text-2xl font-bold text-[#15262E] tabular-nums leading-none whitespace-nowrap">
                          {formatCurrency(pkg.priceSar, pkg.priceIdr)}
                        </span>
                      </div>
                      <span className="text-[11px] text-[#5E6B73]">
                        / {t("activities_per_person")}
                      </span>
                    </div>
                  </div>

                  {/* Body: Clean Vertical Checklist + Compact CTA */}
                  <div className="pt-4 border-t border-[#E6E2DA]/70 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                    <ul className="space-y-1.5">
                      {activityItems.map((actName) => (
                        <li
                          key={actName}
                          className="flex items-center gap-2.5 text-sm font-medium text-[#15262E] leading-snug"
                        >
                          <svg
                            className="w-4 h-4 text-[#C9963D] shrink-0"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2.25"
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                          <span>{actName}</span>
                        </li>
                      ))}
                    </ul>

                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0 inline-flex items-center justify-center bg-[#15262E] hover:bg-[#0B1419] text-white font-semibold text-xs uppercase tracking-wider py-2.5 px-6 rounded-full transition-colors duration-150 shadow-xs"
                    >
                      {t("activities_book_now")}
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
