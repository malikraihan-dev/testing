import { Profile } from "@/lib/types";

// Satu sumber data kontak. Navbar, Hero, Contact, Footer, dan halaman lain
// membaca dari sini, jadi ganti di sini saja.

export const profile: Profile = {
  name: "Malik",
  fullName: "Mohamad Malik Raihan Olii",
  role: "Computer Engineering Student",
  campus: "Sekolah Vokasi IPB University",
  program: "Teknologi Rekayasa Komputer",
  location: "Bogor, Indonesia",
  since: "2023",
  focus: "Computer Engineering & ML Systems",
  // TODO: ganti dengan email asli. Versi lama menampilkan "malik@email.com"
  // tapi link-nya ke "malik.33@email.com", jadi keduanya disatukan di sini.
  email: "malik@email.com",
  github: { handle: "@malikraihan-dev", url: "https://github.com/malikraihan-dev" },
  linkedin: { handle: "in/malikraihan", url: "https://www.linkedin.com/in/malikraihan" },
  whatsapp: {
    number: "6285174251302",
    display: "+62 851-7425-1302",
    message: "Halo Malik, saya tertarik untuk berkolaborasi dengan kamu!",
  },
};

export const whatsappUrl =
  "https://wa.me/" + profile.whatsapp.number + "?text=" + encodeURIComponent(profile.whatsapp.message);

export const mailtoUrl = "mailto:" + profile.email;
