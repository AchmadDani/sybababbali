"use client";

import React from "react";
import { useLocale } from "@/context/LocaleContext";
import { createGeneralWhatsAppUrl } from "@/config/site";

export function ContactSection() {
  const { locale, t } = useLocale();
  const waUrl = createGeneralWhatsAppUrl(locale);

  return (
    <section id="contact" className="py-20 lg:py-28 bg-[#FAF7F2] border-t border-[#E6E2DA] scroll-mt-20">
      <div className="max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium text-[#15262E] mb-4 tracking-tight">
            {t("contact_title_1")}{" "}
            <span className="font-accent italic font-normal text-[#15262E]">
              {t("contact_title_accent")}
            </span>
          </h2>
          <p className="text-base sm:text-lg text-[#5E6B73] mb-8 leading-relaxed">
            {t("contact_subtitle")}
          </p>

          <div className="inline-flex flex-col sm:flex-row items-center justify-center gap-4 p-6 bg-white rounded-3xl border border-[#E6E2DA] shadow-sm mb-8">
            <div className="text-sm sm:text-base font-semibold text-[#15262E]">
              <span className="text-[#5E6B73] me-2">{t("contact_phone_label")}</span>
              <span className="tabular-nums font-mono text-[#15262E] text-base sm:text-lg">
                +62 877-7780-7592
              </span>
            </div>
          </div>

          <div>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-[#25D366] hover:bg-[#20ba59] text-[#15262E] font-bold text-base px-8 py-4 rounded-full transition-colors duration-150 shadow-md"
            >
              <svg
                className="w-5 h-5 shrink-0"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z" />
              </svg>
              <span>{t("contact_wa_cta")}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
