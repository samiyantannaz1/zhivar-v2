import Link from "next/link";
import type { ReactNode } from "react";

/** Outlined button: on hover it fills with the same colour as its frame (no black). */
export const btnCls =
  "inline-block cursor-pointer border-2 border-blush bg-transparent px-11 py-5 text-sm uppercase tracking-[0.2em] text-ink transition-colors duration-300 hover:bg-blush rtl:tracking-normal";

export default function Button({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={`${btnCls} ${className}`}>
      {children}
    </Link>
  );
}
