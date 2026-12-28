"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { DICT, type Dict, type Locale } from "@/lib/content";

type Ctx = { locale: Locale; t: Dict; toggle: () => void };
const LocaleContext = createContext<Ctx | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>("en");

  useEffect(() => {
    const saved = localStorage.getItem("zhivar-locale");
    if (saved === "fa" || saved === "en") setLocale(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "fa" ? "rtl" : "ltr";
    localStorage.setItem("zhivar-locale", locale);
  }, [locale]);

  const toggle = useCallback(() => setLocale((l) => (l === "fa" ? "en" : "fa")), []);
  const value = useMemo(() => ({ locale, t: DICT[locale], toggle }), [locale, toggle]);
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale(): Ctx {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale must be used inside LocaleProvider");
  return ctx;
}

