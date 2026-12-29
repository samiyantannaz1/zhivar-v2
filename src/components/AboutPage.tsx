
"use client";

import type { ReactNode } from "react";
import Button from "./Button";
import { useLocale } from "./LocaleProvider";
import PageHead from "./PageHead";
import Photo from "./Photo";
import Reveal from "./Reveal";

type Tone = 1 | 2 | 3 | 4 | 5;

const h2 =
  "mb-6 font-display text-[clamp(24px,3.2vw,42px)] font-normal uppercase leading-snug tracking-[0.2em] rtl:tracking-normal";

/** Alternating text and image layout */
function Row({
  flip = false,
  tone,
  dir,
  children,
}: {
  flip?: boolean;
  tone: Tone;
  dir: "rtl" | "ltr";
  children: ReactNode;
}) {
  return (
    <Reveal slideUp>
      <section dir="ltr" className="grid min-h-[70vh] md:grid-cols-2">
        <div
          dir={dir}
          className={`flex flex-col justify-center bg-cream px-[5vw] py-[10vh] ${
            flip ? "md:order-2" : ""
          }`}
        >
          {children}
        </div>

        <div className={flip ? "md:order-1" : ""}>
          <Photo tone={tone} className="h-full min-h-[50vh] w-full" />
        </div>
      </section>
    </Reveal>
  );
}

export default function AboutPage() {
  const { t, locale } = useLocale();
  const a = t.about;
  const dir = locale === "fa" ? "rtl" : "ltr";

  return (
    <>
      <PageHead label="01" title={a.title} text={a.tagline} />

      <Reveal slideUp>
        <Photo tone={1} />
      </Reveal>

      {/* Brand Story */}
      <Row tone={2} dir={dir}>
        <div className="mb-8">
          <span className="block font-display text-[clamp(44px,6vw,80px)] leading-none text-accent">
            {a.meaning}
          </span>

          <span className="mt-2 block text-[13px] uppercase tracking-[0.3em] text-tan rtl:tracking-normal">
            {a.meaningSub}
          </span>
        </div>

        <h2 className={h2}>{a.storyTitle}</h2>

        {a.storyText.map((paragraph, index) => (
          <p key={index} className="mb-5 max-w-[520px] leading-8">
            {paragraph}
          </p>
        ))}
      </Row>

      {/* Brand Philosophy */}
      <Row flip tone={3} dir={dir}>
        <h2 className={`${h2} text-tan`}>{a.quote}</h2>

        <p className="max-w-[520px] leading-8">
          {a.quoteSub}
        </p>
      </Row>

      {/* Our Approach */}
      <section className="bg-gradient-to-br from-[#e8c9b4] via-taupe to-[#c9a9a0] px-[6vw] py-[12vh]">
        <Reveal slideUp>
          <h2 className={`${h2} text-center`}>
            {a.stepsTitle}
          </h2>
        </Reveal>

        <div
          dir={dir}
          className="mx-auto mt-10 grid max-w-[1300px] gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {a.steps.map((step, index) => (
            <Reveal key={step.title} slideUp delay={index * 150}>
              <div className="flex h-[280px] flex-col justify-between rounded-xl border border-white/50 bg-white/30 p-6 shadow-[0_10px_30px_rgba(58,51,48,0.12)] backdrop-blur-xl">
                <div className="flex items-start justify-between">
                  <span className="font-display text-3xl text-ink/80">
                    {`0${index + 1}`}
                  </span>

                  <span className="font-display text-[11px] tracking-[0.3em]">
                    JIVAR
                  </span>
                </div>

                <div>
                  <h3 className="mb-2 font-display text-xl leading-relaxed">
                    {step.title}
                  </h3>

                  <p className="text-sm leading-relaxed">
                    {step.text}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="px-[6vw] py-[14vh] text-center">
        <Reveal slideUp>
          <h2 className={h2}>{a.ctaTitle}</h2>

          <p className="mb-10">{a.ctaText}</p>

          <Button href="/contact">
            {t.cta} &gt;
          </Button>
        </Reveal>
      </section>
    </>
  );
}
