"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { useLocale } from "@/context/LocaleContext";
import { CUSTOMER_STORIES, CustomerStoryItem } from "@/data/testimonials";
import { Locale } from "@/config/site";

interface StoryCardProps {
  item: CustomerStoryItem;
  index: number;
  locale: Locale;
}

function StoryCard({ item, index, locale }: StoryCardProps) {
  const photos = item.gallery?.length ? item.gallery : [item.image];
  const hasMultiplePhotos = photos.length > 1;
  const [slideIndex, setSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (!hasMultiplePhotos || isPaused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % photos.length);
    }, 3500);

    return () => window.clearInterval(timer);
  }, [hasMultiplePhotos, isPaused, photos.length]);

  const title =
    locale === "ar"
      ? item.titleAr
      : locale === "id"
        ? item.titleId
        : item.titleEn;
  const desc =
    locale === "ar"
      ? item.descAr
      : locale === "id"
        ? item.descId
        : item.descEn;

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="group relative w-full aspect-[4/5] rounded-2xl overflow-hidden bg-[#0B1419] border border-[#E6E2DA] shadow-[0_4px_20px_rgba(21,38,46,0.06)] hover:shadow-[0_16px_36px_rgba(21,38,46,0.14)] transition-all duration-300"
    >
      {photos.map((src, idx) => (
        <Image
          key={src}
          src={src}
          alt={title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className={`object-cover object-top transition-all duration-700 ease-out group-hover:scale-105 ${
            idx === slideIndex ? "opacity-100" : "opacity-0"
          }`}
          priority={index < 3 && idx === 0}
        />
      ))}

      {/* Dark Gradient Overlay for optimal legibility */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0B1419]/95 via-[#0B1419]/40 to-transparent transition-opacity duration-300" />

      {/* Subtle card highlight ring on hover */}
      <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10 group-hover:ring-[#C9963D]/40 transition-colors pointer-events-none" />

      {/* Minimalist Slide Dots when auto-sliding */}
      {hasMultiplePhotos && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-4 end-4 z-10 flex items-center gap-1.5 bg-[#0B1419]/45 backdrop-blur-xs px-2.5 py-1.5 rounded-full"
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

      {/* Bottom Bar: Title & Accurate Description matching photo */}
      <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 text-white">
        <h3 className="text-base sm:text-lg font-semibold text-white leading-snug mb-1.5 group-hover:text-[#F3E5CB] transition-colors">
          {title}
        </h3>

        <p className="text-xs text-[#E6E2DA]/85 leading-relaxed font-normal">
          {desc}
        </p>
      </div>
    </div>
  );
}

export function TestimonialsSection() {
  const { locale, t } = useLocale();

  return (
    <section
      id="testimonials"
      className="py-20 lg:py-28 bg-[#FFFFFF] border-t border-[#E6E2DA]"
    >
      <div className="max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12">
        <div className="max-w-2xl mx-auto text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium text-[#15262E] tracking-tight leading-tight mb-3">
            {t("section_testi_1")}{" "}
            <span
              className={
                locale !== "ar"
                  ? "font-accent italic font-normal text-[#15262E]"
                  : "font-bold text-[#15262E]"
              }
            >
              {t("section_testi_accent")}
            </span>
          </h2>
          <p className="text-sm sm:text-base text-[#5E6B73]">
            {t("section_testi_sub")}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {CUSTOMER_STORIES.map((item: CustomerStoryItem, index: number) => (
            <StoryCard
              key={item.id}
              item={item}
              index={index}
              locale={locale}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
