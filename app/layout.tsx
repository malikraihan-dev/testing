import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Space_Mono } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
import ScrollProgress from "@/components/ScrollProgress";
import Spotlight from "@/components/Spotlight";
import MotionProvider from "@/components/MotionProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const spaceMono = Space_Mono({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-mono", display: "swap" });

const description =
  "Portofolio Mohamad Malik Raihan Olii, mahasiswa Teknologi Rekayasa Komputer IPB University: machine learning, IoT, dan workflow automation.";

export const metadata: Metadata = {
  title: {
    default: "Malik · Computer Engineering, ML, IoT & Automation",
    template: "%s — Malik",
  },
  description,
  authors: [{ name: "Mohamad Malik Raihan Olii" }],
  openGraph: {
    title: "Malik · Computer Engineering, ML, IoT & Automation",
    description,
    type: "website",
    locale: "id_ID",
  },
};

export const viewport: Viewport = {
  themeColor: "#0c0c0c",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className={spaceGrotesk.variable + " " + spaceMono.variable}>
        <a href="#main" className="skip-link">
          Langsung ke konten
        </a>
        <svg aria-hidden="true" focusable="false" width="0" height="0" style={{ position: "absolute" }}>
          <filter id="grain-filter" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" stitchTiles="stitch" result="noise" />
            <feColorMatrix
              in="noise"
              type="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.18 0"
              result="grain"
            />
            <feBlend in="SourceGraphic" in2="grain" mode="soft-light" />
          </filter>
        </svg>
        <ScrollProgress />
        <CustomCursor />
        <Spotlight />
        <div className="side-label" aria-hidden="true">
          MALIK
        </div>
        <MotionProvider>
          <Navbar />
          {children}
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
