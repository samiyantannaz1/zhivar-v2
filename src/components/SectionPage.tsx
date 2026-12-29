
"use client";

import { SECTIONS, type Section } from "@/lib/content";
import AboutPage from "./AboutPage";
import Button from "./Button";
import DestinationsPage from "./DestinationsPage";
import { useLocale } from "./LocaleProvider";
import PageHead from "./PageHead";
import Photo from "./Photo";
import Reveal from "./Reveal";
import ServicesPage from "./ServicesPage";

// Keep compatibility with existing imports from SectionPage.
export { default as PageHead } from "./PageHead";

type Tone = 1 | 2 | 3 | 4 | 5;

export default function SectionPage({ id }: { id: Section }) {
  const { t, locale } = useLocale();

  if (id === "about") return <AboutPage />;
  if (id === "experiences") return <ServicesPage />;
  if (id === "destinations") return <DestinationsPage />;

  const s = t.sec[id];
  const index = SECTIONS.indexOf(id);
  const nextId = SECTIONS[index + 1];
  const nextHref = nextId ? `/${nextId}` : "/contact";
  const nextLabel = nextId ? t.nav[nextId] : t.nav.contact;

  return (
    <div>
      <PageHead
        label={`0${index + 1}`}
        title={s.title}
        text={s.text}
      />

      <Reveal slideUp>
        <div className="px-[6vw] pb-[8vh]">
          <Photo tone={((index % 5) + 1) as Tone} />
        </div>
      </Reveal>

      {id === "portfolio" ? (
        <div
          dir="ltr"
          className="grid grid-cols-2 gap-1.5 px-1.5 pb-[12vh] md:grid-cols-3"
        >
          {([1, 2, 3, 4, 5, 1] as Tone[]).map((tone, k) => (
            <Reveal key={k} slideUp delay={(k % 3) * 120}>
              <div className="aspect-[4/5]">
                <Photo tone={tone} className="h-full w-full" />
              </div>
            </Reveal>
          ))}
        </div>
      ) : (
        <section
          dir={locale === "fa" ? "rtl" : "ltr"}
          className="mx-auto grid max-w-[1200px] gap-8 px-[6vw] pb-[12vh] md:grid-cols-2"
        >
          {s.cards.map((card, i) => (
            <Reveal key={`${card.title}-${i}`} slideUp delay={(i % 2) * 120}>
              <article className="border-b border-blush/70 py-7">
                <p className="mb-4 text-xs tracking-[0.25em] text-tan rtl:tracking-normal">
                  {String(i + 1).padStart(2, "0")}
                </p>

                <h2 className="mb-4 font-display text-2xl font-normal">
                  {card.title}
                </h2>

                <p className="leading-loose text-ink/75">
                  {card.text}
                </p>
              </article>
            </Reveal>
          ))}
        </section>
      )}

      <Reveal slideUp>
        <div className="flex justify-center px-[6vw] pb-[12vh]">
          <Button href={nextHref}>
            {t.next} — {nextLabel}
          </Button>
        </div>
      </Reveal>
    </div>
  );
}
