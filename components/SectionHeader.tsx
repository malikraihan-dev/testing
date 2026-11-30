"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

const ease = [0.22, 1, 0.36, 1] as const;
const viewport = { once: true, margin: "-80px" } as const;

interface SectionHeaderProps {
  /** Nomor urut section di homepage, mis. "03" */
  num: string;
  /** Label kecil mono di atas judul */
  kicker: string;
  /** Judul h2. Bungkus kalimat kedua dengan <span className="muted"> untuk efek dua warna. */
  title: ReactNode;
  titleId: string;
  /** Paragraf pengantar section */
  intro?: ReactNode;
  /** Tombol/link di bawah intro, mis. "Semua Tulisan" */
  aside?: ReactNode;
  titleClassName?: string;
  introClassName?: string;
  /** Sembunyikan angka outline besar di kanan */
  hideBigNum?: boolean;
}

// Anatomi header yang sama untuk semua section homepage:
// kicker (nomor + garis + label) → judul → intro → aksi opsional.
// Satu-satunya animasi "muncul saat scroll" di situs ini ada di sini.
export default function SectionHeader({
  num,
  kicker,
  title,
  titleId,
  intro,
  aside,
  titleClassName = "sec-title",
  introClassName = "sec-intro",
  hideBigNum = false,
}: SectionHeaderProps) {
  return (
    <header className="sec-head">
      <div className="sec-head-main">
        <motion.p
          className="kicker sec-kicker"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={viewport}
          transition={{ duration: 0.5 }}
        >
          <span className="sec-num">{num}</span>
          <motion.span
            className="sec-rule"
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={viewport}
            transition={{ duration: 0.7, ease, delay: 0.15 }}
          />
          <span>{kicker}</span>
        </motion.p>

        <motion.h2
          id={titleId}
          className={titleClassName}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewport}
          transition={{ duration: 0.7, ease, delay: 0.05 }}
        >
          {title}
        </motion.h2>

        {intro && (
          <motion.p
            className={introClassName}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewport}
            transition={{ duration: 0.7, ease, delay: 0.15 }}
          >
            {intro}
          </motion.p>
        )}

        {aside && <div className="sec-aside">{aside}</div>}
      </div>

      {!hideBigNum && (
        <span className="sec-bignum" aria-hidden="true">
          {num}
        </span>
      )}
    </header>
  );
}
