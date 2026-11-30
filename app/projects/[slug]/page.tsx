import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { projects, getProjectBySlug } from "@/data/projects";
import { getAllPosts } from "@/lib/blog";
import { pad2 } from "@/lib/format";
import FlowDiagram from "@/components/FlowDiagram";
import TechChip from "@/components/TechChip";

// Satu halaman statis per project saat build.
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Tidak ditemukan" };
  return { title: project.title, description: project.tagline };
}

export default async function ProjectCaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === slug);
  const next = projects[(index + 1) % projects.length];
  const post = project.postSlug ? getAllPosts().find((p) => p.slug === project.postSlug) : undefined;

  const blocks: { id: string; title: string; body: ReactNode }[] = [
    { id: "masalah", title: "Masalah", body: <p className="cs-text">{project.problem}</p> },
    { id: "pendekatan", title: "Pendekatan", body: <p className="cs-text">{project.approach}</p> },
    {
      id: "arsitektur",
      title: "Arsitektur",
      body: (
        <ol className="steps">
          {project.architecture.map((step, i) => (
            <li key={step} className="step">
              <span className="step-num">{pad2(i + 1)}</span>
              <span className="step-text">{step}</span>
            </li>
          ))}
        </ol>
      ),
    },
  ];

  if (project.result.length > 0) {
    blocks.push({
      id: "hasil",
      title: "Hasil",
      body: (
        <ul className="results">
          {project.result.map((r) => (
            <li key={r}>
              <Check aria-hidden="true" />
              <span>{r}</span>
            </li>
          ))}
        </ul>
      ),
    });
  }

  return (
    <main id="main" tabIndex={-1}>
      <header className="page-head">
        <div className="wrap">
          <Link href="/#projects" className="back-link">
            <ArrowLeft aria-hidden="true" />
            Semua project
          </Link>
          <p className="kicker sec-kicker">
            <span className="sec-num">Case Study {project.num}</span>
            <span className="sec-rule" aria-hidden="true" />
            <span>{project.category}</span>
          </p>
          <h1 className="page-title">{project.title}</h1>
          <p className="page-lead">{project.tagline}</p>
          <ul className="chips page-meta" aria-label="Tech stack">
            {project.stack.map((t) => (
              <li key={t}>
                <TechChip name={t} />
              </li>
            ))}
          </ul>

          {(project.demoUrl || project.repoUrl) && (
            <div className="cs-actions">
              {project.demoUrl && (
                <a href={project.demoUrl} target="_blank" rel="noreferrer" className="btn btn-primary">
                  Buka Demo
                  <ArrowUpRight className="btn-arrow-up" aria-hidden="true" />
                </a>
              )}
              {project.repoUrl && (
                <a href={project.repoUrl} target="_blank" rel="noreferrer" className="btn btn-ghost">
                  Lihat Source Code
                  <ArrowUpRight className="btn-arrow-up" aria-hidden="true" />
                </a>
              )}
            </div>
          )}

          <div className="cs-visual">
            <div className="viz">
              <FlowDiagram spec={project.diagram} />
            </div>
            {project.metrics && project.metrics.length > 0 && (
              <dl className="cs-metrics">
                {project.metrics.map((m) => (
                  <div key={m.label} className="cs-metric">
                    <dt>{m.label}</dt>
                    <dd>{m.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </div>
      </header>

      <div className="wrap">
        {blocks.map((b, i) => (
          <section key={b.id} className="cs-block" aria-labelledby={`cs-${b.id}`}>
            <div className="cs-label">
              <span className="card-num">{pad2(i + 1)}</span>
              <h2 id={`cs-${b.id}`}>{b.title}</h2>
            </div>
            <div>{b.body}</div>
          </section>
        ))}

        {project.images && project.images.length > 0 && (
          <section className="cs-block" aria-labelledby="cs-galeri">
            <div className="cs-label">
              <span className="card-num">{pad2(blocks.length + 1)}</span>
              <h2 id="cs-galeri">Galeri</h2>
            </div>
            <div className="cs-gallery">
              {project.images.map((src, i) => (
                <figure key={src}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt={`${project.title}, tangkapan layar ${i + 1}`} loading="lazy" />
                </figure>
              ))}
            </div>
          </section>
        )}

        <nav className="next-grid cs-next" aria-label="Bacaan lanjutan">
          {post && (
            <Link href={`/blog/${post.slug}`} className="card card-link next-card" data-spot>
              <div className="card-body">
                <span className="kicker">Proses lengkapnya di blog</span>
                <span className="card-title">{post.title}</span>
                <span className="card-cta push">
                  Baca tulisan
                  <ArrowUpRight aria-hidden="true" />
                </span>
              </div>
            </Link>
          )}
          {next && next.slug !== project.slug && (
            <Link href={`/projects/${next.slug}`} className="card card-link next-card" data-spot>
              <div className="card-body">
                <span className="kicker">Project berikutnya · {next.num}</span>
                <span className="card-title">{next.title}</span>
                <p className="card-text">{next.tagline}</p>
                <span className="card-cta push">
                  Buka case study
                  <ArrowUpRight aria-hidden="true" />
                </span>
              </div>
            </Link>
          )}
        </nav>

        <div className="cta-strip" style={{ marginTop: "clamp(48px, 6vw, 80px)" }}>
          <p className="cta-strip-title">
            Butuh sistem seperti ini? <span className="muted">Mari diskusikan.</span>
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
