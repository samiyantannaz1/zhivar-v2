
// "use client";

// import Image from "next/image";
// import { asset } from "@/lib/asset";
// import { useLocale } from "./LocaleProvider";

// const OFFSETS = ["0", "-0.6em", "0.6em", "-0.6em", "0.6em", "0"];

// function Side({ side, label }: { side: "left" | "right"; label: string }) {
//   const line = <i className="block h-[15vh] w-0.5 bg-blush" />;

//   return (
//     <div
//       className={`absolute inset-y-0 flex flex-col items-center justify-between py-[5vh] ${
//         side === "left" ? "left-[3vw]" : "right-[3vw]"
//       }`}
//     >
//       {line}
//       <b className="max-w-[36vw] text-center font-display text-[clamp(12px,1.8vw,24px)] font-normal uppercase tracking-[0.3em] rtl:tracking-normal">
//         {label}
//       </b>
//       {line}
//     </div>
//   );
// }

// export default function IntroBand() {
//   const { t } = useLocale();

//   return (
//     <>
//       <section className="bg-cream px-[6vw] pb-[8vh] pt-[9vh] text-center">
//         <h2 className="mx-auto mb-6 max-w-[1100px] font-display text-[clamp(22px,3.2vw,42px)] font-normal uppercase leading-snug text-tan">
//           {t.i1}
//         </h2>

//         <p className="mx-auto max-w-[800px] text-[15px] leading-[2.2] tracking-[0.2em] rtl:tracking-normal">
//           {t.i2}
//         </p>
//       </section>

//       {/* Home About Image */}
//       <div className="relative h-[55vw] min-h-[300px] max-h-[760px] w-full overflow-hidden">
//         <Image
//           src={asset("/images/home/.webp")}
//           alt="Zhivar luxury wedding and event planning"
//           fill
//           priority
//           sizes="100vw"
//           className="object-cover"
//         />
//       </div>

//       {/* Zhivar Decorative Section */}
//       <div dir="ltr" className="relative h-[75vh] min-h-[460px] overflow-hidden bg-rose">
//         <div
//           aria-hidden
//           className="absolute left-1/2 top-[5%] flex -translate-x-1/2 flex-col items-center font-display text-[clamp(60px,9vw,110px)] leading-[1.25] text-white/60"
//         >
//           {"ZHIVAR".split("").map((c, i) => (
//             <span key={i} style={{ transform: `translateX(${OFFSETS[i]})` }}>
//               {c}
//             </span>
//           ))}
//         </div>

//         <Side side="left" label={t.l1} />
//         <Side side="right" label={t.l2} />
//       </div>
//     </>
//   );
// }


"use client";

import Image from "next/image";
import { asset } from "@/lib/asset";
import { useLocale } from "./LocaleProvider";

const OFFSETS = ["0", "-0.6em", "0.6em", "-0.6em", "0.6em", "0"];

function Side({ side, label }: { side: "left" | "right"; label: string }) {
  const line = <i className="block h-[15vh] w-0.5 bg-blush" />;

  return (
    <div
      className={`absolute inset-y-0 flex flex-col items-center justify-between py-[5vh] ${
        side === "left" ? "left-[3vw]" : "right-[3vw]"
      }`}
    >
      {line}

      <b className="max-w-[36vw] text-center font-display text-[clamp(12px,1.8vw,24px)] font-normal uppercase tracking-[0.3em] rtl:tracking-normal">
        {label}
      </b>

      {line}
    </div>
  );
}

export default function IntroBand() {
  const { t } = useLocale();

  return (
    <>
      <section className="bg-cream px-[6vw] pb-[8vh] pt-[9vh] text-center">
        <h2 className="mx-auto mb-6 max-w-[1100px] font-display text-[clamp(22px,3.2vw,42px)] font-normal uppercase leading-snug text-tan">
          {t.i1}
        </h2>

        <p className="mx-auto max-w-[800px] text-[15px] leading-[2.2] tracking-[0.2em] rtl:tracking-normal">
          {t.i2}
        </p>
      </section>

      {/* Home About Image */}
      <div className="relative aspect-[16/9] w-full overflow-hidden md:aspect-auto md:h-[55vw] md:min-h-[300px] md:max-h-[760px]">
        <Image
          src={asset("/images/home/home-intro-banner.webp")}
          alt="Zhivar luxury wedding and event planning"
          fill
          priority
          sizes="100vw"
          className="object-contain md:object-cover"
        />
      </div>

      {/* Zhivar Decorative Section */}
      <div
        dir="ltr"
        className="relative h-[75vh] min-h-[460px] overflow-hidden bg-rose"
      >
        <div
          aria-hidden
          className="absolute left-1/2 top-[5%] flex -translate-x-1/2 flex-col items-center font-display text-[clamp(60px,9vw,110px)] leading-[1.25] text-white/60"
        >
          {"ZHIVAR".split("").map((c, i) => (
            <span key={i} style={{ transform: `translateX(${OFFSETS[i]})` }}>
              {c}
            </span>
          ))}
        </div>

        <Side side="left" label={t.l1} />
        <Side side="right" label={t.l2} />
      </div>
    </>
  );
}
