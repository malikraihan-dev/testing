import { findTech } from "@/data/tech";

// Logo tech dari public/icons/. Nama yang tidak terdaftar di data/tech.ts → tidak dirender.
export function TechIcon({ name, size = 16, eager = false }: { name: string; size?: number; eager?: boolean }) {
  const tech = findTech(name);
  if (!tech) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/icons/${tech.icon}`}
      alt=""
      width={Math.round(size * tech.ratio)}
      height={size}
      className={`tech-ic${tech.ink ? " is-ink" : ""}`}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
    />
  );
}

// Chip tag teknologi; pakai logo kalau tersedia, kalau tidak teks saja.
export default function TechChip({ name }: { name: string }) {
  return (
    <span className="chip">
      <TechIcon name={name} size={13} />
      {name}
    </span>
  );
}
