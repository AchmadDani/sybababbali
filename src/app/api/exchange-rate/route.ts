import { cacheLife } from "next/cache";
import { DEFAULT_IDR_TO_USD_RATE } from "@/config/site";

interface ExchangeRatePayload {
  idrToUsd: number;
  source: "frankfurter" | "open-er-api" | "fallback";
  updatedAt: string;
}

async function fetchLiveIdrToUsd(): Promise<ExchangeRatePayload> {
  "use cache";
  cacheLife("days");

  try {
    const res = await fetch(
      "https://api.frankfurter.dev/v1/latest?base=IDR&symbols=USD",
      { signal: AbortSignal.timeout(4000) }
    );
    if (res.ok) {
      const data = (await res.json()) as {
        rates?: { USD?: number };
        date?: string;
      };
      const usd = data.rates?.USD;
      if (typeof usd === "number" && usd > 0) {
        return {
          idrToUsd: usd,
          source: "frankfurter",
          updatedAt: data.date ?? new Date().toISOString().slice(0, 10),
        };
      }
    }
  } catch {
    // Fall through to secondary free provider.
  }

  try {
    const res = await fetch("https://open.er-api.com/v6/latest/IDR", {
      signal: AbortSignal.timeout(4000),
    });
    if (res.ok) {
      const data = (await res.json()) as {
        rates?: { USD?: number };
        time_last_update_utc?: string;
      };
      const usd = data.rates?.USD;
      if (typeof usd === "number" && usd > 0) {
        return {
          idrToUsd: usd,
          source: "open-er-api",
          updatedAt:
            data.time_last_update_utc ?? new Date().toISOString().slice(0, 10),
        };
      }
    }
  } catch {
    // Fall through to static safe fallback rate.
  }

  return {
    idrToUsd: DEFAULT_IDR_TO_USD_RATE,
    source: "fallback",
    updatedAt: new Date().toISOString().slice(0, 10),
  };
}

export async function GET() {
  const payload = await fetchLiveIdrToUsd();
  return Response.json(payload, {
    headers: {
      "Cache-Control": "public, s-maxage=43200, stale-while-revalidate=86400",
    },
  });
}
