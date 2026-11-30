import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getAllPosts } from "@/lib/blog";
import PostList from "@/components/PostList";

export const metadata: Metadata = {
  title: "Blog",
  description: "Tulisan tentang machine learning, engineering, workflow automation, dan perjalanan belajar teknologi.",
};

export default function BlogPage() {
  const posts = getAllPosts();
  const tags = Array.from(new Set(posts.flatMap((p) => p.tags)));

  return (
    <main id="main" tabIndex={-1}>
      <header className="page-head">
        <div className="wrap">
          <Link href="/" className="back-link">
            <ArrowLeft aria-hidden="true" />
            Beranda
          </Link>
          <p className="kicker sec-kicker">
            <span className="sec-num">—</span>
            <span className="sec-rule" aria-hidden="true" />
            <span>Notes &amp; Writing</span>
          </p>
          <h1 className="page-title">Blog</h1>
          <p className="page-lead">
            Tulisan tentang machine learning, engineering, workflow automation, dan perjalanan belajar teknologi.
            Setiap artikel berangkat dari project nyata, lengkap dengan kode, angka, dan kesalahan yang jadi pelajaran.
          </p>
          <div className="page-meta">
            <span className="meta-item">
              <strong>{posts.length}</strong> artikel
            </span>
            {tags.length > 0 && (
              <ul className="chips" aria-label="Topik">
                {tags.map((t) => (
                  <li key={t}>
                    <span className="chip">{t}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </header>

      <section className="wrap list-section" aria-label="Daftar artikel">
        <PostList posts={posts} level="h2" />
      </section>

      <div className="wrap">
        <div className="cta-strip">
          <p className="cta-strip-title">
            Ada pertanyaan soal salah satu tulisan? <span className="muted">Saya senang membahasnya.</span>
          </p>
          <Link href="/#contact" className="btn btn-primary">
            Hubungi Saya
            <ArrowRight className="btn-arrow" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </main>
  );
}
