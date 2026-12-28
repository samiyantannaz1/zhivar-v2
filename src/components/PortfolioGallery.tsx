"use client";

import Button from "./Button";
import { useLocale } from "./LocaleProvider";
import Photo from "./Photo";

type Tone = 1 | 2 | 3 | 4 | 5;
const FIRST: Tone[] = [1, 2, 3, 4];
const LAST: Tone[] = [5, 2, 1, 3];
const cell = (tone: Tone, i: number) => (
  <div key={`${tone}-${i}`} className="aspect-[4/5]">
    <Photo tone={tone} className="h-full w-full" />
  </div>
);

/** Three rows of photos; the middle row holds the client quote in a frame. */
export default function PortfolioGallery() {
  const { t } = useLocale();
  return (
    <section>
      <div className="px-[6vw] pb-[6vh] pt-[14vh] text-center">
        <h2 className="font-display text-[clamp(26px,3.4vw,44px)] font-normal uppercase tracking-[0.2em] rtl:tracking-normal">{t.pt}</h2>
      </div>
      <div dir="ltr" className="grid grid-cols-2 gap-1.5 px-1.5 md:grid-cols-3">
        {FIRST.map(cell)}
        <div className="order-first col-span-2 flex items-center justify-center bg-taupe p-[8%] md:order-none md:col-span-1">
          <div className="border-2 border-blush px-[9%] py-[12%] text-center">
            <h3 className="mb-4 font-display text-[clamp(20px,2.4vw,32px)] font-normal uppercase tracking-[0.25em] text-tan rtl:tracking-normal">{t.qh}</h3>
            <p className="mb-4 text-[15px] leading-loose">{t.q}</p>
            <b className="text-[13px] font-medium uppercase tracking-[0.15em] rtl:tracking-normal">{t.qn}</b>
          </div>
        </div>
        {LAST.map(cell)}
      </div>
      <div className="px-[6vw] py-[10vh] text-center">
        <Button href="/portfolio">{t.pb} &gt;</Button>
      </div>
    </section>
  );
}
