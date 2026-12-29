// 
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useLocale } from "./LocaleProvider";

type Key =
  | "home"
  | "about"
  | "experiences"
  | "destinations"
  | "portfolio"
  | "contact";

const href = (k: Key): string => (k === "home" ? "/" : `/${k}`);

const LEFT: Key[] = ["home", "about", "experiences"];
const RIGHT: Key[] = ["destinations", "portfolio", "contact"];

export default function Navbar() {
  const { t, locale, toggle } = useLocale();
  const pathname = usePathname();

  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const link = (k: Key) => (
    <Link
      key={k}
      href={href(k)}
      className={`whitespace-nowrap text-[12px] uppercase tracking-[0.16em] transition-colors hover:text-tan rtl:tracking-normal ${
        pathname === href(k) ? "text-tan" : "text-ink"
      }`}
    >
      {t.nav[k]}
    </Link>
  );

  const leftItems = locale === "fa" ? RIGHT : LEFT;
  const rightItems = locale === "fa" ? LEFT : RIGHT;

  const languageButton = (
    <button
      type="button"
      onClick={toggle}
      className="flex shrink-0 items-center border border-blush px-2.5 py-1 text-[12px] transition-colors hover:bg-blush"
    >
      <span className={locale === "fa" ? "font-semibold text-tan" : "text-ink/60"}>
        FA
      </span>
      <span className="mx-2 h-4 w-px bg-ink/40" />
      <span className={locale === "en" ? "font-semibold text-tan" : "text-ink/60"}>
        EN
      </span>
    </button>
  );

return (
  <header
    dir="ltr"
    className={`fixed inset-x-0 top-0 z-50 bg-[#d1ddcf]/45 px-[3vw] backdrop-blur-2xl transition-all duration-300 ${
      scrolled
        ? "shadow-[0_4px_24px_rgba(40,50,40,0.06)]"
        : "shadow-none"
    }`}
  >
      {/* Desktop Navbar */}
      <div className="hidden min-h-[88px] grid-cols-[1fr_auto_1fr] items-center gap-5 md:grid">
        <nav
          dir={locale === "fa" ? "rtl" : "ltr"}
          className="flex items-center justify-around gap-5"
        >
          {leftItems.map(link)}
        </nav>

        {/* Center Logo */}
        <Link
          href="/"
          className="col-start-2 flex flex-col items-center justify-center py-2 text-center text-ink"
        >
          <span className="block whitespace-nowrap font-display text-[36px] leading-none tracking-[0.22em]">
            ZHIVAR
          </span>

          <small className="mt-1.5 block whitespace-nowrap font-display text-[9px] tracking-[0.24em]">
            LUXURY EVENT PLANNING
          </small>
        </Link>

        <div className="flex items-center justify-end gap-5">
          <nav
            dir={locale === "fa" ? "rtl" : "ltr"}
            className="flex flex-1 items-center justify-around gap-5"
          >
            {rightItems.map(link)}
          </nav>

          {languageButton}
        </div>
      </div>

      {/* Mobile Navbar */}
      <div className="relative flex h-[68px] items-center justify-end md:hidden">
        <Link
          href="/"
          className="absolute left-1/2 flex -translate-x-1/2 flex-col items-center text-ink"
        >
          <span className="whitespace-nowrap font-display text-[27px] leading-none tracking-[0.2em]">
            ZHIVAR
          </span>

          <small className="mt-1 whitespace-nowrap font-display text-[7px] tracking-[0.2em]">
            LUXURY EVENT PLANNING
          </small>
        </Link>

        <div className="relative z-10 flex items-center gap-2">
          {languageButton}

          <button
            type="button"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className="px-1 text-2xl leading-none text-ink"
          >
            {open ? "×" : "≡"}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <nav className="mt-2 flex flex-col items-center gap-4 border-t border-ink/10 py-5 md:hidden">
          {[...LEFT, ...RIGHT].map(link)}
        </nav>
      )}
    </header>
  );
}
