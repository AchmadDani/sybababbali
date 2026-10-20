"use client";

import React from "react";
import { useLocale } from "@/context/LocaleContext";

export function AboutSection() {
  const { t } = useLocale();

  return (
    <section id="about" className="py-20 lg:py-28 bg-[#FFFFFF] border-t border-[#E6E2DA] scroll-mt-20">
      <div className="max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium text-[#15262E] mb-5 tracking-tight">
            {t("about_title_1")}{" "}
            <span className="font-accent italic font-normal text-[#15262E]">
              {t("about_title_accent")}
            </span>
          </h2>
          <p className="text-base sm:text-lg text-[#5E6B73] leading-relaxed">
            {t("about_description_1")}
          </p>
        </div>

        {/* Reserved Google Maps Location Placeholder (without fake pins per BRD/FRD) */}
        <div className="max-w-4xl mx-auto mt-10 rounded-3xl border border-dashed border-[#E6E2DA] bg-[#FAF7F2] p-8 text-center flex flex-col items-center justify-center min-h-[180px]">
          <div className="w-10 h-10 rounded-full bg-white border border-[#E6E2DA] flex items-center justify-center text-[#15262E] mb-3 shadow-xs">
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
          <p className="text-xs sm:text-sm text-[#5E6B73] max-w-md font-medium">
            {t("about_map_placeholder")}
          </p>
        </div>
      </div>
    </section>
  );
}
