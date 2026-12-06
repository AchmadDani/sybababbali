"use client";

import React from "react";
import Image from "next/image";
import { useLocale } from "@/context/LocaleContext";
import { createGeneralWhatsAppUrl } from "@/config/site";

export function Hero() {
  const { locale, t } = useLocale();
  const generalWaUrl = createGeneralWhatsAppUrl(locale);

  return (
    <section
      id="hero"
      className="relative min-h-[620px] h-[90vh] flex items-center justify-center overflow-hidden pt-28 sm:pt-32 lg:pt-36 pb-16 sm:pb-20"
    >
      {/* Background Image using user asset hero.png */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero.png"
          alt="Scenic Bali coastal road and tropical landscape"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center scale-100 transition-transform duration-[8000ms] ease-out"
        />
        {/* Navy-deep gradient overlays from top and bottom to ensure text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B1419]/70 via-[#0B1419]/45 to-[#0B1419]/80" />
      </div>

      <div className="relative z-10 max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12 text-center flex flex-col items-center">
        {/* Centered 2-line headline matching reference typography */}
        <div className="max-w-3xl mb-6">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-white leading-[1.15]">
            {t("hero_headline_1")}{" "}
            <span
              className={
                locale === "en"
                  ? "font-accent italic font-normal text-white"
                  : "font-bold text-white"
              }
            >
              {t("hero_headline_accent")}
            </span>
            <br />
            <span className="font-medium text-white/95">
              {t("hero_headline_2")}
            </span>
          </h1>
        </div>

        {/* Subheadline */}
        <p className="max-w-2xl text-base sm:text-lg text-[#B8C2C8] font-normal leading-relaxed mb-9">
          {t("hero_subheadline")}
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col items-center gap-3">
          <a
            href="#cars"
            className="inline-flex items-center justify-center bg-white hover:bg-slate-100 text-[#15262E] font-semibold text-sm sm:text-base px-8 py-3.5 rounded-full shadow-[0_12px_32px_rgba(11,20,25,0.25)] transition-all duration-200 hover:scale-105"
          >
            {t("hero_cta_pill")}
          </a>

          {/* Secondary subtle WhatsApp text link */}
          <a
            href={generalWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs sm:text-sm text-white/80 hover:text-white underline underline-offset-4 transition-colors"
          >
            {t("hero_cta_wa_subtle")}
          </a>
        </div>
      </div>
    </section>
  );
}
