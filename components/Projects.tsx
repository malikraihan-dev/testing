import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SectionHeader from "./SectionHeader";
import FlowDiagram from "./FlowDiagram";
import TechChip from "./TechChip";
import { projects } from "@/data/projects";

// Section "Project Pilihan". Setiap kartu membuka case study di /projects/[slug].
// Data (satu sumber untuk kartu + case study): data/projects.ts
export default function Projects() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="wrap">
        <SectionHeader
          num="03"
          kicker="Project Pilihan"
          titleId="projects-title"
          title={
            <>
              Project yang sudah saya bangun. <span className="muted">Dari model NLP sampai sistem IoT.</span>
            </>
          }
          intro={`${projects.length} project end-to-end. Diagram di tiap kartu menunjukkan alur sistemnya; buka kartunya untuk membaca case study lengkap: masalah, pendekatan, arsitektur, dan hasil.`}
        />

        <div className="projects-grid">
          {projects.map((p) => (
            <Link key={p.slug} href={`/projects/${p.slug}`} className="card card-link" data-spot>
              <div className="viz">
                <FlowDiagram spec={p.diagram} />
              </div>
              <div className="card-body">
                <div className="card-meta">
                  <span className="card-num">{p.num}</span>
                  <span className="kicker">{p.category}</span>
                </div>
                <h3 className="card-title">{p.title}</h3>
                <p className="card-text">{p.tagline}</p>
                {p.metrics && p.metrics.length > 0 && (
                  <dl className="mini-metrics">
                    {p.metrics.slice(0, 2).map((m) => (
                      <div key={m.label} className="mini-metric">
                        <dt>{m.label}</dt>
                        <dd>{m.value}</dd>
                      </div>
                    ))}
                  </dl>
                )}
                <div className="card-foot">
                  <ul className="chips">
                    {p.stack.slice(0, 3).map((t) => (
                      <li key={t}>
                        <TechChip name={t} />
                      </li>
                    ))}
                  </ul>
                  <span className="card-cta">
                    Case study
                    <ArrowUpRight aria-hidden="true" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
