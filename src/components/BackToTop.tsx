"use client";

import { useEffect, useState } from "react";

export default function BackToTop() {
  const [show, setShow] = useState<boolean>(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={`fixed bottom-5 left-5 z-40 grid h-12 w-12 place-items-center border-2 border-blush bg-cream/90 text-xl transition duration-500 hover:bg-blush ${show ? "opacity-100" : "pointer-events-none opacity-0"}`}
    >
      ↑
    </button>
  );
}
