import Hero from "@/components/Hero";
import TechMarquee from "@/components/TechMarquee";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import { CertificationSection } from "@/components/certification-section";
import BlogPreview from "@/components/BlogPreview";
import Contact from "@/components/Contact";
import { getAllPosts } from "@/lib/blog";

// Urutan section homepage. Navbar & Footer ada di app/layout.tsx (tampil di semua halaman).
export default function Home() {
  const latestPosts = getAllPosts().slice(0, 3);

  return (
    <main id="main" tabIndex={-1}>
      <Hero />
      <TechMarquee />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <CertificationSection />
      <BlogPreview posts={latestPosts} />
      <Contact />
    </main>
  );
}
