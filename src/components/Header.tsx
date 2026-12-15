"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLocale } from "@/context/LocaleContext";
import { SITE_CONFIG, Locale } from "@/config/site";

export function Header() {
  const { locale, setLocale, t } = useLocale();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
          ? "bg-[#FFFFFF] shadow-sm border-b border-[#E6E2DA] py-3 text-[#15262E]"
          : "bg-gradient-to-b from-black/50 via-black/20 to-transparent py-4 text-white"
        }`}
    >
      <div className="max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12 flex items-center justify-between">
        {/* Logo container: in small white pill when transparent over hero as required by v5 */}
        <Link
          href="#hero"
          className="flex items-center gap-3 shrink-0 focus-visible:outline-2 focus-visible:outline-[#C9963D]"
        >
          <div
            className={`transition-all duration-300 relative h-10 w-32 sm:h-11 sm:w-36 ${!scrolled
                ? "bg-white/95 px-3 py-1.5 rounded-full shadow-xs flex items-center justify-center backdrop-blur-xs"
                : ""
              }`}
          >
            <Image
              src="/logo.png"
              alt={SITE_CONFIG.name}
              fill
              priority
              className="object-contain"
              sizes="(max-width: 768px) 128px, 144px"
            />
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Main Navigation"
          className="hidden md:flex items-center gap-7 lg:gap-8 text-sm font-medium"
        >
          {SITE_CONFIG.navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className={`transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#C9963D] ${scrolled
                  ? "text-[#15262E] hover:text-[#C9963D]"
                  : "text-white/90 hover:text-white"
                }`}
            >
              {t(link.labelKey)}
            </a>
          ))}
        </nav>

        {/* Actions: 3-Language Switcher (AR / EN / ID) */}
        <div className="flex items-center gap-3">
          <div
            role="group"
            aria-label="Language selector"
            className={`inline-flex items-center rounded-full p-0.5 border text-xs font-semibold ${
              scrolled
                ? "border-[#E6E2DA] bg-[#FAF7F2]"
                : "border-white/35 bg-black/25 backdrop-blur-xs"
            }`}
          >
            {(
              [
                { code: "ar" as Locale, label: "العربية" },
                { code: "en" as Locale, label: "EN" },
                { code: "id" as Locale, label: "ID" },
              ] as const
            ).map((opt) => {
              const isActive = locale === opt.code;
              return (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => setLocale(opt.code)}
                  aria-pressed={isActive}
                  className={`px-2.5 py-1 rounded-full transition-colors cursor-pointer ${
                    isActive
                      ? scrolled
                        ? "bg-[#15262E] text-white"
                        : "bg-white text-[#15262E]"
                      : scrolled
                        ? "text-[#15262E]/75 hover:text-[#15262E]"
                        : "text-white/85 hover:text-white"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`md:hidden p-2 rounded-full border transition-colors ${scrolled
                ? "border-[#E6E2DA] text-[#15262E] hover:bg-slate-100"
                : "border-white/40 text-white hover:bg-white/20"
              }`}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {mobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#FFFFFF] border-b border-[#E6E2DA] px-5 py-4 space-y-3 shadow-lg text-[#15262E]">
          {SITE_CONFIG.navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block text-[#15262E] hover:text-[#C9963D] text-base font-medium py-2 border-b border-gray-100 last:border-0"
            >
              {t(link.labelKey)}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
