
"use client";

import Link from "next/link";
import { useLocale } from "./LocaleProvider";
import { WHATSAPP } from "@/lib/content";

const INSTAGRAM_URL = "https://www.instagram.com/";
const WHATSAPP_READY = /^\d{10,15}$/.test(WHATSAPP);

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="1.5">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="1.5">
      <path d="M20.2 11.8a8.2 8.2 0 0 1-12.1 7.1L3 20l1.2-4.9a8.2 8.2 0 1 1 16-3.3Z" />
      <path d="M8.5 8.2c.3-.6.6-.6.9-.6h.5c.2 0 .4.1.5.4l.8 1.9c.1.2.1.4-.1.6l-.6.8c-.2.2-.2.4 0 .6.7 1.2 1.7 2.1 2.9 2.7.2.1.4.1.6-.1l.8-1c.2-.2.4-.3.6-.2l1.8.9c.3.1.4.3.4.5 0 .3-.2 1.2-.8 1.7-.6.5-1.3.7-2.1.5-1.2-.3-2.7-1-4.2-2.4-1.2-1.1-2.1-2.5-2.4-3.5-.3-.9.1-1.8.4-2.3Z" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="1.5">
      <path d="M7 3h3l1.5 4-2 1.5a15 15 0 0 0 6 6l1.5-2 4 1.5v3c0 1.1-.9 2-2 2C10.2 19 5 13.8 5 7c0-2.2.8-4 2-4Z" />
    </svg>
  );
}

export default function Footer() {
  const { locale, t } = useLocale();
  const isFa = locale === "fa";

  const links = [
    { key: "home" as const, href: "/" },
    { key: "about" as const, href: "/about" },
    { key: "experiences" as const, href: "/experiences" },
    { key: "destinations" as const, href: "/destinations" },
    { key: "portfolio" as const, href: "/portfolio" },
    { key: "contact" as const, href: "/contact" },
  ];

  return (
    <footer
      dir={isFa ? "rtl" : "ltr"}
      className="bg-[#E0D8D2] pt-16 text-ink md:pt-20"
    >
      <div className="mx-auto max-w-[1400px]">

        <div className="grid grid-cols-1 items-center gap-12 text-center md:grid-cols-[1fr_auto_1fr] md:gap-8">

          {/* Navigation */}
          <div className="flex flex-col items-center gap-5 md:items-start">
            <h3 className="font-display text-xs tracking-[0.2em] text-tan">
              {isFa ? "EXPLORE" : "EXPLORE"}
            </h3>

            <div className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm text-ink/70 md:justify-start">
              {links.map((item) => (
                <Link
                  key={item.key}
                  href={item.href}
                  className="transition-colors duration-300 hover:text-tan"
                >
                  {t.nav[item.key]}
                </Link>
              ))}
            </div>
          </div>

          {/* Brand */}
          <Link href="/" className="order-first flex flex-col items-center md:order-none">
            <span className="font-display text-[42px] tracking-[0.22em] text-ink md:text-[50px]">
              ZHIVAR
            </span>

            <span className="mt-1 text-[9px] tracking-[0.32em] text-tan">
              LUXURY EVENT PLANNING
            </span>

            <span className="mt-5 text-sm text-ink/65">
              {isFa
                ? "خلق لحظه‌هایی برای ماندن"
                : "Creating moments to remember"}
            </span>
          </Link>

          {/* Contact */}
          <div className="flex flex-col items-center gap-5 md:items-end">
            <h3 className="font-display text-xs tracking-[0.2em] text-tan">
              {isFa ? "ارتباط با ما" : "GET IN TOUCH"}
            </h3>

            <div className="flex items-center gap-5 text-tan">
              <Link
                href="/contact"
                aria-label="Contact"
                className="transition-colors hover:text-ink"
              >
                <PhoneIcon />
              </Link>

              {WHATSAPP_READY && (
                <a
                  href={`https://wa.me/${WHATSAPP}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="transition-colors hover:text-ink"
                >
                  <WhatsAppIcon />
                </a>
              )}

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="transition-colors hover:text-ink"
              >
                <InstagramIcon />
              </a>
            </div>

            <Link
              href="/contact"
              className="text-sm text-ink/65 transition-colors hover:text-tan"
            >
              {isFa ? "درخواست مشاوره" : "Request a consultation"}
            </Link>
          </div>
        </div>

        {/* Divider */}
        <div className="my-12 h-px w-full bg-blush/60" />

        {/* Bottom */}
        <div className="flex flex-col items-center justify-between gap-3 text-center text-[11px] text-ink/50 md:flex-row">
          <p dir="ltr">
            © {new Date().getFullYear()} ZHIVAR. All Rights Reserved.
          </p>

          <p dir="ltr" className="tracking-wide">
            Designed by Tannaz Samiyan
          </p>
        </div>

      </div>
    </footer>
  );
}
