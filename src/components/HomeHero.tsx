
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { asset } from "@/lib/asset";
import Button from "./Button";
import { useLocale } from "./LocaleProvider";

const heroImages = [
  "/images/hero/slide-01.webp",
  "/images/hero/slide-02.webp",
  "/images/hero/slide-03.webp",
  "/images/hero/slide-04.webp",
  "/images/hero/slide-05.webp",
  "/images/hero/slide-06.webp",
  "/images/hero/slide-07.webp",
];

export default function HomeHero() {
  const { t } = useLocale();
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroImages.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative isolate grid h-screen min-h-[600px] w-full overflow-hidden bg-taupe px-[6vw] text-center">

      {/* Background Images */}
      {heroImages.map((src, index) => (
        <div
          key={src}
          className={`absolute inset-0 transition-opacity duration-[1500ms] ease-in-out ${
            activeSlide === index ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={asset(src)}
            alt={`Zhivar luxury events - ${index + 1}`}
            fill
            priority={index === 0}
            sizes="100vw"
            className="object-cover"
          />
        </div>
      ))}

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/35" />

      {/* Hero Content */}
      <div className="relative z-10 my-auto text-white">
       <p className="mx-auto my-6 max-w-[620px] leading-8 !text-white">
  {t.hero}
</p>
<Button
  href="/contact"
  className="px-7 py-3 text-xs !text-white hover:!text-ink sm:px-9 sm:py-4 sm:text-sm md:px-11 md:py-5"
>
  {t.cta}
</Button>

      </div>

      {/* Slider Indicators */}
      <div className="absolute bottom-7 left-1/2 z-20 flex -translate-x-1/2 items-center gap-3">
        {heroImages.map((_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => setActiveSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
            aria-current={activeSlide === index}
            className={`h-2 rounded-full transition-all duration-300 ${
              activeSlide === index
                ? "w-8 bg-white"
                : "w-2 bg-white/55 hover:bg-white"
            }`}
          />
        ))}
      </div>

    </section>
  );
}




// "use client";

// import { useEffect, useState } from "react";
// import Image from "next/image";
// import { asset } from "@/lib/asset";
// import Button from "./Button";
// import { useLocale } from "./LocaleProvider";

// const heroImages = [
//   "/images/hero/slide-01.webp",
//   "/images/hero/slide-02.webp",
//   "/images/hero/slide-03.webp",
//   "/images/hero/slide-04.webp",
//   "/images/hero/slide-05.webp",
//   "/images/hero/slide-06.webp",
//   "/images/hero/slide-07.webp",
// ];

// export default function HomeHero() {
//   const { t } = useLocale();
//   const [activeSlide, setActiveSlide] = useState(0);

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setActiveSlide((current) => (current + 1) % heroImages.length);
//     }, 5000);

//     return () => clearInterval(timer);
//   }, []);

//   return (
//     <section className="relative isolate grid aspect-[16/9] min-h-[260px] w-full overflow-hidden bg-taupe px-[4vw] text-center md:aspect-auto md:h-screen md:min-h-[600px] md:px-[6vw]">

//       {/* Background Images */}
//       {heroImages.map((src, index) => (
//         <div
//           key={src}
//           className={`absolute inset-0 transition-opacity duration-[1500ms] ease-in-out ${
//             activeSlide === index ? "opacity-100" : "opacity-0"
//           }`}
//         >
//           <Image
//             src={asset(src)}
//             alt={`Zhivar luxury events - ${index + 1}`}
//             fill
//             priority={index === 0}
//             sizes="100vw"
//             className="object-contain md:object-cover"
//           />
//         </div>
//       ))}

//       {/* Dark Overlay */}
//       <div className="absolute inset-0 bg-black/35" />

//       {/* Hero Content */}
//       <div className="relative z-10 my-auto text-white">
//         <p className="mx-auto my-6 max-w-[620px] text-sm leading-7 !text-white sm:text-base sm:leading-8">
//           {t.hero}
//         </p>

//         <Button href="/contact" className="text-white hover:text-ink">
//           {t.cta}
//         </Button>
//       </div>

//       {/* Slider Indicators */}
//       <div className="absolute bottom-3 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 md:bottom-7 md:gap-3">
//         {heroImages.map((_, index) => (
//           <button
//             key={index}
//             type="button"
//             onClick={() => setActiveSlide(index)}
//             aria-label={`Go to slide ${index + 1}`}
//             aria-current={activeSlide === index}
//             className={`h-2 rounded-full transition-all duration-300 ${
//               activeSlide === index
//                 ? "w-8 bg-white"
//                 : "w-2 bg-white/55 hover:bg-white"
//             }`}
//           />
//         ))}
//       </div>

//     </section>
//   );
// }
