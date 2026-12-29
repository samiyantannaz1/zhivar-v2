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

  const isHome = pathname === "/";
  const hidden = isHome && !scrolled && !open;
  const big = isHome && !scrolled;
  const glass = scrolled || open;

  const fade = `transition-opacity duration-500 ${
    hidden ? "pointer-events-none opacity-0" : "opacity-100"
  }`;

  const link = (k: Key) => (
    <Link
      key={k}
      href={href(k)}
      tabIndex={hidden ? -1 : 0}
      className={`whitespace-nowrap text-[12px] uppercase tracking-[0.16em] transition-colors hover:text-tan rtl:tracking-normal ${
        pathname === href(k) ? "text-tan" : "text-ink"
      }`}
    >
      {t.nav[k]}
    </Link>
  );

  const leftItems = locale === "fa" ? RIGHT : LEFT;
  const rightItems = locale === "fa" ? LEFT : RIGHT;

  const languageButton = () => (
    <button
      type="button"
      onClick={toggle}
      tabIndex={hidden ? -1 : 0}
     className="flex shrink-0 items-center px-2.5 py-1 text-[12px] transition-colors"
    >
      <span
        className={
          locale === "fa" ? "font-semibold text-tan" : "text-ink/60"
        }
      >
        FA
      </span>

      <span className="mx-2 h-4 w-px bg-ink/40" />

      <span
        className={
          locale === "en" ? "font-semibold text-tan" : "text-ink/60"
        }
      >
        EN
      </span>
    </button>
  );

  return (
    <header
      dir="ltr"
      className={`fixed inset-x-0 top-0 z-50 px-[3vw] transition-all duration-500 ease-in-out ${
        glass
          ? "bg-[#E0D8D2]/45 py-5 shadow-[0_4px_24px_rgba(40,50,40,0.06)] backdrop-blur-2xl"
          : `bg-transparent backdrop-blur-none ${
              big ? "pb-16 pt-20 md:pb-20 md:pt-28" : "py-5"
            }`
      }`}
    >
      <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-0 md:gap-5">
        {/* Left side: desktop navigation / mobile language */}
        <div className="flex min-w-0 items-center justify-start">
          <nav
            dir={locale === "fa" ? "rtl" : "ltr"}
            aria-hidden={hidden}
            className={`hidden w-full items-center justify-around gap-5 md:flex ${fade}`}
          >
            {leftItems.map(link)}
          </nav>

          <div className={`md:hidden ${fade}`}>
            {languageButton()}
          </div>
        </div>

        {/* Center Logo */}
        <Link
          href="/"
          className="col-start-2 text-center font-display leading-none text-ink"
        >
          <span
            className={`block whitespace-nowrap tracking-[0.22em] transition-all duration-500 ${
              big
                ? "text-[48px] text-white md:text-[112px]"
                : "text-[32px] text-ink md:text-[38px]"
            }`}
          >
            JIVAR
          </span>

          <small
            className={`mt-2 block whitespace-nowrap tracking-[0.24em] transition-all duration-500 ${
              big
                ? "text-[12px] text-white md:text-[14px]"
                : "text-[10px] text-ink md:text-[11px]"
            }`}
          >
            LUXURY EVENT PLANNING
          </small>
        </Link>

        {/* Right side: desktop navigation / mobile menu */}
        <div
          className={`flex min-w-0 items-center justify-end gap-3 md:gap-5 ${fade}`}
        >
          <nav
            dir={locale === "fa" ? "rtl" : "ltr"}
            aria-hidden={hidden}
            className="hidden w-full flex-1 items-center justify-around gap-5 md:flex"
          >
            {rightItems.map(link)}
          </nav>

          <div className="hidden md:block">{languageButton()}</div>

          <button
            type="button"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            tabIndex={hidden ? -1 : 0}
            className="px-1 text-2xl leading-none text-ink md:hidden"
          >
            {open ? "×" : "≡"}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <nav className="mt-4 flex flex-col items-center gap-4 border-t border-ink/10 py-5 md:hidden">
          {[...LEFT, ...RIGHT].map(link)}
        </nav>
      )}
    </header>
  );
}