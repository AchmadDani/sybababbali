"use client";

import React from "react";
import { useLocale } from "@/context/LocaleContext";
import { BENEFITS_DATA } from "@/data/benefits";

export function BenefitRow() {
  const { t } = useLocale();

  const getIcon = (name: string) => {
    switch (name) {
      case "fuel":
        return (
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.75"
            d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
          />
        );
      case "users":
        return (
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.75"
            d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
          />
        );
      case "whatsapp":
        return (
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.75"
            d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
          />
        );
      case "car":
      default:
        return (
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.75"
            d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10M13 8h4.5a1 1 0 01.8.4l3.7 4.6M13 16h6"
          />
        );
    }
  };

  return (
    <section className="py-16 lg:py-24 bg-[#FFFFFF]">
      <div className="max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {BENEFITS_DATA.map((benefit) => (
            <div
              key={benefit.id}
              className="flex flex-col items-start p-6 rounded-2xl bg-[#F4F8FC] border border-[#E2E8F0] transition-transform duration-150"
            >
              <div className="w-12 h-12 rounded-full bg-[#FFFFFF] border border-[#E2E8F0] flex items-center justify-center text-[#1262B8] mb-5 shadow-xs shrink-0">
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  {getIcon(benefit.iconName)}
                </svg>
              </div>

              <h3 className="text-lg font-bold text-[#10252B] mb-2 leading-snug">
                {t(benefit.titleKey)}
              </h3>
              <p className="text-sm text-[#64748B] font-normal leading-relaxed">
                {t(benefit.descriptionKey)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
