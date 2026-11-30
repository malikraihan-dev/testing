import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getPostBySlug, getAllPosts } from "@/lib/blog";
import { projects } from "@/data/projects";
import { profile } from "@/data/profile";
import { formatDate } from "@/lib/format";

export async function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: "Tidak ditemukan" };
  return { title: post.title, description: post.description };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const all = getAllPosts();
  const index = all.findIndex((p) => p.slug === slug);
  const newer = index > 0 ? all[index - 1] : null;
  const older = index >= 0 && index < all.length - 1 ? all[index + 1] : null;
  const project = projects.find((p) => p.postSlug === slug);

  return (
    <main id="main" tabIndex={-1}>
      <header className="page-head">
        <div className="wrap wrap-narrow">
          <Link href="/blog" className="back-link">
            <ArrowLeft aria-hidden="true" />
            Semua tulisan
          </Link>
          <div className="page-meta" style={{ marginTop: 28 }}>
            {post.date && (
              <time className="meta-item" dateTime={post.date}>
                {formatDate(post.date)}
              </time>
            )}
            <span className="meta-item">{post.readTime} read</span>
            <ul className="chips">
              {post.tags.map((tag) => (
                <li key={tag}>
                  <span className="chip">{tag}</span>
                </li>
              ))}
            </ul>
          </div>
          <h1 className="page-title article-title">{post.title}</h1>
          <p className="page-lead">{post.description}</p>
        </div>
      </header>

      <div className="wrap wrap-narrow article">
        <article className="prose" dangerouslySetInnerHTML={{ __html: post.content }} />

        <aside className="author" aria-label="Tentang penulis">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/foto.jpg" alt="" width={56} height={56} />
          <div>
            <p className="author-name">{profile.fullName}</p>
            <p className="author-text">
              {profile.program}, {profile.campus}. Menulis tentang ML, IoT, dan otomasi.
            </p>
          </div>
          <Link href="/#contact" className="btn btn-ghost">
            Hubungi
          </Link>
        </aside>

        {(project || newer || older) && (
          <nav className="next-grid after-article" aria-label="Bacaan lanjutan">
            {project && (
              <Link href={`/projects/${project.slug}`} className="card card-link next-card" data-spot>
                <div className="card-body">
                  <span className="kicker">Case study terkait</span>
                  <span className="card-title">{project.title}</span>
                  <span className="card-cta push">
                    Buka case study
                    <ArrowUpRight aria-hidden="true" />
                  </span>
                </div>
              </Link>
            )}
            {[older, newer].filter(Boolean).map((p) => (
              <Link key={p!.slug} href={`/blog/${p!.slug}`} className="card card-link next-card" data-spot>
                <div className="card-body">
                  <span className="kicker">{p === older ? "Tulisan sebelumnya" : "Tulisan berikutnya"}</span>
                  <span className="card-title">{p!.title}</span>
                  <span className="card-cta push">
                    Baca
                    <ArrowUpRight aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </nav>
        )}
      </div>
    </main>
  );
}
