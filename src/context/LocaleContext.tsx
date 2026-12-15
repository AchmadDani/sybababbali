"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { Locale, TRANSLATIONS } from "@/data/translations";
import { DEFAULT_IDR_TO_USD_RATE, formatPrice } from "@/config/site";

const SESSION_RATE_KEY = "syabab_idr_to_usd_v2";
const SESSION_TTL_MS = 6 * 60 * 60 * 1000;

interface LocaleContextType {
  locale: Locale;
  dir: "rtl" | "ltr";
  idrToUsdRate: number;
  toggleLocale: () => void;
  setLocale: (locale: Locale) => void;
  t: (key: string) => string;
  formatCurrency: (priceSar: number, priceIdr: number) => string;
}

const LocaleContext = createContext<LocaleContextType | undefined>(undefined);

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("ar");
  const [idrToUsdRate, setIdrToUsdRate] = useState<number>(
    DEFAULT_IDR_TO_USD_RATE
  );

  const dir = locale === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
  }, [locale, dir]);

  useEffect(() => {
    let active = true;

    async function loadExchangeRate() {
      try {
        const cached = sessionStorage.getItem(SESSION_RATE_KEY);
        if (cached) {
          const parsed = JSON.parse(cached) as { rate?: number; ts?: number };
          if (
            typeof parsed.rate === "number" &&
            parsed.rate > 0 &&
            typeof parsed.ts === "number" &&
            Date.now() - parsed.ts < SESSION_TTL_MS
          ) {
            const cachedRate = parsed.rate;
            await Promise.resolve();
            if (active) setIdrToUsdRate(cachedRate);
            return;
          }
        }
      } catch {
        // Ignore storage access restrictions.
      }

      try {
        const res = await fetch("/api/exchange-rate");
        if (!res.ok) return;
        const data = (await res.json()) as { idrToUsd?: number };
        if (
          !active ||
          typeof data.idrToUsd !== "number" ||
          data.idrToUsd <= 0
        ) {
          return;
        }
        setIdrToUsdRate(data.idrToUsd);
        try {
          sessionStorage.setItem(
            SESSION_RATE_KEY,
            JSON.stringify({ rate: data.idrToUsd, ts: Date.now() })
          );
        } catch {
          // Ignore storage write errors.
        }
      } catch {
        // Keep fallback rate silently.
      }
    }

    void loadExchangeRate();

    return () => {
      active = false;
    };
  }, []);

  const toggleLocale = () => {
    setLocaleState((prev) =>
      prev === "ar" ? "en" : prev === "en" ? "id" : "ar"
    );
  };

  const setLocale = (newLocale: Locale) => {
    setLocaleState(newLocale);
  };

  const t = useCallback(
    (key: string): string => {
      return TRANSLATIONS[locale]?.[key] || key;
    },
    [locale]
  );

  const formatCurrency = useCallback(
    (priceSar: number, priceIdr: number): string => {
      return formatPrice(priceSar, priceIdr, locale, idrToUsdRate);
    },
    [locale, idrToUsdRate]
  );

  return (
    <LocaleContext.Provider
      value={{
        locale,
        dir,
        idrToUsdRate,
        toggleLocale,
        setLocale,
        t,
        formatCurrency,
      }}
    >
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) {
    throw new Error("useLocale must be used within a LocaleProvider");
  }
  return context;
}
