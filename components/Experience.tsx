import SectionHeader from "./SectionHeader";
import TechChip from "./TechChip";
import { experience } from "@/data/experience";

// Section "Pengalaman" (timeline vertikal). Data: data/experience.ts
export default function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <div className="wrap split">
        <div className="split-head">
          <SectionHeader
            num="04"
            kicker="Pengalaman"
            titleId="experience-title"
            title="Perjalanan profesional & belajar."
            intro="Kuliah, kerja di industri, bootcamp, dan organisasi: tempat saya mengasah skill teknis sekaligus cara bekerja dalam tim."
          />
        </div>

        <ol className="timeline">
          {experience.map((e) => (
            <li key={e.num} className={`tl-item${e.current ? " is-current" : ""}`}>
              <div className="tl-meta">
                <span className="tl-period">{e.period}</span>
                <span className="tl-type">{e.type}</span>
              </div>
              <div className="tl-rail" aria-hidden="true">
                <span className="tl-node" />
              </div>
              <div className="tl-body">
                <h3 className="tl-role">{e.role}</h3>
                <p className="tl-org">{e.org}</p>
                <p className="tl-desc">{e.desc}</p>
                <ul className="chips">
                  {e.tech.map((t) => (
                    <li key={t}>
                      <TechChip name={t} />
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
