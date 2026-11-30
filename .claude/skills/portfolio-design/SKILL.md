---
name: portfolio-design
description: Design system dan aturan build untuk website portofolio Malik (Next.js 16, tema gelap editorial, aksen hijau #4ade80). Pakai setiap kali menambah atau mengubah halaman, section, komponen, CSS, atau konten (project, sertifikasi, pengalaman, artikel blog, logo tech) di repo ini.
---

# Portfolio Design — Malik

Website portofolio pribadi: gelap, editorial, tipografi besar, aksen mono, satu warna aksen hijau.
Kesan yang dijaga: **presisi, hidup tapi tenang**. Setiap elemen bergerak karena pengunjung
berinteraksi, bukan karena dekorasi.

## 1. Prinsip

1. **Satu sistem.** Semua styling lewat class + token di `app/globals.css`. Jangan inline style untuk
   warna/ukuran (kecuali nilai dinamis seperti `transitionDelay`). Jangan class Tailwind
   `text-foreground` / `bg-foreground/5`: token itu tidak ada.
2. **Setiap section punya pengantar.** Kicker (nomor + label) → judul h2 → paragraf intro. Pakai
   `components/SectionHeader.tsx`, jangan bikin header sendiri.
3. **Konten nyata saja.** Angka, hasil, dan klaim harus berasal dari project/artikel asli. Data yang
   belum ada ditulis sebagai komentar `// TODO:` di file data, **tidak pernah** tampil di halaman.
4. **Satu sumber data.** Konten ada di `data/*.ts`, tipe di `lib/types.ts`. Komponen hanya merender.
5. **Rata tepi.** Semua konten berada di dalam `.wrap` (max 1320px, gutter `clamp(20px,4vw,48px)`).
   Garis border section boleh full-bleed, konten tidak.

## 2. Token warna (`:root` di globals.css)

| Token | Nilai | Pakai untuk |
|---|---|---|
| `--bg` | `#0c0c0c` | latar halaman |
| `--bg-card` / `--bg-elev` / `--bg-elev-2` | `#0e0e0e` / `#111` / `#161616` | kartu, hover, chip/tile |
| `--line` / `--line-2` / `--line-strong` | `#1a1a1a` / `#232323` / `#2a2a2a` | border, garis grid |
| `--line-accent` | `#2d3d2f` | border kartu saat hover |
| `--ink` | `#e8e8e8` | judul, teks utama (15.9:1) |
| `--ink-2` | `#a3a3a3` | paragraf (7.9:1) |
| `--ink-3` | `#7a7a7a` | label mono, meta (4.6:1, batas minimum teks) |
| `--ink-4` | `#3a3a3a` | **dekoratif saja** (panah idle, outline). Jangan untuk teks yang harus dibaca |
| `--accent` / `--accent-2` | `#4ade80` / `#10b981` | aksen, gradien judul, pulse diagram |
| `--accent-soft` / `--accent-line` / `--accent-glow` | rgba hijau 8% / 28% / 7% | latar ikon, border ikon, spotlight |

Teks abu-abu lebih gelap dari `--ink-3` (`#555`, `#444`, `#333`) **gagal kontras**. Jangan dipakai
untuk teks.

Radius: `--r-s` 4px (tombol, badge), `--r-m` 8px (tile, code block), `--r-l` 14px (kartu, foto).
Chip & status pill: `999px`.

## 3. Tipografi

Font: **Space Grotesk** (`--font-sans`, teks & judul) + **Space Mono** (`--font-mono`, label, angka, meta).

| Class | Ukuran | Keterangan |
|---|---|---|
| `.hero-title` | clamp(72px, 11.5vw, 156px) | hanya di hero, gradien putih→hijau + kursor kotak berkedip |
| `.contact-title` / `.page-title` | clamp(48–132px) / clamp(40–88px) | judul display |
| `.sec-title` | clamp(32px, 4.4vw, 56px), weight 700, tracking -0.03em | h2 section |
| `.card-title` | clamp(20px, 1.8vw, 24px), weight 600 | h3 kartu |
| `.sec-intro`, `.page-lead` | 15–19px, line-height 1.7, `--ink-2` | paragraf pengantar, max 58–60ch |
| `.card-text`, body | 15–16px, line-height 1.7–1.8 | paragraf |
| `.kicker` | mono 11px, tracking 0.22em, uppercase, `--ink-3` | label kecil |
| `.chip` | mono 10.5px uppercase | tag teknologi |

**Judul dua warna:** kalimat kedua dibungkus `<span className="muted">` (jadi `--ink-3`). Harus kalimat
utuh tersendiri. Pakai di sebagian section saja supaya tidak jadi kebiasaan yang membosankan.

## 4. Layout & breakpoint

- `.section` = border-top + padding vertikal `--section-y` (72–112px). Setiap section homepage:
  `<section id="..." className="section" aria-labelledby="...-title"><div className="wrap">…`
- Grid kartu: `.skills-grid`, `.projects-grid` (2 kolom), `.certs-grid` (3 kolom), `.next-grid`.
- `.split`: dua kolom, header menempel di kiri (dipakai Pengalaman).
- Breakpoint: **1199px** (label vertikal "MALIK" hilang), **1023px** (nav jadi tombol menu, hero &
  about jadi 1 kolom), **767px** (semua grid 1 kolom, tombol full width, timeline rail di kiri).
- Target sentuh minimal 44px untuk link/tombol di luar paragraf.

## 5. Anatomi section

```tsx
<section id="projects" className="section" aria-labelledby="projects-title">
  <div className="wrap">
    <SectionHeader
      num="03"                       // urutan di homepage, 2 digit
      kicker="Project Pilihan"
      titleId="projects-title"
      title={<>Kalimat utama. <span className="muted">Kalimat pendukung.</span></>}
      intro="1–2 kalimat: apa isi section ini dan kenapa penting buat pembaca."
      aside={<Link href="/blog" className="btn btn-ghost">Semua Tulisan</Link>} // opsional
    />
    {/* konten */}
  </div>
</section>
```

Urutan homepage (`app/page.tsx`): Hero → TechMarquee → 01 About → 02 Skills → 03 Projects →
04 Experience → 05 Certifications → 06 Blog → 07 Contact. Navbar & Footer ada di `app/layout.tsx`.
Kalau urutan berubah, perbarui `num` di setiap SectionHeader.

## 6. Katalog komponen & class

| Butuh | Pakai |
|---|---|
| Tombol utama / sekunder | `.btn .btn-primary` / `.btn .btn-ghost`; ikon panah `className="btn-arrow"` (geser kanan) atau `btn-arrow-up` (diagonal). Maks 2 tombol per blok |
| Link teks | `.link` (garis bawah digambar saat hover); kembali: `.back-link` + `<ArrowLeft/>` |
| Kartu | `.card` (+ `data-spot` untuk cahaya pointer). Kartu yang berupa link: tambah `.card-link` (naik 2px). Isi: `.card-body` → `.card-meta` (`.card-num` + `.kicker`) → `.card-title` → `.card-text` → `.card-foot` |
| Tag teknologi | `<TechChip name="Python" />` (otomatis pakai logo kalau terdaftar) |
| Logo saja | `<TechIcon name="n8n" size={26} />` |
| Diagram alur sistem | `<FlowDiagram spec={...} />` di dalam `.viz` (layout `chain` / `fanout` / `fanin`, lihat `lib/types.ts`) |
| Angka menghitung naik | `<CountUp to={4} />` |
| Status "tersedia" | `.status` + `<span className="dot" />` (titik hijau berdenyut) |
| Daftar artikel | `<PostList posts={...} level="h2|h3" />` |
| Strip ajakan di bawah halaman dalam | `.cta-strip` + `.cta-strip-title` |
| Header halaman dalam | `.page-head` (grid + glow) → `.back-link` → `.kicker.sec-kicker` → `h1.page-title` → `.page-lead` |
| Ikon UI | `lucide-react` (ArrowRight, ArrowUpRight, Mail, Award, Check, …) selalu `aria-hidden="true"` |
| Logo brand (GitHub, WhatsApp, dsb) | file di `public/icons/`, bukan lucide (lucide v1 tidak punya ikon brand) |

## 7. Motion

Nilai: `--ease-out: cubic-bezier(0.22,1,0.36,1)`, `--t-fast` 160ms, `--t` 260ms, `--t-slow` 600ms.

Yang boleh bergerak:
- **Hero masuk sekali saat load** (stagger 80ms), terminal mengetik sekali, kapabilitas berganti tiap 3.2s
  dengan progress bar (berhenti saat di-hover).
- **Header section** muncul sekali saat discroll (hanya di `SectionHeader`). Kartu, baris, dan
  paragraf lain **tidak** di-fade-in saat scroll.
- **Hover:** tombol naik 1px & tekan `scale(.98)`; kartu-link naik 2px; foto zoom 1.03; garis bawah
  digambar; panah bergeser 2–3px; tile tool naik berurutan.
- **Loop:** pulse diagram 3.2s, marquee 45s (bisa dijeda: tombol + hover), titik status 2.4s.
- Spotlight hijau mengikuti pointer pada `[data-spot]` (`components/Spotlight.tsx`).

Wajib: `prefers-reduced-motion` mematikan semua animasi (sudah di globals.css + `MotionConfig
reducedMotion="user"`). Loop baru > 5 detik harus punya cara dijeda. Tidak ada parallax, tilt,
carousel, atau scroll-jacking.

## 8. Menambah konten

| Mau menambah | Edit | Catatan |
|---|---|---|
| Project | `data/projects.ts` | Satu objek → otomatis muncul di homepage **dan** `/projects/<slug>`. Isi `diagram`, `metrics` (opsional), `result: []` kalau belum ada hasil (bagian Hasil disembunyikan). Screenshot: taruh di `public/projects/` lalu isi `images` |
| Sertifikasi | `data/certifications.ts` | Isi `credentialUrl` supaya tombol "Lihat Sertifikat" muncul |
| Pengalaman | `data/experience.ts` | `current: true` = titik hijau di timeline |
| Bidang keahlian | `data/skills.ts` | `tools` dicocokkan ke `data/tech.ts` |
| Artikel blog | `posts/<slug>.md` | Frontmatter: `title`, `date` (YYYY-MM-DD), `description`, `tags`, `readTime`. Kaitkan ke project lewat `postSlug` di `data/projects.ts`. Link internal pakai `/#contact`, bukan `#contact` |
| Logo tech baru | `public/icons/` + `data/tech.ts` | Ambil logo asli: `node ~/.claude/skills/design-taste-frontend/scripts/icons.mjs fetch <nama> --out public/icons`. Isi `ratio` (lebar/tinggi) dan `ink: true` untuk logo gelap |
| Data kontak | `data/profile.ts` | Satu-satunya tempat email, WhatsApp, GitHub, LinkedIn |
| Link navbar | `components/Navbar.tsx` | Tambah di `links` dan petakan id section di `sectionToLink` |

## 9. Server vs client component

- Default **server component** (tanpa `"use client"`): semua section kecuali Hero, Navbar, TechMarquee.
  Hover ditangani CSS, bukan `useState`.
- `"use client"` hanya untuk: framer-motion, `useState`/`useEffect`, event handler (`onClick`, …).
  Contoh: `Hero`, `Navbar`, `TechMarquee`, `SectionHeader`, `CountUp`, `Spotlight`, `CustomCursor`.
- Server component boleh merender client component (mis. section server memakai `SectionHeader`).
- File dengan `export const metadata` / `generateMetadata` harus tetap server component.
- Dynamic route: `params` adalah **Promise** → `const { slug } = await params;`.

## 10. Aksesibilitas

- Setiap `<main id="main" tabIndex={-1}>`; skip link "Langsung ke konten" ada di layout.
- Heading berurutan: satu h1 per halaman, h2 per section, h3 per kartu.
- Gambar bermakna punya `alt`; logo di samping teks namanya pakai `alt=""`.
- Tombol ikon wajib `aria-label`; tombol toggle pakai `aria-expanded` / `aria-pressed`.
- Fokus terlihat: `:focus-visible` outline hijau 2px. Jangan dihapus.
- Link eksternal: `target="_blank" rel="noopener noreferrer"`.

## 11. Jangan

- Warna baru di luar token, terutama ungu/lavender. Gradien hanya hijau (`--accent` → `--accent-2`).
- Teks "TODO", lorem ipsum, atau angka karangan di halaman.
- Caption di bawah foto/diagram.
- Fade-in di setiap kartu/section, efek yang bergerak sendiri tanpa interaksi (selain yang terdaftar di §7).
- `next/image` (project ini konsisten pakai `<img>` + `width`/`height` supaya tidak ada layout shift).
- Logo brand yang digambar ulang: pakai file asli di `public/icons/`.

## 12. Cek sebelum push

```bash
npx tsc --noEmit          # cepat
npx eslint app components data lib
npm run build             # wajib lolos; ini standar sebelum deploy
npx next start -p 3107    # lalu cek di browser
```

Lihat di lebar **1440, 1024, 768, dan 390px**: tidak ada scroll horizontal, tidak ada teks
tertimpa, setiap visual (diagram, logo, foto) tampil, menu mobile bisa dibuka/ditutup (Escape juga),
dan tab keyboard dimulai dari skip link.
