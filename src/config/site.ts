export type Locale = "ar" | "en" | "id";

export const DEFAULT_IDR_TO_USD_RATE = 1 / 18000;

export const SITE_CONFIG = {
  name: "SYABAB Bali Tour & Travel",
  whatsappNumber: "6281807771888",
  phoneDisplay: "+62 818-0777-1888",
  googleMapsUrl: "https://maps.app.goo.gl/BJD9LWdbRcNmQhT69?g_st=ic",
  officeAddress:
    "Perumahan Pondok Citra Residence, Jl. Gn. Sari / Jl. Pulau Galang, Pemogan - Denpasar Selatan, Bali",
  defaultLocale: "ar" as const,
  locales: ["ar", "en", "id"] as const,
  navLinks: [
    { id: "hero", href: "#hero", labelKey: "nav_home" },
    { id: "cars", href: "#cars", labelKey: "nav_cars" },
    { id: "activities", href: "#activities", labelKey: "nav_activities" },
    { id: "tours", href: "#tours", labelKey: "nav_tours" },
    { id: "about", href: "#about", labelKey: "nav_about" },
    { id: "contact", href: "#contact", labelKey: "nav_contact" },
  ],
};

export function formatIdr(amount: number): string {
  return `Rp ${amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")}`;
}

export function convertIdrToUsd(
  priceIdr: number,
  idrToUsdRate: number = DEFAULT_IDR_TO_USD_RATE
): number {
  return Math.max(1, Math.round(priceIdr * idrToUsdRate));
}

export function formatUsd(
  priceIdr: number,
  idrToUsdRate: number = DEFAULT_IDR_TO_USD_RATE
): string {
  return `$${convertIdrToUsd(priceIdr, idrToUsdRate)}`;
}

export function convertIdrToSar(
  priceIdr: number,
  idrToSarRate: number
): number {
  return Math.max(1, Math.round(priceIdr * idrToSarRate));
}

export function formatPrice(
  priceSar: number,
  priceIdr: number,
  locale: Locale,
  idrToUsdRate: number = DEFAULT_IDR_TO_USD_RATE,
  idrToSarRate?: number | null
): string {
  if (locale === "id") {
    return formatIdr(priceIdr);
  }
  if (locale === "en") {
    return formatUsd(priceIdr, idrToUsdRate);
  }
  if (typeof idrToSarRate === "number" && idrToSarRate > 0 && priceIdr > 0) {
    return `${convertIdrToSar(priceIdr, idrToSarRate)} ريال`;
  }
  return `${priceSar} ريال`;
}

export function createWhatsAppUrl(
  serviceName: string,
  priceSar: number | string,
  locale: Locale = "ar",
  priceIdr?: number,
  idrToUsdRate: number = DEFAULT_IDR_TO_USD_RATE,
  idrToSarRate?: number | null
): string {
  let message: string;
  if (locale === "ar") {
    const resolvedSar =
      priceIdr !== undefined &&
      priceIdr > 0 &&
      typeof idrToSarRate === "number" &&
      idrToSarRate > 0
        ? convertIdrToSar(priceIdr, idrToSarRate)
        : priceSar;
    message = `السلام عليكم، أود الاستفسار عن ${serviceName} بسعر ${resolvedSar} ريال سعودي. هل يمكن تزويدي بالتفاصيل؟`;
  } else if (locale === "id") {
    const formattedPrice =
      priceIdr !== undefined ? formatIdr(priceIdr) : `${priceSar} SAR`;
    message = `Halo, saya ingin bertanya tentang ${serviceName} dengan harga ${formattedPrice}. Boleh minta info detailnya?`;
  } else {
    const formattedPrice =
      priceIdr !== undefined
        ? `${formatUsd(priceIdr, idrToUsdRate)} USD`
        : `${priceSar} SAR`;
    message = `Hello, I would like to enquire about ${serviceName} at ${formattedPrice}. Could you share the details?`;
  }

  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function createGeneralWhatsAppUrl(locale: Locale = "ar"): string {
  const message =
    locale === "ar"
      ? "السلام عليكم، أود الاستفسار عن خدمات SYABAB Bali Tour & Travel. هل يمكن تزويدي بالتفاصيل؟"
      : locale === "id"
        ? "Halo, saya ingin bertanya tentang layanan SYABAB Bali Tour & Travel. Boleh minta info detailnya?"
        : "Hello, I would like to enquire about SYABAB Bali Tour & Travel services. Could you share the details?";

  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function createTourWhatsAppUrl(
  areaName: string,
  locale: Locale = "ar"
): string {
  const message =
    locale === "ar"
      ? `السلام عليكم، أود الاستفسار عن مسار ${areaName} في بالي وتنسيق السيارة المناسبة. هل يمكن تزويدي بالتفاصيل؟`
      : locale === "id"
        ? `Halo, saya ingin bertanya tentang rute ${areaName} di Bali dan rekomendasi mobil yang sesuai. Boleh minta info detailnya?`
        : `Hello, I would like to enquire about the ${areaName} tour route in Bali and arrange a suitable car. Could you share the details?`;

  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
