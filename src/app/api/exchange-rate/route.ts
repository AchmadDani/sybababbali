import { cacheLife } from "next/cache";
import { DEFAULT_IDR_TO_USD_RATE } from "@/config/site";

interface ExchangeRatePayload {
  idrToUsd: number;
  idrToSar: number | null;
  source: "frankfurter" | "open-er-api" | "fallback";
  updatedAt: string;
}

async function fetchLiveExchangeRates(): Promise<ExchangeRatePayload> {
  "use cache";
  cacheLife("days");

  let idrToUsd: number | null = null;
  let idrToSar: number | null = null;
  let source: ExchangeRatePayload["source"] = "fallback";
  let updatedAt = new Date().toISOString().slice(0, 10);

  try {
    const res = await fetch(
      "https://api.frankfurter.dev/v1/latest?base=IDR&symbols=USD,SAR",
      { signal: AbortSignal.timeout(4000) }
    );
    if (res.ok) {
      const data = (await res.json()) as {
        rates?: { USD?: number; SAR?: number };
        date?: string;
      };
      if (typeof data.rates?.USD === "number" && data.rates.USD > 0) {
        idrToUsd = data.rates.USD;
        source = "frankfurter";
        updatedAt = data.date ?? updatedAt;
      }
      if (typeof data.rates?.SAR === "number" && data.rates.SAR > 0) {
        idrToSar = data.rates.SAR;
      }
    }
  } catch {
    // Fall through to secondary free provider.
  }

  if (idrToUsd === null || idrToSar === null) {
    try {
      const res = await fetch("https://open.er-api.com/v6/latest/IDR", {
        signal: AbortSignal.timeout(4000),
      });
      if (res.ok) {
        const data = (await res.json()) as {
          rates?: { USD?: number; SAR?: number };
          time_last_update_utc?: string;
        };
        if (
          idrToUsd === null &&
          typeof data.rates?.USD === "number" &&
          data.rates.USD > 0
        ) {
          idrToUsd = data.rates.USD;
          source = "open-er-api";
          updatedAt = data.time_last_update_utc ?? updatedAt;
        }
        if (
          idrToSar === null &&
          typeof data.rates?.SAR === "number" &&
          data.rates.SAR > 0
        ) {
          idrToSar = data.rates.SAR;
          if (source === "fallback") {
            source = "open-er-api";
            updatedAt = data.time_last_update_utc ?? updatedAt;
          }
        }
      }
    } catch {
      // Fall through to static safe fallback for USD and null for SAR.
    }
  }

  return {
    idrToUsd: idrToUsd ?? DEFAULT_IDR_TO_USD_RATE,
    idrToSar,
    source,
    updatedAt,
  };
}

export async function GET() {
  const payload = await fetchLiveExchangeRates();
  return Response.json(payload, {
    headers: {
      "Cache-Control": "public, s-maxage=43200, stale-while-revalidate=86400",
    },
  });
}
