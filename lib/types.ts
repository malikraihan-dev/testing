// Semua tipe data project ini ada di sini (lihat RULES.md #4 dan
// .claude/skills/portfolio-design/SKILL.md). Import lewat "@/lib/types".

/* ---------- Blog ---------- */

export interface BlogPostMeta {
  slug: string;
  title: string;
  date: string;
  description: string;
  tags: string[];
  readTime: string;
}

export interface BlogPost extends BlogPostMeta {
  content: string;
}

/* ---------- Diagram alur (dipakai di kartu project & case study) ---------- */

export type FlowDiagramSpec =
  /** Node berurutan kiri ke kanan. `feedback` = label garis balik dari node terakhir ke node pertama. */
  | { layout: "chain"; steps: string[]; highlight?: number; feedback?: string }
  /** Satu sumber, satu hub, lalu bercabang ke 2–3 tujuan. */
  | { layout: "fanout"; source: string; hub: string; branches: string[] }
  /** 2–3 input menyatu di hub, lalu keluar ke satu output. */
  | { layout: "fanin"; inputs: string[]; hub: string; output: string };

/* ---------- Project ---------- */

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface ProjectCaseStudy {
  slug: string;
  num: string;
  title: string;
  category: string;
  tagline: string;
  stack: string[];
  diagram: FlowDiagramSpec;
  metrics?: ProjectMetric[];
  problem: string;
  approach: string;
  architecture: string[];
  /** Kosongkan array kalau belum ada hasil terukur — bagian "Hasil" otomatis disembunyikan. */
  result: string[];
  /** Slug artikel blog terkait (file di posts/<slug>.md). */
  postSlug?: string;
  demoUrl?: string;
  repoUrl?: string;
  /** Path di public/, mis. "/projects/sentiment.png". Ditampilkan di halaman case study. */
  images?: string[];
}

/* ---------- Sertifikasi ---------- */

export interface Certification {
  title: string;
  issuer: string;
  year: string;
  skills: string[];
  credentialUrl?: string;
}

/* ---------- Tech stack & keahlian ---------- */

export interface TechItem {
  name: string;
  /** Nama file di public/icons/ */
  icon: string;
  /** Rasio lebar / tinggi logo, untuk width/height <img> tanpa layout shift. */
  ratio: number;
  /** Logo berwarna gelap: dibalik warnanya supaya terlihat di latar gelap. */
  ink?: boolean;
  aliases?: string[];
}

export interface SkillArea {
  num: string;
  title: string;
  summary: string;
  points: string[];
  /** Nama tool, dicocokkan ke data/tech.ts untuk ikonnya. */
  tools: string[];
}

/* ---------- Pengalaman ---------- */

export type ExperienceType = "Pendidikan" | "Pekerjaan" | "Bootcamp" | "Organisasi";

export interface ExperienceItem {
  num: string;
  type: ExperienceType;
  role: string;
  org: string;
  period: string;
  desc: string;
  tech: string[];
  current?: boolean;
}

/* ---------- Profil & kontak ---------- */

export interface Profile {
  name: string;
  fullName: string;
  role: string;
  campus: string;
  program: string;
  location: string;
  since: string;
  focus: string;
  email: string;
  github: { handle: string; url: string };
  linkedin: { handle: string; url: string };
  whatsapp: { number: string; display: string; message: string };
}
