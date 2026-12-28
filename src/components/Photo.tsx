
// import Image from "next/image";
// import Reveal from "./Reveal";
// import { asset } from "@/lib/asset";

// const TONES = [
//   "",
//   "from-[#d9c3a5] to-[#b99a73]",
//   "from-[#c9a9a0] to-[#8f6f68]",
//   "from-[#a9b3a0] to-[#6e7a66]",
//   "from-[#bba6c0] to-[#7d6a85]",
//   "from-[#e0cfa8] to-[#a8895a]",
// ];

// const HOME_IMAGES: Partial<Record<number, string>> = {
//   1: "/images/home/home-section-01.webp",
//   2: "/images/home/home-section-02.webp",
//   3: "/images/home/home-section-03.webp",
// };

// type Props = {
//   tone?: 1 | 2 | 3 | 4 | 5;
//   src?: string;
//   alt?: string;
//   className?: string;
// };

// export default function Photo({
//   tone = 1,
//   src,
//   alt = "Zhivar",
//  className = "h-screen min-h-screen w-full",
// }: Props) {
//   const imageSrc = src ?? HOME_IMAGES[tone];

//   return (
//     <Reveal>
//       <div
//         className={`relative overflow-hidden bg-gradient-to-br ${TONES[tone]} ${className}`}
//       >
//         {imageSrc ? (
//           <Image
//             src={asset(imageSrc)}
//             alt={alt}
//             fill
//             sizes="100vw"
//             className="object-cover"
//           />
//         ) : null}
//       </div>
//     </Reveal>
//   );
// }



import Image from "next/image";
import Reveal from "./Reveal";
import { asset } from "@/lib/asset";

const TONES = [
  "",
  "from-[#d9c3a5] to-[#b99a73]",
  "from-[#c9a9a0] to-[#8f6f68]",
  "from-[#a9b3a0] to-[#6e7a66]",
  "from-[#bba6c0] to-[#7d6a85]",
  "from-[#e0cfa8] to-[#a8895a]",
];

const HOME_IMAGES: Partial<Record<number, string>> = {
  1: "/images/home/home-section-01.webp",
  2: "/images/home/home-section-02.webp",
  3: "/images/home/home-section-03.webp",
};

type Props = {
  tone?: 1 | 2 | 3 | 4 | 5;
  src?: string;
  alt?: string;
  className?: string;
};

export default function Photo({
  tone = 1,
  src,
  alt = "Zhivar",
  className = "aspect-[16/9] w-full md:aspect-auto md:h-screen md:min-h-screen",
}: Props) {
  const imageSrc = src ?? HOME_IMAGES[tone];

  return (
    <Reveal>
      <div
        className={`relative overflow-hidden bg-gradient-to-br ${TONES[tone]} ${className}`}
      >
        {imageSrc ? (
          <Image
            src={asset(imageSrc)}
            alt={alt}
            fill
            sizes="100vw"
            className="h-full w-full object-cover"
          />
        ) : null}
      </div>
    </Reveal>
  );
}
