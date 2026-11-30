import { SkillArea } from "@/lib/types";

// Section "Keahlian" di homepage. `tools` dicocokkan ke data/tech.ts untuk ikonnya;
// nama yang tidak ada di sana tetap tampil sebagai chip teks biasa.

export const skillAreas: SkillArea[] = [
  {
    num: "01",
    title: "Machine Learning & Deep Learning",
    summary:
      "Model NLP dan klasifikasi dengan TensorFlow, dari membersihkan teks informal sampai demo yang bisa langsung dicoba.",
    points: [
      "Preprocessing teks bahasa Indonesia informal",
      "Klasifikasi dengan LSTM Bi-directional",
      "Demo model interaktif dengan Streamlit",
    ],
    tools: ["Python", "TensorFlow", "Pandas", "NumPy", "Streamlit"],
  },
  {
    num: "02",
    title: "IoT & Hardware Engineering",
    summary:
      "Sensor dan mikrokontroler untuk pemantauan real-time: sensor NIR di reaktor HTL, load cell dan DHT12 di penyimpanan buah.",
    points: [
      "Integrasi sensor NIR, load cell, dan DHT12",
      "Pemrograman mikrokontroler Arduino",
      "Monitoring parameter proses secara real-time",
    ],
    tools: ["Arduino", "Python"],
  },
  {
    num: "03",
    title: "Workflow Automation & Integration",
    summary:
      "Workflow n8n self-hosted yang menyambungkan form, spreadsheet, chat tim, dan SMS tanpa input manual.",
    points: [
      "Workflow n8n berbasis webhook",
      "Integrasi Google Sheets, Slack, dan Twilio",
      "Self-hosting instance n8n di Railway",
    ],
    tools: ["n8n", "Railway", "Google Sheets", "Slack", "Twilio"],
  },
  {
    num: "04",
    title: "Web & Backend Development",
    summary:
      "Backend Java Spring Boot untuk sistem internal perusahaan asuransi, dan frontend Next.js + TypeScript seperti situs ini.",
    points: [
      "Backend Java dengan Spring Boot",
      "Frontend Next.js, React, dan TypeScript",
      "Version control dan kolaborasi lewat Git",
    ],
    tools: ["Java", "Spring Boot", "Next.js", "React", "TypeScript", "Git"],
  },
];
