"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { Locale, TRANSLATIONS } from "@/data/translations";
import { DEFAULT_IDR_TO_USD_RATE, formatPrice } from "@/config/site";

const SESSION_RATE_KEY = "syabab_exchange_rates_v3";
const SESSION_TTL_MS = 6 * 60 * 60 * 1000;

interface LocaleContextType {
  locale: Locale;
  dir: "rtl" | "ltr";
  idrToUsdRate: number;
  idrToSarRate: number | null;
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
  const [idrToSarRate, setIdrToSarRate] = useState<number | null>(null);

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
          const parsed = JSON.parse(cached) as {
            idrToUsd?: number;
            idrToSar?: number;
            ts?: number;
          };
          if (
            typeof parsed.idrToUsd === "number" &&
            parsed.idrToUsd > 0 &&
            typeof parsed.idrToSar === "number" &&
            parsed.idrToSar > 0 &&
            typeof parsed.ts === "number" &&
            Date.now() - parsed.ts < SESSION_TTL_MS
          ) {
            const cachedUsd = parsed.idrToUsd;
            const cachedSar = parsed.idrToSar;
            await Promise.resolve();
            if (active) {
              setIdrToUsdRate(cachedUsd);
              setIdrToSarRate(cachedSar);
            }
            return;
          }
        }
      } catch {
        // Ignore storage access restrictions.
      }

      try {
        const res = await fetch("/api/exchange-rate");
        if (!res.ok) return;
        const data = (await res.json()) as {
          idrToUsd?: number;
          idrToSar?: number | null;
        };
        if (!active) return;

        const validUsd =
          typeof data.idrToUsd === "number" && data.idrToUsd > 0
            ? data.idrToUsd
            : null;
        const validSar =
          typeof data.idrToSar === "number" && data.idrToSar > 0
            ? data.idrToSar
            : null;

        if (validUsd !== null) {
          setIdrToUsdRate(validUsd);
        }
        setIdrToSarRate(validSar);

        if (validUsd !== null && validSar !== null) {
          try {
            sessionStorage.setItem(
              SESSION_RATE_KEY,
              JSON.stringify({
                idrToUsd: validUsd,
                idrToSar: validSar,
                ts: Date.now(),
              })
            );
          } catch {
            // Ignore storage write errors.
          }
        }
      } catch {
        // Keep USD fallback rate and null SAR rate (uses static SAR prices).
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
      return formatPrice(priceSar, priceIdr, locale, idrToUsdRate, idrToSarRate);
    },
    [locale, idrToUsdRate, idrToSarRate]
  );

  return (
    <LocaleContext.Provider
      value={{
        locale,
        dir,
        idrToUsdRate,
        idrToSarRate,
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
