import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "DemeyIko — Рекрутинговое агентство",
  description:
    "DemeyIko — профессиональный подбор персонала для компаний, которые ценят время и результат. Executive Search, IT-рекрутинг, массовый подбор.",
  keywords: [
    "рекрутинг",
    "подбор персонала",
    "HR",
    "DemeyIko",
    "Executive Search",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" className={manrope.variable}>
      <body className="antialiased bg-white text-gray-900">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
