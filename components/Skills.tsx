import SectionHeader from "./SectionHeader";
import { TechIcon } from "./TechChip";
import { skillAreas } from "@/data/skills";

// Section "Keahlian": empat bidang kerja, masing-masing dengan tool yang benar-benar dipakai.
// Data: data/skills.ts. (Strip logo berjalan ada di TechMarquee.tsx.)
export default function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="wrap">
        <SectionHeader
          num="02"
          kicker="Keahlian"
          titleId="skills-title"
          title={
            <>
              Empat bidang yang saya kerjakan. <span className="muted">Masing-masing punya project nyata.</span>
            </>
          }
          intro="Dari model machine learning sampai sensor di meja lab, ini bidang yang saya pelajari dan sudah saya terapkan di project, lengkap dengan tool yang dipakai."
        />

        <div className="skills-grid">
          {skillAreas.map((area) => (
            <article key={area.num} className="card" data-spot>
              <div className="card-body">
                <div className="card-meta">
                  <span className="card-num">{area.num}</span>
                  <span className="tool-names">{area.tools.length} tools</span>
                </div>
                <div className="tool-row" aria-hidden="true">
                  {area.tools.map((t) => (
                    <span key={t} className="tool">
                      <TechIcon name={t} size={26} />
                    </span>
                  ))}
                </div>
                <h3 className="card-title">{area.title}</h3>
                <p className="card-text">{area.summary}</p>
                <ul className="points">
                  {area.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <p className="tool-names push">{area.tools.join(" · ")}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
