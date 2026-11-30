"use client";

import { useEffect } from "react";

// Mengisi CSS variable --mx / --my pada elemen ber-atribut [data-spot] yang sedang
// di-hover, untuk cahaya hijau yang mengikuti pointer (lihat .card[data-spot]::before
// dan .hero-ground::after di globals.css). Hanya untuk mouse/trackpad.
export default function Spotlight() {
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;

    let frame = 0;
    let last: PointerEvent | null = null;

    const apply = () => {
      frame = 0;
      if (!last || !(last.target instanceof Element)) return;
      const el = last.target.closest<HTMLElement>("[data-spot]");
      if (!el) return;
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${last.clientX - rect.left}px`);
      el.style.setProperty("--my", `${last.clientY - rect.top}px`);
    };

    const onMove = (event: PointerEvent) => {
      last = event;
      if (!frame) frame = window.requestAnimationFrame(apply);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
