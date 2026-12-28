
"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  delay?: number;
  slideUp?: boolean;
};

export default function Reveal({
  children,
  className = "h-full w-full",
  delay = 0,
  slideUp = false,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 },
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: visible ? `${delay}ms` : "0ms" }}
      className={`transition-all duration-[1000ms] ease-out motion-reduce:transition-none ${
        visible
          ? "translate-y-0 opacity-100"
          : `${slideUp ? "translate-y-12" : "translate-y-0"} opacity-0`
      } ${className}`}
    >
      {children}
    </div>
  );
}
