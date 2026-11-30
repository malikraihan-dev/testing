"use client";

import { useEffect, useRef } from "react";

// Garis progres baca di paling atas layar.
export default function ScrollProgress() {
  const barRef = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef<number | null>(null);

  useEffect(() => {
    const update = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollHeight > 0 ? scrollTop / scrollHeight : 0;
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${Math.min(Math.max(progress, 0), 1)})`;
      }
      frameRef.current = null;
    };
    const onScroll = () => {
      if (frameRef.current === null) frameRef.current = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", update);
      if (frameRef.current !== null) window.cancelAnimationFrame(frameRef.current);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      style={{ position: "fixed", top: 0, left: 0, width: "100%", height: "2px", zIndex: 70, pointerEvents: "none" }}
    >
      <div
        ref={barRef}
        style={{
          width: "100%",
          height: "100%",
          background: "linear-gradient(90deg, #10b981, #4ade80)",
          boxShadow: "0 0 10px rgba(74, 222, 128, 0.6)",
          transform: "scaleX(0)",
          transformOrigin: "left center",
          willChange: "transform",
        }}
      />
    </div>
  );
}
