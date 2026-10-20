"use client";

import React from "react";
import { useLocale } from "@/context/LocaleContext";

export function ServiceShortcutPanel() {
  const { t } = useLocale();

  const shortcuts = [
    {
      id: "cars",
      href: "#cars",
      labelKey: "shortcut_cars",
      icon: (
        <svg
          className="w-5 h-5 text-[#1262B8]"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.75"
            d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.75"
            d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10M13 8h4.5a1 1 0 01.8.4l3.7 4.6M13 16h6"
          />
        </svg>
      ),
    },
    {
      id: "rafting",
      href: "#rafting",
      labelKey: "shortcut_rafting",
      icon: (
        <svg
          className="w-5 h-5 text-[#1262B8]"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.75"
            d="M12 3v18m0-18l-4 4m4-4l4 4M4 14c2.5-1.5 5.5-1.5 8 0s5.5 1.5 8 0"
          />
        </svg>
      ),
    },
    {
      id: "atv",
      href: "#atv",
      labelKey: "shortcut_atv",
      icon: (
        <svg
          className="w-5 h-5 text-[#1262B8]"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.75"
            d="M13 10V3L4 14h7v7l9-11h-7z"
          />
        </svg>
      ),
    },
    {
      id: "watersport",
      href: "#watersport",
      labelKey: "shortcut_watersport",
      icon: (
        <svg
          className="w-5 h-5 text-[#1262B8]"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.75"
            d="M3 15c3-2 6-2 9 0s6 2 9 0M3 19c3-2 6-2 9 0s6 2 9 0M12 4a3 3 0 100 6 3 3 0 000-6z"
          />
        </svg>
      ),
    },
  ];

  return (
    <div className="max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12 relative z-20 -mt-10 sm:-mt-12">
      <div className="bg-[#FFFFFF] rounded-2xl border border-[#E2E8F0] shadow-[0_12px_32px_rgba(16,37,43,0.12)] p-2 sm:p-3">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-y sm:divide-y-0 md:divide-x md:rtl:divide-x-reverse divide-[#E2E8F0]">
          {shortcuts.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="flex items-center justify-center gap-3 p-4 min-h-[56px] text-[#10252B] hover:text-[#1262B8] hover:bg-[#F4F8FC] rounded-xl transition-colors duration-150 group text-center"
            >
              <div className="shrink-0 p-2 rounded-lg bg-[#F4F8FC] group-hover:bg-[#FFFFFF] border border-[#E2E8F0]/60 transition-colors">
                {item.icon}
              </div>
              <span className="text-xs sm:text-sm font-semibold leading-snug">
                {t(item.labelKey)}
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
