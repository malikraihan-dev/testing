"use client";

import { useEffect, useRef } from "react";

const HOVER_SELECTOR = "a, button, [role='button'], input, textarea, select, label";

function lerp(current: number, target: number, factor: number) {
  return current + (target - current) * factor;
}

// Kursor custom (titik + cincin). Hanya aktif untuk mouse/trackpad dan saat
// pengunjung tidak memilih "reduce motion". Di atas link, cincin membesar dan jadi hijau.
export default function CustomCursor() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef<number | null>(null);
  const targetRef = useRef({ x: 0, y: 0, hover: false, visible: false });
  const currentRef = useRef({ dotX: 0, dotY: 0, ringX: 0, ringY: 0, dotOpacity: 0, ringOpacity: 0, ringSize: 32 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    const root = document.documentElement;
    root.classList.add("has-custom-cursor");
    if (rootRef.current) rootRef.current.style.display = "block";

    const onPointerMove = (event: PointerEvent) => {
      const t = targetRef.current;
      t.x = event.clientX;
      t.y = event.clientY;
      t.visible = true;
      t.hover = event.target instanceof Element && !!event.target.closest(HOVER_SELECTOR);
    };
    const onLeave = () => {
      targetRef.current.visible = false;
      targetRef.current.hover = false;
    };

    const animate = () => {
      const c = currentRef.current;
      const t = targetRef.current;
      c.dotX = lerp(c.dotX, t.x, 0.28);
      c.dotY = lerp(c.dotY, t.y, 0.28);
      c.ringX = lerp(c.ringX, t.x, 0.14);
      c.ringY = lerp(c.ringY, t.y, 0.14);
      c.dotOpacity = lerp(c.dotOpacity, t.visible && !t.hover ? 1 : 0, 0.2);
      c.ringOpacity = lerp(c.ringOpacity, t.visible ? 1 : 0, 0.2);
      c.ringSize = lerp(c.ringSize, t.hover ? 52 : 32, 0.18);

      const dot = dotRef.current;
      const ring = ringRef.current;
      if (dot) {
        dot.style.opacity = c.dotOpacity.toFixed(3);
        dot.style.transform = `translate3d(${c.dotX - 3}px, ${c.dotY - 3}px, 0)`;
      }
      if (ring) {
        ring.style.opacity = c.ringOpacity.toFixed(3);
        ring.style.width = `${c.ringSize}px`;
        ring.style.height = `${c.ringSize}px`;
        ring.style.borderColor = t.hover ? "rgba(74, 222, 128, 0.9)" : "rgba(232, 232, 232, 0.55)";
        ring.style.background = t.hover ? "rgba(74, 222, 128, 0.08)" : "transparent";
        ring.style.transform = `translate3d(${c.ringX - c.ringSize / 2}px, ${c.ringY - c.ringSize / 2}px, 0)`;
      }
      frameRef.current = window.requestAnimationFrame(animate);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);
    frameRef.current = window.requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
      if (frameRef.current !== null) window.cancelAnimationFrame(frameRef.current);
      root.classList.remove("has-custom-cursor");
    };
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      style={{ display: "none", pointerEvents: "none", position: "fixed", inset: 0, zIndex: 9999 }}
    >
      <div
        ref={dotRef}
        style={{
          position: "fixed",
          left: 0,
          top: 0,
          width: "6px",
          height: "6px",
          borderRadius: "9999px",
          background: "#4ade80",
          opacity: 0,
          willChange: "transform, opacity",
        }}
      />
      <div
        ref={ringRef}
        style={{
          position: "fixed",
          left: 0,
          top: 0,
          width: "32px",
          height: "32px",
          borderRadius: "9999px",
          border: "1px solid rgba(232, 232, 232, 0.55)",
          opacity: 0,
          willChange: "transform, width, height",
          transition: "border-color 0.2s, background-color 0.2s",
        }}
      />
    </div>
  );
}
