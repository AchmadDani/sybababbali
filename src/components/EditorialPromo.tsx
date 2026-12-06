"use client";

import React from "react";
import Image from "next/image";
import { useLocale } from "@/context/LocaleContext";
import { createGeneralWhatsAppUrl } from "@/config/site";

export function EditorialPromo() {
  const { locale, t } = useLocale();
  const waUrl = createGeneralWhatsAppUrl(locale);

  return (
    <section className="py-20 lg:py-28 bg-[#FAF7F2] border-t border-[#E6E2DA]">
      <div className="max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          {/* Photo Collage Column */}
          <div className="grid grid-cols-2 gap-4 sm:gap-5 items-start">
            <div className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-[0_6px_20px_rgba(21,38,46,0.08)] border border-[#E6E2DA]">
              <Image
                src="/images/editorial/arab-coffee-bali.jpg"
                alt={
                  locale === "ar"
                    ? "قهوة عربية وتمور مع إطلالة استوائية في بالي"
                    : "Arabic coffee and dates served poolside in tropical Bali"
                }
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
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
                    : "Mount Batur terrace cafe view in Kintamani Bali"
                }
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover"
                loading="lazy"
              />
            </div>
          </div>

          {/* Text and Action Column */}
          <div className="flex flex-col items-start">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium text-[#15262E] mb-5 leading-tight tracking-tight">
              {t("promo_title_1")}{" "}
              <span className="font-accent italic font-normal text-[#15262E]">
                {t("promo_title_accent")}
              </span>
            </h2>
            <p className="text-base sm:text-lg text-[#5E6B73] mb-4 leading-relaxed font-normal">
              {t("promo_text_1")}
            </p>
            <p className="text-base sm:text-lg text-[#5E6B73] mb-8 leading-relaxed font-normal">
              {t("promo_text_2")}
            </p>

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#C9963D] hover:bg-[#b5832e] text-[#15262E] font-bold text-sm sm:text-base px-8 py-3.5 rounded-full transition-colors duration-150 shadow-md"
            >
              <span>{t("promo_cta")}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
