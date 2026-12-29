import type { Metadata, Viewport } from "next";
import { Mulish, Playfair_Display, Vazirmatn } from "next/font/google";
import type { ReactNode } from "react";
import BackToTop from "@/components/BackToTop";
import Footer from "@/components/Footer";
import { LocaleProvider } from "@/components/LocaleProvider";
import Navbar from "@/components/Navbar";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import PageTransition from "@/components/PageTransition";
import "./globals.css";


const display = Playfair_Display({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-display" });
const sans = Mulish({ subsets: ["latin"], variable: "--font-sans" });
const fa = Vazirmatn({ subsets: ["arabic", "latin"], variable: "--font-fa" });

export const metadata: Metadata = {
  title: "JIVAR — Luxury Wedding & Event Planning",
  description: "Luxury wedding and event planning in Iran, Turkiye and Northern Cyprus.",
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fa" dir="rtl" className={`${display.variable} ${sans.variable} ${fa.variable}`}>
      <body>
        <LocaleProvider>
          <Navbar />
          <PageTransition>{children}</PageTransition>
          <Footer />
          <WhatsAppFloat />
          <BackToTop />
        </LocaleProvider>
      </body>
    </html>
  );
}

