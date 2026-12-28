"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLocale } from "@/context/LocaleContext";
import { SITE_CONFIG, Locale } from "@/config/site";

export function Header() {
  const { locale, setLocale, t } = useLocale();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const langMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!langMenuOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (
        langMenuRef.current &&
        !langMenuRef.current.contains(e.target as Node)
      ) {
        setLangMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLangMenuOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [langMenuOpen]);

  const languageOptions: ReadonlyArray<{
    code: Locale;
    shortLabel: string;
    label: string;
  }> = [
    { code: "ar", shortLabel: "AR", label: "العربية" },
    { code: "en", shortLabel: "EN", label: "English" },
    { code: "id", shortLabel: "ID", label: "Indonesia" },
  ];
  const currentLang =
    languageOptions.find((opt) => opt.code === locale) ?? languageOptions[0];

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

        {/* Actions: 3-Language Dropdown Switcher (AR / EN / ID) */}
        <div className="flex items-center gap-3">
          <div ref={langMenuRef} className="relative">
            <button
              type="button"
              onClick={() => setLangMenuOpen((prev) => !prev)}
              aria-label="Language selector"
              aria-haspopup="listbox"
              aria-expanded={langMenuOpen}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold transition-colors cursor-pointer ${
                scrolled
                  ? "border-[#E6E2DA] bg-[#FAF7F2] text-[#15262E] hover:border-[#C9963D]"
                  : "border-white/35 bg-black/25 text-white backdrop-blur-xs hover:bg-black/40"
              }`}
            >
              <svg
                className="w-3.5 h-3.5 shrink-0 opacity-80"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.8"
                  d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
                />
              </svg>
              <span>{currentLang.label}</span>
              <svg
                className={`w-3.5 h-3.5 shrink-0 transition-transform duration-150 ${
                  langMenuOpen ? "rotate-180" : ""
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>

            {langMenuOpen && (
              <div
                role="listbox"
                aria-label="Select language"
                className="absolute end-0 mt-2 w-36 rounded-2xl bg-white border border-[#E6E2DA] shadow-lg py-1.5 z-50 text-[#15262E]"
              >
                {languageOptions.map((opt) => {
                  const isActive = locale === opt.code;
                  return (
                    <button
                      key={opt.code}
                      type="button"
                      role="option"
                      aria-selected={isActive}
                      onClick={() => {
                        setLocale(opt.code);
                        setLangMenuOpen(false);
                      }}
                      className={`w-full px-3.5 py-2 text-xs font-medium flex items-center justify-between transition-colors cursor-pointer ${
                        isActive
                          ? "bg-[#FAF7F2] text-[#15262E] font-bold"
                          : "text-[#5E6B73] hover:bg-[#FAF7F2]/60 hover:text-[#15262E]"
                      }`}
                    >
                      <span>{opt.label}</span>
                      <span className="text-[10px] uppercase tracking-wider text-[#C9963D] font-bold">
                        {opt.shortLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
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
