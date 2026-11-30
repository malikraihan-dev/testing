import { TechItem } from "@/lib/types";

// Logo asli (full colour, CC0) di public/icons/, diambil lewat icons.mjs.
// Kredit & lisensi: public/icons/icons-credits.json.
// Urutan array = urutan di marquee "Tech Stack".

export const techStack: TechItem[] = [
  { name: "Python", icon: "python.svg", ratio: 1 },
  { name: "TensorFlow", icon: "tensorflow.svg", ratio: 0.93 },
  { name: "Pandas", icon: "pandas-icon.svg", ratio: 0.63, ink: true },
  { name: "NumPy", icon: "numpy.svg", ratio: 0.93 },
  { name: "Streamlit", icon: "streamlit.svg", ratio: 1.82 },
  { name: "Arduino", icon: "arduino.svg", ratio: 1.48 },
  { name: "n8n", icon: "n8n.svg", ratio: 1.9 },
  { name: "Railway", icon: "railway.svg", ratio: 1, ink: true },
  { name: "Twilio", icon: "twilio.svg", ratio: 1 },
  { name: "Slack", icon: "slack.svg", ratio: 1 },
  { name: "Google Sheets", icon: "google-sheets.svg", ratio: 0.75, aliases: ["Sheets"] },
  { name: "Java", icon: "java.svg", ratio: 0.75 },
  { name: "Spring Boot", icon: "spring.svg", ratio: 1, aliases: ["Spring"] },
  { name: "Next.js", icon: "nextjs.svg", ratio: 1 },
  { name: "React", icon: "react.svg", ratio: 1.11 },
  { name: "TypeScript", icon: "typescript.svg", ratio: 1 },
  { name: "Git", icon: "git-icon.svg", ratio: 1 },
];

export function findTech(name: string): TechItem | undefined {
  const n = name.toLowerCase();
  return techStack.find(
    (t) => t.name.toLowerCase() === n || t.aliases?.some((a) => a.toLowerCase() === n)
  );
}
