import { Award, ArrowUpRight } from "lucide-react";
import SectionHeader from "./SectionHeader";
import TechChip from "./TechChip";
import { certifications } from "@/data/certifications";

// Section "Sertifikasi". Hover ditangani CSS (.card:hover), jadi tidak perlu "use client".
// Data: data/certifications.ts — isi credentialUrl supaya tombol "Lihat Sertifikat" muncul.
export function CertificationSection() {
  return (
    <section id="certifications" className="section" aria-labelledby="certifications-title">
      <div className="wrap">
        <SectionHeader
          num="05"
          kicker="Sertifikasi"
          titleId="certifications-title"
          title="Sertifikasi & pelatihan."
          intro="Program terstruktur dari Dicoding dan MySkill untuk memperdalam machine learning dan otomasi workflow."
        />

        <div className="certs-grid">
          {certifications.map((cert) => (
            <article key={cert.title} className="card" data-spot>
              <div className="card-body">
                <div className="card-meta">
                  <span className="cert-icon">
                    <Award aria-hidden="true" strokeWidth={1.5} />
                  </span>
                  <span className="cert-year">{cert.year}</span>
                </div>
                <h3 className="card-title">{cert.title}</h3>
                <p className="cert-issuer">{cert.issuer}</p>
                <ul className="chips push">
                  {cert.skills.map((s) => (
                    <li key={s}>
                      <TechChip name={s} />
                    </li>
                  ))}
                </ul>
                {cert.credentialUrl && (
                  <a href={cert.credentialUrl} target="_blank" rel="noreferrer" className="cert-link">
                    <span className="link">Lihat Sertifikat</span>
                    <ArrowUpRight width={14} height={14} aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
