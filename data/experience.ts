import { ExperienceItem } from "@/lib/types";

// Section "Pengalaman" (timeline). Urutan array = urutan tampil (terbaru/aktif di atas).

export const experience: ExperienceItem[] = [
  {
    num: "01",
    type: "Pendidikan",
    role: "Teknologi Rekayasa Komputer",
    org: "Sekolah Vokasi IPB University",
    period: "2023 — Sekarang",
    desc: "Fokus pada machine learning, otomasi sistem, dan pengembangan solusi IoT. Sering berperan sebagai Project Manager di project kelompok.",
    tech: ["Machine Learning", "IoT", "Project Management"],
    current: true,
  },
  {
    num: "02",
    type: "Pekerjaan",
    role: "Web Developer",
    org: "Asuransi Bangun Askrida",
    period: "4 Bulan",
    desc: "Mengembangkan dan memelihara sistem backend untuk kebutuhan internal perusahaan asuransi, menggunakan Java dan framework Spring Boot.",
    tech: ["Java", "Spring Boot"],
  },
  {
    num: "03",
    type: "Bootcamp",
    role: "AI Engineer",
    org: "Dicoding",
    period: "Program Bootcamp",
    desc: "Program bootcamp terstruktur yang berfokus pada machine learning dan pengembangan sistem berbasis AI.",
    tech: ["Python", "Machine Learning", "Deep Learning"],
  },
  {
    num: "04",
    type: "Bootcamp",
    role: "AI Workflow Automation",
    org: "MySkill",
    period: "Program Bootcamp AI & Automation",
    desc: "Bootcamp otomasi workflow dan integrasi berbasis AI dengan n8n, dari trigger webhook sampai integrasi ke layanan pihak ketiga.",
    tech: ["n8n", "Automation", "Integration"],
  },
  {
    num: "05",
    type: "Organisasi",
    // TODO: isi jabatan dan periode yang sebenarnya.
    role: "Anggota Aktif",
    org: "HIMAVO Micro IT",
    period: "Organisasi Kampus",
    desc: "Aktif di HIMAVO Micro IT, organisasi mahasiswa di lingkungan Sekolah Vokasi IPB University.",
    tech: ["Organisasi", "Kerja Tim"],
  },
];
