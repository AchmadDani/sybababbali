"use client";

import React from "react";
import Image from "next/image";
import { useLocale } from "@/context/LocaleContext";

export function AboutSection() {
  const { locale, t } = useLocale();

  return (
    <section
      id="about"
      className="py-20 lg:py-28 bg-[#FAF7F2] border-t border-[#E6E2DA] scroll-mt-20"
    >
      <div className="max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Editorial Photo Collage Column */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4 sm:gap-5 items-start">
            <div className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-[0_6px_20px_rgba(21,38,46,0.08)] border border-[#E6E2DA]">
              <Image
                src="/images/editorial/arab-coffee-bali.jpg"
                alt={
                  locale === "ar"
                    ? "قهوة عربية وتمور مع إطلالة استوائية في بالي"
                    : locale === "id"
                      ? "Sajian kopi Arab dan kurma di tepi kolam tropis Bali"
                      : "Arabic coffee and dates served poolside in tropical Bali"
                }
                fill
                sizes="(max-width: 1024px) 50vw, 22vw"
                className="object-cover"
                loading="lazy"
              />
            </div>
            <div className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-[0_6px_20px_rgba(21,38,46,0.08)] border border-[#E6E2DA] mt-6 sm:mt-10">
              <Image
                src="/images/editorial/kintamani-terrace.jpg"
                alt={
                  locale === "ar"
                    ? "إطلالة جبل باتور في كينتاماني بالي"
                    : locale === "id"
                      ? "Pemandangan teras kafe Gunung Batur di Kintamani Bali"
                      : "Mount Batur terrace cafe view in Kintamani Bali"
                }
                fill
                sizes="(max-width: 1024px) 50vw, 22vw"
                className="object-cover"
                loading="lazy"
              />
            </div>
          </div>

          {/* About Copy, Map Placeholder & Direct CTA Column */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium text-[#15262E] mb-5 leading-tight tracking-tight">
              {t("about_title_1")}{" "}
              <span
                className={
                  locale !== "ar"
                    ? "font-accent italic font-normal text-[#15262E]"
                    : "font-bold text-[#15262E]"
                }
              >
                {t("about_title_accent")}
              </span>
            </h2>
            <p className="text-base sm:text-lg text-[#5E6B73] mb-4 leading-relaxed">
              {t("about_description_1")}
            </p>
            <p className="text-base sm:text-lg text-[#5E6B73] mb-7 leading-relaxed">
              {t("about_description_2")}
            </p>

            {/* Reserved Google Maps Location Placeholder (without fake pins per BRD/FRD) */}
            <div className="w-full rounded-2xl border border-dashed border-[#E6E2DA] bg-white px-5 py-4 flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-full bg-[#FAF7F2] border border-[#E6E2DA] flex items-center justify-center text-[#15262E] shrink-0">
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
                    strokeWidth="1.75"
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.75"
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              </div>
              <p className="text-xs sm:text-sm text-[#5E6B73] font-medium leading-relaxed">
                {t("about_map_placeholder")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
