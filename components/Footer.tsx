import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { profile } from "@/data/profile";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="wrap">
        <span className="footer-mark" aria-hidden="true">
          MALIK
        </span>
        <div className="footer-bar">
          <p className="footer-copy">
            © {year} {profile.fullName} · Dibangun dengan Next.js di Bogor
          </p>
          <nav className="footer-links" aria-label="Tautan footer">
            <a href={profile.github.url} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href={profile.linkedin.url} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <Link href="/blog">Blog</Link>
            <a href="#main">
              Ke atas
              <ArrowUp aria-hidden="true" />
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
