
"use client";

import Image from "next/image";
import Button from "./Button";
import { useLocale } from "./LocaleProvider";
import { asset } from "@/lib/asset";
import Reveal from "./Reveal";

const photos = {
  a: {
    src: "/images/home/home-gallery-01.webp",
    alt: "Jivar wedding gallery 1",
  },
  b: {
    src: "/images/home/home-gallery-02.webp",
    alt: "Jivar wedding gallery 2",
  },
  c: {
    src: "/images/home/home-gallery-03.webp",
    alt: "Jivar wedding gallery 3",
  },
  d: {
    src: "/images/home/home-gallery-04.webp",
    alt: "Jivar wedding gallery 4",
  },
  e: {
    src: "/images/home/home-gallery-05.webp",
    alt: "Jivar wedding gallery 5",
  },
  f: {
    src: "/images/home/home-gallery-06.webp",
    alt: "Jivar wedding gallery 6",
  },
};

const place = {
  a: "md:col-start-1 md:row-start-1 md:row-span-3",
  b: "md:col-start-1 md:row-start-4 md:row-span-5",
  c: "md:col-start-2 md:row-start-1 md:row-span-3",
  q: "md:col-start-2 md:row-start-4 md:row-span-2",
  d: "md:col-start-2 md:row-start-6 md:row-span-3",
  e: "md:col-start-3 md:row-start-1 md:row-span-5",
  f: "md:col-start-3 md:row-start-6 md:row-span-3",
} as const;

function Photo({
  k,
}: {
  k: keyof typeof photos;
}) {
  const p = photos[k];

  return (
    <div className="group relative h-full min-h-0 w-full aspect-[16/9] overflow-hidden bg-[#e9e2dc] md:aspect-auto">
      <Image
        src={asset(p.src)}
        alt={p.alt}
        fill
        sizes="(max-width: 767px) 100vw, 33vw"
        className="object-cover transition-transform duration-700 md:group-hover:scale-105"
      />
    </div>
  );
}

export default function PortfolioGallery() {
  const { locale } = useLocale();
  const isFa = locale === "fa";

  return (
    <section
      id="stories"
      dir={isFa ? "rtl" : "ltr"}
      className="bg-[#fdfcfb] px-[6vw] py-[clamp(3.5rem,8vw,7rem)]"
    >
      <div className="mx-auto max-w-[1450px]">
        <Reveal slideUp>
          <h2
            className={`mb-[clamp(2.5rem,5vw,4.5rem)] text-center text-[clamp(1.6rem,3vw,2.2rem)] font-normal ${
              isFa ? "" : "uppercase tracking-[0.3em]"
            }`}
          >
            {isFa ? "روایت‌هایی که خلق کرده‌ایم" : "Stories we’ve told"}
          </h2>
        </Reveal>

        <div className="-mx-[6vw] grid grid-cols-1 gap-0 md:mx-0 md:auto-rows-[clamp(70px,8vw,120px)] md:grid-cols-3">
          {/* Photo A */}
          <div className={place.a}>
            <Reveal slideUp>
              <Photo k="a" />
            </Reveal>
          </div>

          {/* Photo B */}
          <div className={place.b}>
            <Reveal slideUp delay={100}>
              <Photo k="b" />
            </Reveal>
          </div>

          {/* Photo C */}
          <div className={place.c}>
            <Reveal slideUp delay={200}>
              <Photo k="c" />
            </Reveal>
          </div>

          {/* Philosophy */}
          <div className={place.q}>
            <Reveal slideUp delay={100}>
              <div className="flex h-full flex-col items-center justify-center bg-[#ece6e1] px-[clamp(1.5rem,4vw,3rem)] py-10 text-center md:py-6">
                <h3
                  className={`mb-3 border-b border-[#c9a38f] pb-3 text-[clamp(1rem,1.8vw,1.5rem)] font-normal ${
                    isFa ? "" : "uppercase tracking-[0.25em]"
                  }`}
                >
                  {isFa ? "نگاهی به دنیای ما" : "Our Philosophy"}
                </h3>

                <p className="max-w-[550px] text-[clamp(.85rem,1.5vw,1.2rem)] italic leading-relaxed text-[#76675b]">
                  {isFa
                    ? "هر مراسم، روایتی منحصربه‌فرد است؛ ما با دقت به جزئیات، لحظاتی ماندگار و تجربه‌ای متفاوت خلق می‌کنیم."
                    : "Every celebration tells a unique story. Through thoughtful details and creative vision, we create meaningful moments that last."}
                </p>
              </div>
            </Reveal>
          </div>

          {/* Photo D */}
          <div className={place.d}>
            <Reveal slideUp delay={150}>
              <Photo k="d" />
            </Reveal>
          </div>

          {/* Photo E */}
          <div className={place.e}>
            <Reveal slideUp delay={250}>
              <Photo k="e" />
            </Reveal>
          </div>

          {/* Photo F */}
          <div className={place.f}>
            <Reveal slideUp delay={350}>
              <Photo k="f" />
            </Reveal>
          </div>
        </div>

        <Reveal slideUp>
          <div className="mt-[clamp(2.5rem,5vw,4rem)] text-center">
            <Button href="/portfolio">
              {isFa ? "مشاهده نمونه‌کارها" : "Our Portfolio"}
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
