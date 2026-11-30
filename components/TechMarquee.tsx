"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { techStack } from "@/data/tech";
import { TechIcon } from "./TechChip";

// Strip logo tech stack yang berjalan. Berhenti saat di-hover, dan punya tombol jeda
// (animasi yang berjalan > 5 detik wajib bisa dihentikan, WCAG 2.2.2).
export default function TechMarquee() {
  const [paused, setPaused] = useState(false);
  const items = [...techStack, ...techStack];

  return (
    <div className={`marquee${paused ? " is-paused" : ""}`} role="region" aria-label="Tech stack">
      <div className="marquee-label">
        <span className="kicker">Tech Stack</span>
        <button
          type="button"
          className="marquee-toggle"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          aria-label={paused ? "Jalankan animasi tech stack" : "Jeda animasi tech stack"}
        >
          {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
        </button>
      </div>
      <div className="marquee-viewport">
        <ul className="marquee-track">
          {items.map((t, i) => (
            <li
              key={`${t.name}-${i}`}
              className="marquee-item"
              aria-hidden={i >= techStack.length ? true : undefined}
            >
              <span className="marquee-icon">
                <TechIcon name={t.name} size={26} eager />
              </span>
              {t.name}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
