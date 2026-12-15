"use client";

import React from "react";
import { useLocale } from "@/context/LocaleContext";
import { createGeneralWhatsAppUrl } from "@/config/site";

export function FloatingWhatsApp() {
  const { locale, dir } = useLocale();
  const waUrl = createGeneralWhatsAppUrl(locale);

  return (
    <aside
      aria-label="WhatsApp Quick Contact"
      className={`fixed bottom-6 z-40 ${
        dir === "rtl" ? "left-5 sm:left-8" : "right-5 sm:right-8"
      }`}
    >
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={
          locale === "ar"
            ? "تواصل مع شباب بالي عبر واتساب"
            : locale === "id"
              ? "Hubungi SYABAB Bali di WhatsApp"
              : "Contact SYABAB Bali on WhatsApp"
        }
        className="flex items-center gap-2.5 bg-[#25D366] hover:bg-[#20ba59] text-[#15262E] p-3.5 sm:px-5 sm:py-3.5 rounded-full shadow-[0_12px_32px_rgba(21,38,46,0.2)] transition-transform duration-150 hover:scale-105 focus-visible:outline-2 focus-visible:outline-[#15262E]"
      >
        <svg
          className="w-6 h-6 shrink-0"
          fill="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z" />
        </svg>
        <span className="hidden sm:inline font-bold text-sm tracking-wide">
          {locale === "ar" ? "واتساب" : "WhatsApp"}
        </span>
      </a>
    </aside>
  );
}
