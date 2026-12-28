

// "use client";

// import Image from "next/image";
// import Button from "./Button";
// import { useLocale } from "./LocaleProvider";
// import { asset } from "@/lib/asset";


// const photos = {
//   a: {
//     src: "/images/home/home-gallery-01.webp",
//     alt: "Zhivar wedding gallery 1",
//   },
//   b: {
//     src: "/images/home/home-gallery-02.webp",
//     alt: "Zhivar wedding gallery 2",
//   },

//   c: {
//     src: "/images/home/home-gallery-03.webp",
//     alt: "Zhivar wedding gallery 3",
//   },
//   d: {
//     src: "/images/home/home-gallery-04.webp",
//     alt: "Zhivar wedding gallery 4",
//   },
//   e: {
//     src: "/images/home/home-gallery-05.webp",
//     alt: "Zhivar wedding gallery 5",
//   },
//   f: {
//     src: "/images/home/home-gallery-06.webp",
//     alt: "Zhivar wedding gallery 6",
//   },
// };


// const place = {
//   a: "col-start-1 row-start-1 row-span-2 md:row-span-3",
//   c: "col-start-2 row-start-1 row-span-2 md:row-span-3",
//   q: "col-span-2 col-start-1 row-start-3 row-span-2 md:col-span-1 md:col-start-2 md:row-start-4",
//   b: "col-start-1 row-start-5 row-span-3 md:row-start-4 md:row-span-5",
//   e: "col-start-2 row-start-5 row-span-3 md:col-start-3 md:row-start-1 md:row-span-5",
//   d: "col-start-1 row-start-8 row-span-2 md:col-start-2 md:row-start-6 md:row-span-3",
//   f: "col-start-2 row-start-8 row-span-2 md:col-start-3 md:row-start-6 md:row-span-3",
// } as const;

// function Photo({ k }: { k: keyof typeof photos }) {
//   const p = photos[k];

//   return (
//     <div
//       className={`group relative overflow-hidden bg-[#e9e2dc] ${place[k]}`}
//     >
//       <Image
//         src={asset(p.src)}
//         alt={p.alt}
//         fill
//         sizes="(max-width: 768px) 50vw, 33vw"
//         className="object-cover transition-transform duration-700 group-hover:scale-105"
//       />
//     </div>
//   );
// }

// export default function PortfolioGallery() {
//   const { t, locale } = useLocale();
//   const isFa = locale === "fa";

//   return (
//     <section
//       id="stories"
//       dir={isFa ? "rtl" : "ltr"}
//       className="bg-[#fdfcfb] px-[6vw] py-[clamp(3.5rem,8vw,7rem)]"
//     >
//       <div className="mx-auto max-w-[1450px]">
//         <h2
//           className={`mb-[clamp(2.5rem,5vw,4.5rem)] text-center text-[clamp(1.6rem,3vw,2.2rem)] font-normal ${
//             isFa ? "" : "uppercase tracking-[0.3em]"
//           }`}
//         >
//           {isFa ? "روایت‌هایی که خلق کرده‌ایم" : "Stories we’ve told"}
//         </h2>

//         <div className="grid auto-rows-[clamp(80px,22vw,130px)] grid-cols-2 md:auto-rows-[clamp(70px,8vw,120px)] md:grid-cols-3">
//           <Photo k="a" />
//           <Photo k="b" />
//           <Photo k="c" />

//           <div
//             className={`flex flex-col items-center justify-center bg-[#ece6e1] px-[clamp(1rem,3vw,3rem)] py-6 text-center ${place.q}`}
//           >
//             <h3
//               className={`mb-3 border-b border-[#c9a38f] pb-3 text-[clamp(1rem,1.8vw,1.5rem)] font-normal ${
//                 isFa ? "" : "uppercase tracking-[0.25em]"
//               }`}
//             >
//               {isFa ? "نگاهی به دنیای ما" : "Our Philosophy"}
//             </h3>

//             <p className="mb-3 text-[clamp(.85rem,1.5vw,1.2rem)] italic leading-relaxed text-[#76675b]">
//               {isFa
//                 ? "هر مراسم، روایتی منحصربه‌فرد است؛ ما با دقت به جزئیات، لحظاتی ماندگار و تجربه‌ای متفاوت خلق می‌کنیم."
//                 : "Every celebration tells a unique story. Through thoughtful details and creative vision, we create meaningful moments that last."}
//             </p>
//           </div>

//           <Photo k="d" />
//           <Photo k="e" />
//           <Photo k="f" />
//         </div>

//         <div className="mt-[clamp(2.5rem,5vw,4rem)] text-center">
//           <Button href="/portfolio">
//             {isFa ? "مشاهده نمونه‌کارها" : "Our Portfolio"}
//           </Button>
//         </div>
//       </div>
//     </section>
//   );
// }


"use client";

import Image from "next/image";
import Button from "./Button";
import { useLocale } from "./LocaleProvider";
import { asset } from "@/lib/asset";

const photos = {
  a: {
    src: "/images/home/home-gallery-01.webp",
    alt: "Zhivar wedding gallery 1",
  },
  b: {
    src: "/images/home/home-gallery-02.webp",
    alt: "Zhivar wedding gallery 2",
  },
  c: {
    src: "/images/home/home-gallery-03.webp",
    alt: "Zhivar wedding gallery 3",
  },
  d: {
    src: "/images/home/home-gallery-04.webp",
    alt: "Zhivar wedding gallery 4",
  },
  e: {
    src: "/images/home/home-gallery-05.webp",
    alt: "Zhivar wedding gallery 5",
  },
  f: {
    src: "/images/home/home-gallery-06.webp",
    alt: "Zhivar wedding gallery 6",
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

function Photo({ k }: { k: keyof typeof photos }) {
  const p = photos[k];

  return (
    <div
      className={`group relative aspect-[16/9] w-full overflow-hidden bg-[#e9e2dc] md:aspect-auto md:h-full md:min-h-0 ${place[k]}`}
    >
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
  const { t, locale } = useLocale();
  const isFa = locale === "fa";

  return (
    <section
      id="stories"
      dir={isFa ? "rtl" : "ltr"}
      className="bg-[#fdfcfb] px-[6vw] py-[clamp(3.5rem,8vw,7rem)]"
    >
      <div className="mx-auto max-w-[1450px]">
        <h2
          className={`mb-[clamp(2.5rem,5vw,4.5rem)] text-center text-[clamp(1.6rem,3vw,2.2rem)] font-normal ${
            isFa ? "" : "uppercase tracking-[0.3em]"
          }`}
        >
          {isFa ? "روایت‌هایی که خلق کرده‌ایم" : "Stories we’ve told"}
        </h2>

        <div className="-mx-[6vw] grid grid-cols-1 gap-0 md:mx-0 md:auto-rows-[clamp(70px,8vw,120px)] md:grid-cols-3">
          <Photo k="a" />
          <Photo k="b" />
          <Photo k="c" />

          <div
            className={`flex flex-col items-center justify-center bg-[#ece6e1] px-[clamp(1.5rem,4vw,3rem)] py-10 text-center md:py-6 ${place.q}`}
          >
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

          <Photo k="d" />
          <Photo k="e" />
          <Photo k="f" />
        </div>

        <div className="mt-[clamp(2.5rem,5vw,4rem)] text-center">
          <Button href="/portfolio">
            {isFa ? "مشاهده نمونه‌کارها" : "Our Portfolio"}
          </Button>
        </div>
      </div>
    </section>
  );
}
