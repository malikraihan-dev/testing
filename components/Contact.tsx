import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { profile, whatsappUrl, mailtoUrl } from "@/data/profile";

// Section "Kontak". Semua data kontak dari data/profile.ts.
const rows = [
  { num: "01", label: "Email", value: profile.email, href: mailtoUrl, icon: "mail" as const, external: false },
  { num: "02", label: "WhatsApp", value: profile.whatsapp.display, href: whatsappUrl, icon: "whatsapp-icon.svg", external: true },
  { num: "03", label: "GitHub", value: profile.github.handle, href: profile.github.url, icon: "github.svg", ink: true, external: true },
  { num: "04", label: "LinkedIn", value: profile.linkedin.handle, href: profile.linkedin.url, icon: "linkedin-icon.svg", external: true },
];

const info = [
  {
    label: "Availability",
    text: "Terbuka untuk project kolaborasi, internship, dan freelance di bidang ML dan engineering.",
  },
  { label: "Location", text: `${profile.location} · Remote worldwide` },
  { label: "Response Time", text: "Dalam 24 jam, via WhatsApp atau email" },
];

export default function Contact() {
  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="wrap">
        <SectionHeader
          num="07"
          kicker="Kontak"
          titleId="contact-title"
          titleClassName="contact-title"
          introClassName="contact-intro"
          hideBigNum
          title={
            <>
              Mari <em>berkolaborasi.</em>
            </>
          }
          intro="Terbuka untuk internship, project kolaborasi, dan freelance di bidang machine learning, IoT, dan otomasi. Ceritakan project Anda, saya membalas dalam 24 jam."
          aside={
            <div className="contact-actions" style={{ marginTop: 12 }}>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                <MessageCircle aria-hidden="true" />
                Chat via WhatsApp
              </a>
              <a href={mailtoUrl} className="btn btn-ghost">
                <Mail aria-hidden="true" />
                Kirim Email
              </a>
            </div>
          }
        />

        <ul className="contact-list">
          {rows.map((r) => (
            <li key={r.num}>
              <a
                href={r.href}
                className="contact-row"
                {...(r.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                <span className="contact-num">{r.num}</span>
                <span className="contact-icon" aria-hidden="true">
                  {r.icon === "mail" ? (
                    <Mail />
                  ) : (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={`/icons/${r.icon}`} alt="" width={18} height={18} className={r.ink ? "tech-ic is-ink" : undefined} />
                  )}
                </span>
                <span className="contact-label">{r.label}</span>
                <span className="contact-value">{r.value}</span>
                <ArrowUpRight className="contact-arrow" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>

        <div className="info-grid">
          {info.map((i) => (
            <div key={i.label}>
              <p className="info-label">{i.label}</p>
              <p className="info-text">{i.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
