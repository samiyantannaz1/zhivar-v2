"use client";

import { SECTIONS } from "@/lib/content";
import Button from "./Button";
import IntroBand from "./IntroBand";
import { useLocale } from "./LocaleProvider";
import PortfolioGallery from "./PortfolioGallery";
import SplitSection from "./SplitSection";

export default function HomePage() {
  const { t } = useLocale();
  return (
    <>
      <section className="grid min-h-[78vh] place-items-center bg-taupe px-[6vw] py-[12vh] text-center">
        <div>
          <p className="mx-auto my-6 max-w-[620px]">{t.hero}</p>
          <Button href="/contact">{t.cta}</Button>
        </div>
      </section>
      <IntroBand />
      {SECTIONS.slice(0, 3).map((id, i) => (
        <SplitSection key={id} id={id} index={i} />
      ))}
      <PortfolioGallery />
    </>
  );
}
