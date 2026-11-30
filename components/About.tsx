import SectionHeader from "./SectionHeader";
import CountUp from "./CountUp";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";

const stats = [
  { label: "Project", value: projects.length },
  { label: "Tahun Pengalaman", value: 2 },
  { label: "Organisasi Aktif", value: 2 },
];

const facts = [
  { label: "Kampus", value: profile.campus },
  { label: "Program", value: profile.program },
  { label: "Lokasi", value: profile.location },
  { label: "Angkatan", value: profile.since },
  { label: "Fokus", value: "ML · IoT · Automation" },
];

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="wrap">
        <SectionHeader
          num="01"
          kicker="Tentang Saya"
          titleId="about-title"
          title={
            <>
              Engineer di persimpangan hardware, data, dan AI.
            </>
          }
          intro="Kenalan singkat: latar belakang saya, cara saya bekerja, dan hal yang sedang saya dalami sekarang."
        />

        <div className="about-grid">
          <div>
            <div className="portrait">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/foto.jpg" alt={`Foto ${profile.fullName}`} width={945} height={1259} loading="lazy" />
            </div>
            <dl className="facts">
              {facts.map((f) => (
                <div key={f.label} className="fact">
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <p className="about-lead">
              Mahasiswa {profile.program} di {profile.campus}.{" "}
              <span className="muted">
                Saya percaya teknologi yang baik bekerja dengan presisi: bukan sekadar berfungsi, tapi memberi dampak
                yang terukur.
              </span>
            </p>

            <div className="about-text">
              <p>
                Aktif di HIMAVO Micro IT dan berpengalaman sebagai Project Manager di berbagai project kelompok. Fokus
                saya ada di machine learning, otomasi sistem, dan pengembangan solusi IoT yang fungsional.
              </p>
              <p>
                Di luar kampus, saya membawa pengalaman ini ke dunia kerja: mengembangkan sistem backend berbasis Java
                &amp; Spring Boot selama bekerja di industri asuransi, sekaligus memperdalam machine learning lewat
                bootcamp AI Engineer.
              </p>
              <p>
                Dengan pendekatan yang disiplin terhadap data dan sistem, saya terus mendorong diri untuk membangun
                solusi yang tidak hanya bekerja, tetapi bekerja dengan baik.
              </p>
            </div>

            <dl className="stats">
              {stats.map((s) => (
                <div key={s.label} className="stat">
                  <dd className="stat-value">
                    <CountUp to={s.value} />
                  </dd>
                  <dt className="stat-label">{s.label}</dt>
                </div>
              ))}
            </dl>

            <blockquote className="quote">
              <p>
                &ldquo;Teknologi terbaik adalah yang tidak terlihat. Ia hanya bekerja, dengan presisi yang konsisten,
                setiap saat.&rdquo;
              </p>
              <footer>— Malik, Statement of Intent</footer>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
