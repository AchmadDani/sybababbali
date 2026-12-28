import type { Metadata } from "next";
import "./globals.css";
import { LocaleProvider } from "@/context/LocaleContext";

export const metadata: Metadata = {
  title: "SYABAB Bali Tour & Travel | تأجير سيارات وجولات سياحية في بالي",
  description:
    "خدمات تأجير سيارات خاصة بسائق ووقود شامل، وجولات المغامرات المائية والتجديف والدراجات في بالي بأسعار واضحة بالريال السعودي.",
  keywords: [
    "تأجير سيارات بالي",
    "سواق في بالي",
    "سياحة بالي",
    "BMW Rafting Bali",
    "Kuber ATV Bali",
    "Bali Car Rental SAR",
  ],
  icons: {
    icon: "/logo_icon_rounded.png",
    shortcut: "/logo_icon_rounded.png",
    apple: "/logo_icon_rounded.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className="scroll-smooth">
      <body className="min-h-screen flex flex-col bg-white text-[#10252B] antialiased">
        <LocaleProvider>{children}</LocaleProvider>
      </body>
    </html>
  );
}
