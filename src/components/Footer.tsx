"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useLocale } from "@/context/LocaleContext";
import { SITE_CONFIG, createGeneralWhatsAppUrl } from "@/config/site";

export function Footer() {
  const { locale, t } = useLocale();
  const waUrl = createGeneralWhatsAppUrl(locale);

  return (
    <footer className="bg-[#15262E] text-white pt-16 pb-24 border-t border-[#C9963D]/20">
      <div className="max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-14 pb-12 border-b border-[#C9963D]/15">
          {/* Brand Info */}
          <div>
            <div className="bg-white/95 px-3 py-1.5 rounded-full inline-block mb-5 shadow-xs">
              <div className="relative h-9 w-36">
                <Image
                  src="/logo.png"
                  alt={SITE_CONFIG.name}
                  fill
                  sizes="144px"
                  className="object-contain"
                />
              </div>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-sm font-normal">
              {locale === "ar"
                ? "خدمات تأجير سيارات خاصة مع سائق وجولات سياحية ومغامرات ترفيهية متكاملة في جزيرة بالي."
                : locale === "id"
                  ? "Layanan sewa mobil privat dengan supir dan paket wisata aktivitas seru di Pulau Bali."
                  : "Private car rental with chauffeur and curated island tours in Bali tailored for international guests."}
            </p>
          </div>

          {/* Quick Navigation */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              {t("footer_quick_links")}
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300">
              {SITE_CONFIG.navLinks.map((link) => (
                <li key={link.id}>
                  <Link
                    href={link.href}
                    className="hover:text-[#C9963D] transition-colors"
                  >
                    {t(link.labelKey)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct WhatsApp Contact */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              {t("nav_contact")}
            </h4>
            <p className="text-xs sm:text-sm text-slate-300 mb-4">
              {locale === "ar"
                ? "للحجز والاستفسار الفوري، تواصل معنا عبر واتساب مباشرة:"
                : locale === "id"
                  ? "Untuk pertanyaan dan pemesanan cepat, hubungi tim kami langsung via WhatsApp:"
                  : "For inquiries and instant bookings, contact our team via WhatsApp:"}
            </p>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 border border-white/20 hover:border-[#25D366] bg-white/5 hover:bg-white/10 text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-full transition-colors"
            >
              <svg
                className="w-4 h-4 shrink-0 text-[#25D366]"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z" />
              </svg>
              <span dir="ltr" className="inline-block tabular-nums">
                {SITE_CONFIG.phoneDisplay}
              </span>
            </a>
            <a
              href={SITE_CONFIG.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex items-start gap-2 text-xs text-slate-300 hover:text-[#C9963D] transition-colors leading-relaxed"
            >
              <svg
                className="w-4 h-4 shrink-0 mt-0.5 text-[#C9963D]"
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
              <span>{t("about_map_placeholder")}</span>
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <p>© 2026 {t("footer_rights")}</p>
          <p className="text-slate-400">SYABAB Bali Tour & Travel</p>
        </div>
      </div>
    </footer>
  );
}
