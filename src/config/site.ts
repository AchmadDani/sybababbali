export const SITE_CONFIG = {
  name: "SYABAB Bali Tour & Travel",
  whatsappNumber: "6287777807592",
  phoneDisplay: "+62 877-7780-7592",
  defaultLocale: "ar" as const,
  locales: ["ar", "en"] as const,
  navLinks: [
    { id: "hero", href: "#hero", labelKey: "nav_home" },
    { id: "cars", href: "#cars", labelKey: "nav_cars" },
    { id: "activities", href: "#activities", labelKey: "nav_activities" },
    { id: "tours", href: "#tours", labelKey: "nav_tours" },
    { id: "about", href: "#about", labelKey: "nav_about" },
    { id: "contact", href: "#contact", labelKey: "nav_contact" },
  ],
};

export function createWhatsAppUrl(
  serviceName: string,
  priceSar: number | string,
  locale: "ar" | "en" = "ar"
): string {
  const message =
    locale === "ar"
      ? `السلام عليكم، أود الاستفسار عن ${serviceName} بسعر ${priceSar} ريال سعودي. هل يمكن تزويدي بالتفاصيل؟`
      : `Hello, I would like to enquire about ${serviceName} at ${priceSar} SAR. Could you share the details?`;

  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function createGeneralWhatsAppUrl(locale: "ar" | "en" = "ar"): string {
  const message =
    locale === "ar"
      ? "السلام عليكم، أود الاستفسار عن خدمات SYABAB Bali Tour & Travel. هل يمكن تزويدي بالتفاصيل؟"
      : "Hello, I would like to enquire about SYABAB Bali Tour & Travel services. Could you share the details?";

  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function createTourWhatsAppUrl(
  areaName: string,
  locale: "ar" | "en" = "ar"
): string {
  const message =
    locale === "ar"
      ? `السلام عليكم، أود الاستفسار عن مسار ${areaName} في بالي وتنسيق السيارة المناسبة. هل يمكن تزويدي بالتفاصيل؟`
      : `Hello, I would like to enquire about the ${areaName} tour route in Bali and arrange a suitable car. Could you share the details?`;

  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
