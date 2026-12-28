// "use client";

// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import { useEffect, useState } from "react";
// import { useLocale } from "./LocaleProvider";

// type Key =
//   | "home"
//   | "about"
//   | "experiences"
//   | "destinations"
//   | "portfolio"
//   | "contact";

// const href = (k: Key): string => (k === "home" ? "/" : `/${k}`);

// const LEFT: Key[] = ["home", "about", "experiences"];
// const RIGHT: Key[] = ["destinations", "portfolio", "contact"];

// export default function Navbar() {
//   const { t, locale, toggle } = useLocale();
//   const pathname = usePathname();

//   const [scrolled, setScrolled] = useState<boolean>(false);
//   const [open, setOpen] = useState<boolean>(false);

//   useEffect(() => {
//     const onScroll = () => setScrolled(window.scrollY > 40);

//     onScroll();
//     window.addEventListener("scroll", onScroll, { passive: true });

//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

//   useEffect(() => setOpen(false), [pathname]);

//   const isHome = pathname === "/";

//   // Only the logo is visible at the top of the home page.
//   const hidden = isHome && !scrolled && !open;

//   // Glass background: after scrolling, or while the mobile menu is open.
//   const glass = scrolled || open;

//   // Large logo only at the top of the home page.
//   const big = isHome && !scrolled;

//   const fade = `transition-opacity duration-500 ${
//     hidden ? "pointer-events-none opacity-0" : "opacity-100"
//   }`;

//   const link = (k: Key) => (
//     <Link
//       key={k}
//       href={href(k)}
//       tabIndex={hidden ? -1 : 0}
//       className={`whitespace-nowrap text-sm uppercase tracking-[0.2em] transition-colors hover:text-tan rtl:tracking-normal ${
//         pathname === href(k) ? "text-tan" : "text-ink"
//       }`}
//     >
//       {t.nav[k]}
//     </Link>
//   );

//   // Keep the original English layout, reverse the menu positions in Persian.
//   const leftItems = locale === "fa" ? RIGHT : LEFT;
//   const rightItems = locale === "fa" ? LEFT : RIGHT;

//   return (
//     <header
//       dir="ltr"
//       // `fixed` (not sticky) so the transparent header floats over the hero
//       // instead of pushing the page down, and the page scrolls under the glass.
//       className={`fixed inset-x-0 top-0 z-50 border-b px-[4vw] transition-all duration-500 ease-in-out ${
//         glass
//           ? "border-white/20 bg-cream/65 py-5 backdrop-blur-xl"
//           : `border-transparent bg-transparent backdrop-blur-none ${
//               big ? "pb-16 pt-20 md:pb-20 md:pt-28" : "py-5"
//             }`
//       }`}
//     >
//       <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
//         {/* Left menu */}
//         <nav
//           dir={locale === "fa" ? "rtl" : "ltr"}
//           aria-hidden={hidden}
//           className={`hidden w-full items-center justify-around gap-6 md:flex md:gap-10 ${fade}`}
//         >
//           {leftItems.map(link)}
//         </nav>

//         {/* Center logo */}
//         <Link
//           href="/"
//         className={`col-start-2 text-center font-display leading-none transition-colors duration-500 ${
//   big ? "text-white" : "text-ink"
// }`}
//         >
//           <span
//             className={`block tracking-[0.3em] transition-[font-size] duration-500 ${
//               big
//                 ? "text-[48px] md:text-[112px]"
//                 : "text-[32px] md:text-[38px]"
//             }`}
//           >
//             ZHIVAR
//           </span>

//           <small
//             className={`mt-2 block tracking-[0.3em] transition-[font-size] duration-500 ${
//               big ? "text-[12px] md:text-[14px]" : "text-[10px] md:text-[11px]"
//             }`}
//           >
//             LUXURY EVENT PLANNING
//           </small>
//         </Link>

//         {/* Right menu and controls */}
//         <div className={`flex items-center justify-end gap-4 ${fade}`}>
//           <nav
//             dir={locale === "fa" ? "rtl" : "ltr"}
//             aria-hidden={hidden}
//             className="hidden w-full items-center justify-around gap-6 md:flex md:gap-10"
//           >
//             {rightItems.map(link)}
//           </nav>

//           <button
//             type="button"
//             onClick={toggle}
//             tabIndex={hidden ? -1 : 0}
//             className="border border-blush px-3 py-1 text-[13px] transition-colors hover:bg-blush"
//           >
//             {locale === "fa" ? "EN" : "FA"}
//           </button>

//           <button
//             type="button"
//             aria-label="Menu"
//             aria-expanded={open}
//             onClick={() => setOpen((o) => !o)}
//             className="px-2 text-2xl md:hidden"
//           >
//             {open ? "×" : "≡"}
//           </button>
//         </div>
//       </div>

