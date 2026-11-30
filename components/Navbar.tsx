"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { profile, mailtoUrl } from "@/data/profile";

// Menambah section baru di homepage yang perlu muncul di nav:
// 1) tambah entry di `links`, 2) petakan id section-nya di `sectionToLink`.
const links = [
  { id: "about", label: "About", href: "/#about" },
  { id: "skills", label: "Skills", href: "/#skills" },
  { id: "projects", label: "Work", href: "/#projects" },
  { id: "experience", label: "Experience", href: "/#experience" },
  { id: "blog", label: "Blog", href: "/blog" },
  { id: "contact", label: "Contact", href: "/#contact" },
];

const sectionToLink: Record<string, string | null> = {
  top: null,
  about: "about",
  skills: "skills",
  projects: "projects",
  experience: "experience",
  certifications: "experience",
  blog: "blog",
  contact: "contact",
};

function useBogorTime() {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      timeZone: "Asia/Jakarta",
    });
    const update = () => setTime(fmt.format(new Date()));
    update();
    const timer = window.setInterval(update, 15000);
    return () => window.clearInterval(timer);
  }, []);
  return time;
}

export default function Navbar() {
  const pathname = usePathname();
  const [sectionActive, setSectionActive] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const time = useBogorTime();

  const active =
    pathname === "/"
      ? sectionActive
      : pathname.startsWith("/blog")
        ? "blog"
        : pathname.startsWith("/projects")
          ? "projects"
          : null;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight otomatis link nav sesuai section yang sedang berada di tengah layar.
  useEffect(() => {
    if (pathname !== "/") return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setSectionActive(sectionToLink[entry.target.id] ?? null);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    Object.keys(sectionToLink).forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [pathname]);

  // Menu mobile: kunci scroll, tutup dengan Escape, tutup saat layar melebar ke desktop.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onWide = (e: MediaQueryListEvent) => {
      if (e.matches) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onWide);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onWide);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <header className={`nav${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}`}>
        <div className="wrap nav-inner">
          <Link href="/" className="nav-logo" onClick={close} aria-label="Malik, kembali ke beranda">
            <span className="dot" aria-hidden="true" />
            MALIK
          </Link>

          <nav className="nav-links" aria-label="Navigasi utama">
            {links.map((l) => (
              <Link
                key={l.id}
                href={l.href}
                className="nav-link"
                aria-current={active === l.id ? "true" : undefined}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="nav-right">
            <span className="nav-clock">{time ? `Bogor ${time} WIB` : "Bogor · WIB"}</span>
            <button
              type="button"
              className="nav-toggle"
              aria-expanded={open}
              aria-controls="site-menu"
              aria-label={open ? "Tutup menu" : "Buka menu"}
              onClick={() => setOpen((o) => !o)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div id="site-menu" className={`menu${open ? " is-open" : ""}`}>
        <div className="wrap" style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <nav aria-label="Menu">
            <ul className="menu-list">
              {links.map((l, i) => (
                <li key={l.id}>
                  <Link
                    href={l.href}
                    className="menu-link"
                    onClick={close}
                    aria-current={active === l.id ? "true" : undefined}
                    style={{ transitionDelay: open ? `${80 + i * 45}ms` : "0ms" }}
                  >
                    <span>{String(i + 1).padStart(2, "0")}</span>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="menu-foot">
            <a href={mailtoUrl} className="link" style={{ justifySelf: "start" }}>
              {profile.email}
            </a>
            <span>{profile.location}</span>
          </div>
        </div>
      </div>
    </>
  );
}
