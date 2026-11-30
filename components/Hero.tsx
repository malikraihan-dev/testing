"use client";

import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";
import { certifications } from "@/data/certifications";
import { pad2 } from "@/lib/format";

const capabilities = [
  { num: "01", label: "Hardware Systems", desc: "Sensor, mikrokontroler, kontrol real-time" },
  { num: "02", label: "ML / AI Engineering", desc: "NLP, klasifikasi, deploy model" },
  { num: "03", label: "Workflow Automation", desc: "n8n, webhook, integrasi API" },
];

// Angka diambil dari project nyata (lihat data/projects.ts).
const stats = [
  { value: "91%", label: "Akurasi model NLP" },
  { value: "<5 mnt", label: "Respons lead n8n" },
  { value: pad2(certifications.length), label: "Sertifikasi" },
];

type Line = { kind: "cmd" | "out"; text: string; ok?: boolean };

const script: Line[] = [
  { kind: "cmd", text: "whoami" },
  { kind: "out", text: "malik · computer engineering @ IPB University" },
  { kind: "cmd", text: "python train.py --model bi-lstm" },
  { kind: "out", text: "epoch 20/20 · val_acc 0.91 · f1 0.89", ok: true },
  { kind: "cmd", text: "n8n status lead-automation" },
  { kind: "out", text: "● active · webhook → sheets → slack → twilio", ok: true },
  { kind: "cmd", text: "arduino-cli monitor --port nir-sensor" },
  { kind: "out", text: "streaming · reaktor HTL · real-time" },
];

const ease = [0.22, 1, 0.36, 1] as const;
const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};

/** Terminal yang mengetik sekali saat halaman dibuka. Tinggi sudah dipesan dari awal (tanpa layout shift). */
function Terminal() {
  const reduce = useReducedMotion();
  const [line, setLine] = useState(0);
  const [chars, setChars] = useState(0);
  const finished = reduce || line >= script.length;

  useEffect(() => {
    if (finished) return;
    const current = script[line];
    let delay: number;
    let step: () => void;

    if (current.kind === "cmd" && chars < current.text.length) {
      delay = line === 0 && chars === 0 ? 900 : 28 + Math.random() * 34;
      step = () => setChars((c) => c + 1);
    } else {
      delay = current.kind === "cmd" ? 320 : 420;
      step = () => {
        setLine((l) => l + 1);
        setChars(0);
      };
    }
    const timer = window.setTimeout(step, delay);
    return () => window.clearTimeout(timer);
  }, [line, chars, finished]);

  return (
    <div className="term-body" aria-hidden="true">
      {script.map((s, i) => {
        const done = finished || i < line;
        const isCurrent = !finished && i === line;
        const shown = done ? s.text : isCurrent && s.kind === "cmd" ? s.text.slice(0, chars) : "";
        const ghost = s.text.slice(shown.length);
        const promptVisible = done || isCurrent;
        return (
          <div key={i} className={`term-line${s.kind === "cmd" ? " is-cmd" : ""}${s.ok ? " is-ok" : ""}`}>
            {s.kind === "cmd" && (
              <span className="term-prompt" style={{ visibility: promptVisible ? "visible" : "hidden" }}>
                $
              </span>
            )}
            <span>{shown}</span>
            {isCurrent && s.kind === "cmd" && <span className="term-cursor" />}
            <span className="term-ghost">{ghost}</span>
          </div>
        );
      })}
      <div className="term-line is-cmd" style={{ visibility: finished ? "visible" : "hidden" }}>
        <span className="term-prompt">$</span>
        <span className="term-cursor" />
      </div>
    </div>
  );
}

export default function Hero() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduce || paused) return;
    const timer = window.setTimeout(() => setActive((a) => (a + 1) % capabilities.length), 3200);
    return () => window.clearTimeout(timer);
  }, [active, paused, reduce]);

  return (
    <section id="top" className="hero" data-spot aria-labelledby="hero-title">
      <div className="hero-ground" aria-hidden="true" />

      <div className="wrap hero-main">
        <motion.div className="hero-copy" variants={container} initial="hidden" animate="show">
          <motion.p variants={item} className="status">
            <span className="dot" aria-hidden="true" />
            Open to Opportunities · Internship &amp; Freelance
          </motion.p>

          <motion.h1 variants={item} id="hero-title" className="hero-title">
            <span className="hero-title-text">MALIK</span>
            <span className="hero-caret" aria-hidden="true" />
            <span className="sr-only">, {profile.role}</span>
          </motion.h1>

          <motion.p variants={item} className="hero-name">
            {profile.fullName}
          </motion.p>

          <motion.p variants={item} className="hero-lead">
            Saya membangun sistem yang menghubungkan sensor, data, dan model AI.{" "}
            <span className="muted">
              Mahasiswa {profile.program} di {profile.campus}, berbasis di Bogor.
            </span>
          </motion.p>

          <motion.div variants={item} className="hero-actions">
            <Link href="/#projects" className="btn btn-primary">
              Lihat Project
              <ArrowRight className="btn-arrow" aria-hidden="true" />
            </Link>
            <Link href="/#contact" className="btn btn-ghost">
              Hubungi Saya
            </Link>
          </motion.div>

          <motion.dl variants={item} className="hero-stats">
            {stats.map((s) => (
              <div key={s.label} className="hero-stat">
                <dt className="hero-stat-label">{s.label}</dt>
                <dd className="hero-stat-value">{s.value}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        <motion.div
          className="term"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.35 }}
        >
          <div className="term-bar" aria-hidden="true">
            <i />
            <i />
            <i />
            <span className="term-title">malik@ipb: ~/portfolio</span>
          </div>
          <p className="sr-only">
            Ringkasan: model Bi-LSTM dengan akurasi validasi 91%, workflow n8n untuk lead aktif, dan monitoring
            sensor NIR untuk reaktor HTL.
          </p>
          <Terminal />
          <div className="term-foot">
            <span className="term-foot-label">Current Focus</span>
            <span className="term-foot-value">{profile.focus}</span>
          </div>
        </motion.div>
      </div>

      <div
        className={`caps${paused ? " is-paused" : ""}`}
        onMouseLeave={() => setPaused(false)}
        onBlur={() => setPaused(false)}
      >
        <div className="wrap caps-head">
          <span className="kicker">Selected Capabilities</span>
          <span className="caps-count" aria-hidden="true">
            {`${pad2(active + 1)} // ${pad2(capabilities.length)}`}
          </span>
        </div>
        <div className="caps-rows">
          <div className="wrap caps-grid">
            {capabilities.map((c, i) => (
              <Link
                key={c.num}
                href="/#skills"
                className={`cap${active === i ? " is-active" : ""}`}
                onMouseEnter={() => {
                  setActive(i);
                  setPaused(true);
                }}
                onFocus={() => {
                  setActive(i);
                  setPaused(true);
                }}
              >
                <span className="cap-bar" aria-hidden="true" />
                <span className="cap-top">
                  <span className="cap-num">{c.num}</span>
                  <ArrowUpRight className="cap-arrow" aria-hidden="true" />
                </span>
                <span className="cap-label">{c.label}</span>
                <span className="cap-desc">{c.desc}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
