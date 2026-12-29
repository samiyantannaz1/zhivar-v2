
"use client";

import Button from "./Button";
import { useLocale } from "./LocaleProvider";
import Photo from "./Photo";
import Reveal from "./Reveal";

type Tone = 1 | 2 | 3 | 4 | 5;

const SERVICE_IMAGES = [
  "/images/services/Weddings & Persian Ceremonies.webp",
  "/images/services/Private Events & Celebrations.webp",
  "/images/services/Corporate Events.webp",
  "/images/services/Event Design & Decor.webp",
  "/images/services/Catering & Hospitality .webp",
  "/images/services/Entertainment & Music.webp",
  "/images/services/Planning & Coordination.webp",
];

export default function ServicesPage() {
  const { t, locale } = useLocale();
  const dir = locale === "fa" ? "rtl" : "ltr";
  const groups = t.services.groups;

  const rows = Array.from(
    { length: Math.ceil(groups.length / 2) },
    (_, index) => groups.slice(index * 2, index * 2 + 2)
  );

  return (
    <div className="pt-40 text-ink">
      {/* Page separation */}
      <div className="mx-[6vw] border-t border-blush/50" />

      {/* Page heading */}
   <Reveal slideUp>
  <header className="px-[6vw] pb-[6vh] pt-10 text-center">
    <p className="mb-4 text-xs tracking-[0.3em] text-tan">
      SERVICES
    </p>

    <h1 className="mb-4 font-display text-[clamp(30px,3.5vw,46px)] font-normal">
      {t.services.title}
    </h1>

    <p className="mx-auto max-w-[620px] text-sm leading-8 text-ink/75">
      {t.services.text}
    </p>
  </header>
</Reveal>

      {/* Services */}
      <section className="mx-auto max-w-[1500px] px-[6vw] pb-[14vh]">
        <div className="space-y-14 md:space-y-16">
          {rows.map((row, rowIndex) => (
            <div
              key={rowIndex}
              dir="ltr"
              className="grid grid-cols-1 items-start gap-y-12 md:grid-cols-2 md:gap-y-0"
            >
              {row.map((group, columnIndex) => {
                const index = rowIndex * 2 + columnIndex;

                return (
                  <Reveal
                    key={group.en}
                    slideUp
                    delay={columnIndex * 120}
                  >
                    <article
                      className={`min-w-0 ${
                        columnIndex === 0
                          ? "md:pe-8"
                          : "md:border-s md:border-blush/50 md:ps-8"
                      }`}
                    >
                      <Photo
                        tone={((index % 5) + 1) as Tone}
                        src={SERVICE_IMAGES[index]}
                        alt={group.title}
                        className="aspect-[4/3] w-full overflow-hidden rounded-2xl"
                      />

                      <div dir={dir} className="pt-2">
                        <h2 className="mb-3 flex items-center gap-3 font-display text-[clamp(20px,2vw,27px)] font-normal leading-relaxed">
                          <span
                            aria-hidden="true"
                            className="shrink-0 text-tan"
                          >
                            ✦
                          </span>
                          {group.title}
                        </h2>

                        <p className="text-[14px] leading-8 text-ink/75">
                          {group.items.join(" · ")}
                        </p>
                      </div>
                    </article>
                  </Reveal>
                );
              })}

              {row.length === 1 && (
                <Reveal slideUp>
                  <article
                    dir={dir}
                    className="flex flex-col justify-center border-t border-blush/50 py-12 md:border-s md:border-t-0 md:ps-8"
                  >
                    <p className="mb-5 text-xs tracking-[0.25em] text-tan rtl:tracking-normal">
                      {locale === "fa" ? "ژیوار" : "JIVAR — LET’S BEGIN"}
                    </p>

                    <h2 className="mb-5 font-display text-[clamp(25px,2.8vw,36px)] font-normal leading-relaxed">
                      {t.about.ctaTitle}
                    </h2>

                    <p className="mb-8 max-w-md text-sm leading-8 text-ink/75">
                      {t.about.ctaText}
                    </p>

                    <Button href="/contact">
                      {t.cta} &gt;
                    </Button>
                  </article>
                </Reveal>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
