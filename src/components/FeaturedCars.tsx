"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { useLocale } from "@/context/LocaleContext";
import { CARS_DATA, CarItem } from "@/data/cars";
import { createWhatsAppUrl, Locale } from "@/config/site";

interface MediaItem {
  type: "image" | "video";
  src: string;
}

function getCarMediaItems(car: CarItem): MediaItem[] {
  const photos = (car.gallery?.length ? car.gallery : [car.image]).map(
    (src): MediaItem => ({ type: "image", src })
  );
  if (car.video) {
    photos.push({ type: "video", src: car.video });
  }
  return photos;
}

interface CarCardProps {
  car: CarItem;
  locale: Locale;
  idrToUsdRate: number;
  idrToSarRate: number | null;
  formatCurrency: (priceSar: number, priceIdr: number) => string;
  t: (key: string) => string;
  featuredWide?: boolean;
  onOpenDetail: (car: CarItem) => void;
}

function CarCard({
  car,
  locale,
  idrToUsdRate,
  idrToSarRate,
  formatCurrency,
  t,
  featuredWide = false,
  onOpenDetail,
}: CarCardProps) {
  const displayName = locale === "ar" ? car.nameAr : car.name;
  const description =
    locale === "ar"
      ? car.descriptionAr
      : locale === "id"
        ? car.descriptionId
        : car.descriptionEn;
  const waUrl = createWhatsAppUrl(
    displayName,
    car.priceSar,
    locale,
    car.priceIdr,
    idrToUsdRate,
    idrToSarRate
  );
  const priceLabel = formatCurrency(car.priceSar, car.priceIdr);
  const photoCount = car.gallery?.length ?? 1;
  const categoryLabel =
    car.category === "premium"
      ? t("cars_badge_premium")
      : car.category === "family"
        ? t("cars_badge_family")
        : t("cars_badge_van");

  const mediaSummary =
    photoCount > 1 || car.video
      ? `${photoCount} ${t("cars_photos_count")}${
          car.video ? ` · ${t("cars_video_badge")}` : ""
        }`
      : t("cars_view_details");

  return (
    <div
      className={`group bg-white rounded-[24px] sm:rounded-[28px] border border-[#E6E2DA] shadow-[0_4px_20px_rgba(21,38,46,0.06)] hover:shadow-[0_16px_36px_rgba(21,38,46,0.12)] hover:-translate-y-1 transition-all duration-300 ease-out overflow-hidden ${
        featuredWide
          ? "sm:col-span-2 lg:col-span-3 grid grid-cols-1 lg:grid-cols-12"
          : "flex flex-col justify-between"
      }`}
    >
      {/* Clickable Default Image Area */}
      <div
        className={`relative w-full overflow-hidden bg-white ${
          featuredWide
            ? "lg:col-span-5 aspect-[4/3] lg:aspect-auto lg:min-h-[280px] border-b lg:border-b-0 lg:border-e border-[#E6E2DA]/70"
            : "aspect-[4/3] border-b border-[#E6E2DA]/70"
        }`}
      >
        <Image
          src={car.image}
          alt={`${displayName} private rental car in Bali`}
          fill
          sizes={
            featuredWide
              ? "(max-width: 1024px) 100vw, 42vw"
              : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          }
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          loading="lazy"
        />

        {/* Full-image click trigger for Detail Pop-Up Modal */}
        <button
          type="button"
          onClick={() => onOpenDetail(car)}
          aria-label={`${t("cars_open_gallery")} - ${displayName}`}
          className="absolute inset-0 z-10 w-full h-full cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#C9963D]"
        />

        {/* Top-End Category Badge */}
        <div className="pointer-events-none absolute top-4 end-4 z-20 bg-white/95 backdrop-blur-xs text-[#15262E] text-[11px] font-semibold tracking-wider uppercase px-3 py-1 rounded-full border border-[#E6E2DA] shadow-xs">
          {categoryLabel}
        </div>

        {/* Clean Icon-Only Modal Trigger Cue */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-3 end-3 z-20 w-9 h-9 rounded-full bg-white/95 border border-[#E6E2DA] text-[#15262E] shadow-sm flex items-center justify-center transition-transform duration-200 group-hover:scale-105"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M15 3h6m0 0v6m0-6l-7 7M9 21H3m0 0v-6m0 6l7-7"
            />
          </svg>
        </div>
      </div>

      {/* Card Body */}
      <div
        className={`flex flex-col justify-between flex-1 ${
          featuredWide ? "lg:col-span-7 p-6 sm:p-8 lg:p-9" : "p-6 sm:p-7"
        }`}
      >
        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 mb-2">
            <h3
              className={`font-medium text-[#15262E] tracking-tight leading-snug ${
                featuredWide ? "text-2xl sm:text-3xl" : "text-2xl"
              }`}
            >
              {displayName}
            </h3>

            <div className="flex items-baseline gap-1.5">
              <span className="text-xl sm:text-2xl font-bold text-[#15262E] tabular-nums">
                {priceLabel}
              </span>
              <span className="text-xs text-[#5E6B73]">
                / {t("cars_per_day")}
              </span>
            </div>
          </div>

          <p
            className={`text-sm text-[#5E6B73] leading-relaxed mb-5 ${
              featuredWide ? "max-w-xl" : "line-clamp-2"
            }`}
          >
            {description}
          </p>

          <div className="flex flex-wrap items-center gap-2.5 text-xs font-medium text-[#15262E] mb-6">
            <span className="inline-flex items-center gap-1.5 bg-[#FAF7F2] border border-[#E6E2DA] px-3 py-1.5 rounded-full">
              <svg
                className="w-3.5 h-3.5 text-[#C9963D] shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              <span className="tabular-nums">
                {car.capacity} {t("cars_seats")}
              </span>
            </span>

            <button
              type="button"
              onClick={() => onOpenDetail(car)}
              className="inline-flex items-center gap-1.5 bg-white hover:bg-[#FAF7F2] border border-[#E6E2DA] hover:border-[#15262E] text-[#5E6B73] hover:text-[#15262E] px-3 py-1.5 rounded-full transition-colors cursor-pointer tabular-nums"
            >
              <svg
                className="w-3.5 h-3.5 text-[#C9963D] shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              <span>{mediaSummary}</span>
            </button>
          </div>
        </div>

        <div>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center justify-center gap-2 bg-[#15262E] hover:bg-[#0B1419] text-white font-semibold text-xs sm:text-sm uppercase tracking-widest py-3.5 px-7 rounded-full transition-all duration-200 cursor-pointer shadow-xs hover:shadow-md active:scale-[0.98] ${
              featuredWide ? "w-full sm:w-auto sm:min-w-[220px]" : "w-full"
            }`}
          >
            <span>{t("cars_book_now")}</span>
          </a>
        </div>
      </div>
    </div>
  );
}

export function FeaturedCars() {
  const { locale, dir, idrToUsdRate, idrToSarRate, t, formatCurrency } =
    useLocale();
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [galleryCar, setGalleryCar] = useState<CarItem | null>(null);
  const [activeMediaIndex, setActiveMediaIndex] = useState<number>(0);

  const filteredCars =
    activeCategory === "all"
      ? CARS_DATA
      : CARS_DATA.filter((car) => car.category === activeCategory);

  const modalMedia = galleryCar ? getCarMediaItems(galleryCar) : [];

  const closeGallery = useCallback(() => {
    setGalleryCar(null);
    setActiveMediaIndex(0);
  }, []);

  const openGallery = (car: CarItem, initialIndex = 0) => {
    setGalleryCar(car);
    setActiveMediaIndex(initialIndex);
  };

  const handlePrevMedia = useCallback(() => {
    if (modalMedia.length <= 1) return;
    setActiveMediaIndex((prev) =>
      prev === 0 ? modalMedia.length - 1 : prev - 1
    );
  }, [modalMedia.length]);

  const handleNextMedia = useCallback(() => {
    if (modalMedia.length <= 1) return;
    setActiveMediaIndex((prev) =>
      prev === modalMedia.length - 1 ? 0 : prev + 1
    );
  }, [modalMedia.length]);

  useEffect(() => {
    if (!galleryCar) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeGallery();
      } else if (e.key === "ArrowLeft") {
        if (dir === "rtl") handleNextMedia();
        else handlePrevMedia();
      } else if (e.key === "ArrowRight") {
        if (dir === "rtl") handlePrevMedia();
        else handleNextMedia();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [galleryCar, dir, closeGallery, handlePrevMedia, handleNextMedia]);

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
            <span
              className={
                locale !== "ar"
                  ? "font-accent italic font-normal text-[#15262E]"
                  : "font-bold text-[#15262E]"
              }
            >
              {t("cars_title_accent")}
            </span>
          </h2>
          <p className="text-base sm:text-lg text-[#5E6B73] leading-relaxed">
            {t("cars_subtitle")}
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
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
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                activeCategory === tab.id
                  ? "bg-[#15262E] text-white shadow-xs scale-102"
                  : "bg-white text-[#15262E] border border-[#E6E2DA] hover:bg-slate-50"
              }`}
            >
              {t(tab.labelKey)}
            </button>
          ))}
        </div>

        {/* Borderless Typographic Rental Spec Bar */}
        <div className="border-y border-[#E6E2DA] py-5 mb-10 grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-0 md:divide-x md:rtl:divide-x-reverse divide-[#E6E2DA]">
          <div className="flex items-center gap-3.5 md:pe-6">
            <svg
              className="w-5 h-5 text-[#15262E] shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.75"
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-widest text-[#5E6B73]">
                {t("cars_spec_duration_label")}
              </div>
              <div className="text-sm sm:text-[15px] font-semibold text-[#15262E] tabular-nums">
                {t("cars_spec_duration_val")}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3.5 md:px-6">
            <svg
              className="w-5 h-5 text-[#15262E] shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.75"
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-widest text-[#5E6B73]">
                {t("cars_spec_included_label")}
              </div>
              <div className="text-sm sm:text-[15px] font-semibold text-[#15262E]">
                {t("cars_spec_included_val")}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3.5 md:ps-6">
            <svg
              className="w-5 h-5 text-[#15262E] shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.75"
                d="M12 6v6l4 2m6-2a10 10 0 11-4.1-8.06M19 3v4h-4"
              />
            </svg>
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-widest text-[#5E6B73]">
                {t("cars_spec_overtime_label")}
              </div>
              <div className="text-sm sm:text-[15px] font-semibold text-[#15262E] tabular-nums">
                {t("cars_spec_overtime_val")}
              </div>
            </div>
          </div>
        </div>

        {/* Vehicle Cards Grid */}
        <div
          className={`grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8 ${
            filteredCars.length === 2
              ? "lg:grid-cols-2 max-w-4xl mx-auto"
              : "lg:grid-cols-3"
          }`}
        >
          {filteredCars.map((car: CarItem, index: number) => {
            const isTrailingOrphan =
              filteredCars.length > 3 &&
              filteredCars.length % 3 === 1 &&
              index === filteredCars.length - 1;

            return (
              <CarCard
                key={car.id}
                car={car}
                locale={locale}
                idrToUsdRate={idrToUsdRate}
                idrToSarRate={idrToSarRate}
                formatCurrency={formatCurrency}
                t={t}
                featuredWide={isTrailingOrphan}
                onOpenDetail={openGallery}
              />
            );
          })}
        </div>
      </div>

      {/* Vehicle Detail & Gallery Pop-Up Modal */}
      {galleryCar && modalMedia.length > 0 && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={locale === "ar" ? galleryCar.nameAr : galleryCar.name}
          onClick={closeGallery}
          className="fixed inset-0 z-50 bg-[#0B1419]/85 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-3xl w-full max-h-[92vh] overflow-y-auto shadow-[0_24px_64px_rgba(11,20,25,0.35)] border border-[#E6E2DA]"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-[#E6E2DA]">
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-[#15262E]">
                  {locale === "ar" ? galleryCar.nameAr : galleryCar.name}
                </h3>
                <p className="text-xs sm:text-sm text-[#5E6B73] tabular-nums">
                  {formatCurrency(galleryCar.priceSar, galleryCar.priceIdr)} /{" "}
                  {t("cars_per_day")} · {galleryCar.capacity} {t("cars_seats")}
                </p>
              </div>
              <button
                type="button"
                onClick={closeGallery}
                aria-label={t("cars_close_gallery")}
                className="w-10 h-10 rounded-full border border-[#E6E2DA] hover:border-[#15262E] text-[#15262E] flex items-center justify-center transition-colors cursor-pointer"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            {/* Active Media Stage */}
            <div className="relative bg-[#0B1419] aspect-[4/3] sm:aspect-[16/10] w-full flex items-center justify-center">
              {modalMedia[activeMediaIndex]?.type === "video" ? (
                <video
                  key={modalMedia[activeMediaIndex].src}
                  src={modalMedia[activeMediaIndex].src}
                  controls
                  muted
                  playsInline
                  className="w-full h-full object-contain"
                />
              ) : (
                <Image
                  src={modalMedia[activeMediaIndex]?.src ?? galleryCar.image}
                  alt={`${
                    locale === "ar" ? galleryCar.nameAr : galleryCar.name
                  } - ${activeMediaIndex + 1}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 768px"
                  className="object-contain"
                />
              )}

              {modalMedia.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrevMedia}
                    aria-label={t("cars_prev_media")}
                    className="absolute start-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#15262E] flex items-center justify-center shadow-md transition-colors cursor-pointer"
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
                  <button
                    type="button"
                    onClick={handleNextMedia}
                    aria-label={t("cars_next_media")}
                    className="absolute end-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#15262E] flex items-center justify-center shadow-md transition-colors cursor-pointer"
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
                </>
              )}
            </div>

            {/* Vehicle Detail Info + Thumbnail Strip + WhatsApp CTA */}
            <div className="p-5 sm:p-6 bg-[#FAF7F2] space-y-4">
              <div className="space-y-2">
                <p className="text-sm text-[#15262E]/90 leading-relaxed">
                  {locale === "ar"
                    ? galleryCar.descriptionAr
                    : locale === "id"
                      ? galleryCar.descriptionId
                      : galleryCar.descriptionEn}
                </p>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#5E6B73] font-medium">
                  <span className="bg-white border border-[#E6E2DA] px-3 py-1 rounded-full">
                    {t("cars_duration_note")}
                  </span>
                  <span className="bg-white border border-[#E6E2DA] px-3 py-1 rounded-full">
                    {t("cars_included_note")}
                  </span>
                  <span className="bg-white border border-[#E6E2DA] px-3 py-1 rounded-full">
                    {t("cars_overtime_short")}
                  </span>
                </div>
              </div>

              <div className="pt-2 border-t border-[#E6E2DA] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                {modalMedia.length > 1 ? (
                  <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
                    {modalMedia.map((item, idx) => {
                      const isSelected = idx === activeMediaIndex;
                      return (
                        <button
                          key={item.src}
                          type="button"
                          onClick={() => setActiveMediaIndex(idx)}
                          className={`relative w-14 h-14 rounded-xl overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                            isSelected
                              ? "border-[#C9963D] scale-105"
                              : "border-[#E6E2DA] opacity-75 hover:opacity-100"
                          }`}
                        >
                          {item.type === "video" ? (
                            <div className="w-full h-full bg-[#15262E] text-white flex flex-col items-center justify-center text-[10px] font-bold gap-0.5">
                              <svg
                                className="w-4 h-4 text-[#C9963D]"
                                fill="currentColor"
                                viewBox="0 0 24 24"
                                aria-hidden="true"
                              >
                                <path d="M8 5v14l11-7z" />
                              </svg>
                              <span>{t("cars_video_badge")}</span>
                            </div>
                          ) : (
                            <Image
                              src={item.src}
                              alt=""
                              fill
                              sizes="56px"
                              className="object-cover"
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div />
                )}

                <a
                  href={createWhatsAppUrl(
                    locale === "ar" ? galleryCar.nameAr : galleryCar.name,
                    galleryCar.priceSar,
                    locale,
                    galleryCar.priceIdr,
                    idrToUsdRate,
                    idrToSarRate
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 inline-flex items-center justify-center bg-[#25D366] hover:bg-[#20ba59] text-[#15262E] font-bold text-xs sm:text-sm px-6 py-3 rounded-full transition-colors shadow-sm"
                >
                  {t("cars_book_wa")}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
