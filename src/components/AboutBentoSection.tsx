"use client";

import React from "react";
import Image from "next/image";
import { useLocale } from "@/context/LocaleContext";
import { createGeneralWhatsAppUrl } from "@/config/site";

export function AboutBentoSection() {
  const { locale, t } = useLocale();
  const waUrl = createGeneralWhatsAppUrl(locale);

  return (
    <section className="py-20 lg:py-28 bg-[#F8F5EF] border-t border-[#E6E2DA]">
      <div className="max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12">
        {/* Split Intro matching reference image layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start mb-16">
          <div className="lg:col-span-4">
            <div className="inline-flex items-center px-4 py-1.5 rounded-full border border-[#E6E2DA] bg-[#FFFFFF] text-[11px] font-bold tracking-widest text-[#15262E] uppercase shadow-2xs">
              {t("label_about_syabab")}
            </div>
          </div>
          <div className="lg:col-span-8">
            <p className="text-lg sm:text-xl font-medium text-[#15262E] leading-relaxed">
              {t("about_split_text")}
            </p>
          </div>
        </div>

        {/* 3-Card Bento Grid matching reference image */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-20">
          {/* Card 1: Dark Bento Card */}
          <div className="bg-[#0B1419] text-white rounded-3xl p-7 sm:p-8 flex flex-col justify-between shadow-[0_6px_20px_rgba(21,38,46,0.12)]">
            <div>
              {/* Header icons: Compass + subtle decorative toggle */}
              <div className="flex items-center justify-between mb-6">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.75"
                      d="M12 21a9 9 0 100-18 9 9 0 000 18zM14.5 9.5L9.5 14.5m5 0l-5-5"
                    />
                  </svg>
                </div>
                <div className="w-9 h-5 rounded-full bg-white/20 p-0.5 flex items-center justify-end px-1">
                  <div className="w-3.5 h-3.5 rounded-full bg-white shadow-xs" />
                </div>
              </div>

              <h3 className="text-xl font-bold text-white mb-3 leading-snug">
                {t("bento_card1_title")}
              </h3>
              <p className="text-sm text-[#B8C2C8] leading-relaxed mb-6 font-normal">
                {t("bento_card1_desc")}
              </p>

              {/* Checklist points */}
              <ul className="space-y-2.5 text-xs text-white/90 mb-8">
                <li className="flex items-center gap-2.5">
                  <span className="w-4 h-4 rounded-full bg-[#C9963D] text-[#15262E] flex items-center justify-center font-bold text-[10px]">
                    ✓
                  </span>
                  <span>{t("bento_card1_check1")}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-4 h-4 rounded-full bg-[#C9963D] text-[#15262E] flex items-center justify-center font-bold text-[10px]">
                    ✓
                  </span>
                  <span>{t("bento_card1_check2")}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-4 h-4 rounded-full bg-[#C9963D] text-[#15262E] flex items-center justify-center font-bold text-[10px]">
                    ✓
                  </span>
                  <span>{t("bento_card1_check3")}</span>
                </li>
              </ul>
            </div>

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center bg-[#C9963D] hover:bg-[#b5832e] text-[#15262E] font-bold text-sm py-3 px-6 rounded-full transition-colors"
            >
              {t("bento_card1_cta")}
            </a>
          </div>

          {/* Card 2: Photo Card with "Made for You" Pill */}
          <div className="relative min-h-[360px] rounded-3xl overflow-hidden shadow-[0_6px_20px_rgba(21,38,46,0.12)] border border-[#E6E2DA] group">
            <Image
              src="/images/hero/hero-bali.jpg"
              alt="Curated Bali travel experience"
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B1419] via-transparent to-black/20" />

            {/* Pill badge top center matching reference */}
            <div className="absolute top-5 inset-x-0 flex justify-center">
              <span className="bg-white/85 text-[#15262E] text-xs font-bold px-4 py-1.5 rounded-full backdrop-blur-xs shadow-xs">
                {t("bento_card2_badge")}
              </span>
            </div>

            <div className="absolute bottom-6 inset-x-6 text-white">
              <h3 className="text-xl font-bold leading-snug">
                {t("bento_card2_title")}
              </h3>
            </div>
          </div>

          {/* Card 3: White Data Card with Dot Progress Indicators matching reference */}
          <div className="bg-[#FFFFFF] rounded-3xl p-7 sm:p-8 border border-[#E6E2DA] shadow-[0_6px_20px_rgba(21,38,46,0.08)] flex flex-col justify-between">
            <div>
              <div className="text-3xl sm:text-4xl font-bold text-[#15262E] mb-2 tabular-nums">
                {t("bento_card3_title")}
              </div>
              <p className="text-xs text-[#5E6B73] mb-8 font-medium">
                {t("bento_card3_sub")}
              </p>

              {/* Dot Indicators */}
              <div className="space-y-5 text-xs font-medium text-[#15262E]">
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span>{t("bento_stat_adventure")}</span>
                    <span className="font-bold text-[#C9963D] tabular-nums">10+</span>
                  </div>
                  <div className="flex gap-1.5 text-[#15262E]">
                    {"●●●●●●●●●●"}
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span>{t("bento_stat_family")}</span>
                    <span className="font-bold text-[#C9963D] tabular-nums">4+</span>
                  </div>
                  <div className="flex gap-1.5 text-[#15262E]">
                    {"●●●●●●●●"}
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span>{t("bento_stat_luxury")}</span>
                    <span className="font-bold text-[#C9963D] tabular-nums">3+</span>
                  </div>
                  <div className="flex gap-1.5 text-[#15262E]">
                    {"●●●●●●"}
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-[#E6E2DA] text-xs text-[#5E6B73] flex items-center justify-between">
              <span>{locale === "ar" ? "خدمة خاصة متكاملة" : "Full-service private travel"}</span>
              <span className="font-bold text-[#15262E]">SYABAB</span>
            </div>
          </div>
        </div>

        {/* Section 11: Baris Statistik Besar matching reference image */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-12 border-t border-[#E6E2DA] text-center">
          <div>
            <div className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#15262E] tabular-nums tracking-tight mb-2">
              {t("stat_val_1")}
            </div>
            <div className="text-xs sm:text-sm text-[#5E6B73] font-medium">
              {t("stat_label_1")}
            </div>
          </div>

          <div>
            <div className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#15262E] tabular-nums tracking-tight mb-2">
              {t("stat_val_2")}
            </div>
            <div className="text-xs sm:text-sm text-[#5E6B73] font-medium">
              {t("stat_label_2")}
            </div>
          </div>

          <div>
            <div className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#15262E] tabular-nums tracking-tight mb-2">
              {t("stat_val_3")}
            </div>
            <div className="text-xs sm:text-sm text-[#5E6B73] font-medium">
              {t("stat_label_3")}
            </div>
          </div>

          <div>
            <div className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#15262E] tabular-nums tracking-tight mb-2">
              {t("stat_val_4")}
            </div>
            <div className="text-xs sm:text-sm text-[#5E6B73] font-medium">
              {t("stat_label_4")}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
