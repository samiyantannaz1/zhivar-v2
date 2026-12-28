import Image from "next/image";
import Reveal from "./Reveal";

const TONES = [
  "",
  "from-[#d9c3a5] to-[#b99a73]",
  "from-[#c9a9a0] to-[#8f6f68]",
  "from-[#a9b3a0] to-[#6e7a66]",
  "from-[#bba6c0] to-[#7d6a85]",
  "from-[#e0cfa8] to-[#a8895a]",
];

type Props = { tone?: 1 | 2 | 3 | 4 | 5; src?: string; alt?: string; className?: string };

/** Placeholder gradient until `src` (a file in /public/images) is provided. */
export default function Photo({ tone = 1, src, alt = "Zhivar", className = "h-[70vh] min-h-[320px] w-full" }: Props) {
  return (
    <Reveal>
      <div className={`relative overflow-hidden bg-gradient-to-br ${TONES[tone]} ${className}`}>
        {src ? <Image src={src} alt={alt} fill sizes="100vw" className="object-cover" /> : null}
      </div>
    </Reveal>
  );
}