//       {/* Mobile menu */}
//       {open ? (
//         <nav className="mt-4 flex flex-col items-center gap-4 pb-3 md:hidden">
//           {[...LEFT, ...RIGHT].map(link)}
//         </nav>
//       ) : null}
//     </header>
//   );
// }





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

  const [scrolled, setScrolled] = useState<boolean>(false);
  const [open, setOpen] = useState<boolean>(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const isHome = pathname === "/";
  const hidden = isHome && !scrolled && !open;
  const glass = scrolled || open;
  const big = isHome && !scrolled;

  const fade = `transition-opacity duration-500 ${
    hidden ? "pointer-events-none opacity-0" : "opacity-100"
  }`;

  const link = (k: Key) => (
    <Link
      key={k}
      href={href(k)}
      tabIndex={hidden ? -1 : 0}
      className={`whitespace-nowrap text-sm uppercase tracking-[0.2em] transition-colors hover:text-tan rtl:tracking-normal ${
        pathname === href(k) ? "text-tan" : "text-ink"
      }`}
    >
      {t.nav[k]}
    </Link>
  );

  const leftItems = locale === "fa" ? RIGHT : LEFT;
  const rightItems = locale === "fa" ? LEFT : RIGHT;

  return (
    <header
      dir="ltr"
      className={`fixed inset-x-0 top-0 z-50 border-b px-[4vw] transition-all duration-500 ease-in-out ${
        glass
          ? "border-white/20 bg-cream/65 py-5 backdrop-blur-xl"
          : `border-transparent bg-transparent backdrop-blur-none ${
              big ? "pb-16 pt-20 md:pb-20 md:pt-28" : "py-5"
            }`
      }`}
    >
      {/* Desktop Navbar */}
      <div className="hidden grid-cols-[1fr_auto_1fr] items-center gap-3 md:grid">
        <nav
          dir={locale === "fa" ? "rtl" : "ltr"}
          aria-hidden={hidden}
          className={`flex w-full items-center justify-around gap-6 md:gap-10 ${fade}`}
        >
          {leftItems.map(link)}
        </nav>

        <Link
          href="/"
          className={`col-start-2 text-center font-display leading-none transition-colors duration-500 ${
            big ? "text-white" : "text-ink"
          }`}
        >
          <span
            className={`block tracking-[0.3em] transition-[font-size] duration-500 ${
              big ? "text-[112px]" : "text-[38px]"
            }`}
          >
            ZHIVAR
          </span>

          <small
            className={`mt-2 block tracking-[0.3em] transition-[font-size] duration-500 ${
              big ? "text-[14px]" : "text-[11px]"
            }`}
          >
            LUXURY EVENT PLANNING
          </small>
        </Link>

        <div className={`flex items-center justify-end gap-4 ${fade}`}>
          <nav
            dir={locale === "fa" ? "rtl" : "ltr"}
            aria-hidden={hidden}
            className="flex w-full items-center justify-around gap-6 md:gap-10"
          >
            {rightItems.map(link)}
          </nav>

      <button
  type="button"
  onClick={toggle}
  tabIndex={hidden ? -1 : 0}
  className="flex items-center border border-blush px-3 py-1 text-[13px] transition-colors hover:bg-blush"
>
  <span className={locale === "fa" ? "font-semibold text-tan" : "text-ink/60"}>
    FA
  </span>

  <span className="mx-2 h-4 w-px bg-ink/40" />

  <span className={locale === "en" ? "font-semibold text-tan" : "text-ink/60"}>
    EN
  </span>
</button>
        </div>
      </div>

      {/* Mobile Navbar */}
      <div
  className={`relative flex h-10 items-center justify-end md:hidden ${
    big ? "translate-y-15" : ""
  }`}
>
        <Link
          href="/"
          className={`absolute left-1/2 -translate-x-1/2 text-center font-display leading-none transition-colors duration-500 ${
            big ? "text-white" : "text-ink"
          }`}
        >
          <span
            className={`block whitespace-nowrap tracking-[0.25em] transition-[font-size] duration-500 ${
           big ? "text-[48px]" : "text-[25px]"
            }`}
          >
            ZHIVAR
          </span>

          <small
            className={`mt-1 block whitespace-nowrap tracking-[0.2em] transition-[font-size] duration-500 ${
              big ? "text-[9px]" : "text-[7px]"
           }`}
          >
            LUXURY EVENT PLANNING
          </small>
        </Link>

        <div className={`relative z-10 flex items-center gap-3 ${fade}`}>
          <button
            type="button"
            onClick={toggle}
            tabIndex={hidden ? -1 : 0}
            className="border border-blush px-2 py-1 text-xs transition-colors hover:bg-blush"
          >
           <span className={locale === "fa" ? "font-semibold text-tan" : "text-ink/60"}>
  FA
</span>

<span className="mx-2 h-4 w-px bg-ink/40" />

<span className={locale === "en" ? "font-semibold text-tan" : "text-ink/60"}>
  EN
</span>
          </button>

          <button
            type="button"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className="px-1 text-2xl leading-none"
          >
            {open ? "×" : "≡"}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open ? (
        <nav className="mt-5 flex flex-col items-center gap-4 pb-3 md:hidden">
          {[...LEFT, ...RIGHT].map(link)}
        </nav>
      ) : null}
    </header>
  );
}
