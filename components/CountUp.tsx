"use client";

import { useEffect, useRef, useState } from "react";

// Angka yang menghitung naik saat pertama kali terlihat (dipakai di About).
export default function CountUp({ to, pad = 2, duration = 1800 }: { to: number; pad?: number; duration?: number }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let frame = 0;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const run = () => {
      if (reduce) {
        setValue(to);
        return;
      }
      const start = performance.now();
      const tick = (time: number) => {
        const progress = Math.min((time - start) / duration, 1);
        setValue(Math.round(to * (1 - Math.pow(1 - progress, 3))));
        if (progress < 1) frame = window.requestAnimationFrame(tick);
      };
      frame = window.requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect();
          run();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [to, duration]);

  return (
    <>
      <span ref={ref} aria-hidden="true">
        {String(value).padStart(pad, "0")}
      </span>
      <span className="sr-only">{to}</span>
    </>
  );
}
