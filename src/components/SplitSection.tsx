
"use client";

import type { Section } from "@/lib/content";
import Button from "./Button";
import { useLocale } from "./LocaleProvider";
import Photo from "./Photo";
import Reveal from "./Reveal";

type Tone = 1 | 2 | 3 | 4 | 5;

/** Numbered two-panel section. Odd indexes flip sides. */
export default function SplitSection({
  id,
  index,
}: {
  id: Section;
  index: number;
}) {
  const { t, locale } = useLocale();
  const s = t.sec[id];
  const flip = index % 2 === 1;

  const word =
    "font-display text-[clamp(20px,2.4vw,30px)] uppercase tracking-[0.3em] rtl:tracking-normal";

  return (
    <>
      <section dir="ltr" className="grid min-h-[82vh] md:grid-cols-2">
        <Reveal slideUp>
          <div
            className={`hidden h-full flex-col items-center justify-center bg-taupe px-[4vw] py-[8vh] text-center md:flex ${
              flip ? "md:order-2" : ""
            }`}
          >
            <span className="font-display text-[clamp(80px,11vw,160px)] leading-none tracking-[0.12em] text-accent">
              {`0${index + 1}`}
            </span>

            <i className="my-7 block h-0.5 w-36 bg-accent" />

            <span className={word}>{s.words[0]}</span>

            <i className="my-5 block h-24 w-0.5 bg-accent" />

            <span className={word}>{s.words[1]}</span>
          </div>
        </Reveal>

        <Reveal slideUp delay={150}>
          <div
            className="flex h-full flex-col justify-center bg-cream px-[5vw] py-[10vh] text-start"
            dir={locale === "fa" ? "rtl" : "ltr"}
          >
            <h2 className="mb-4 font-display text-[clamp(26px,3.4vw,44px)] font-normal uppercase leading-snug tracking-[0.2em] rtl:tracking-normal">
              {s.title}
            </h2>

            <div className="mb-8 flex items-center gap-3.5 text-[15px] uppercase tracking-[0.08em] text-accent rtl:tracking-normal">
              <span className="h-px w-12 bg-accent" />
              {t.sub}
            </div>

            <div className="mb-9 md:columns-2 md:gap-11">
              <p className="mb-5">{s.text}</p>
              <p>{t.p2}</p>
            </div>

            <Button href={`/${id}`} className="self-start">
              {t.more} &gt;
            </Button>
          </div>
        </Reveal>
      </section>

      <Reveal slideUp>
        <Photo tone={((index % 5) + 1) as Tone} />
      </Reveal>
    </>
  );
}
