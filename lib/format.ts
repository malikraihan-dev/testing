/** "2025-07-30" → "30 Juli 2025". String kosong/invalid dikembalikan apa adanya. */
export function formatDate(date: string): string {
  if (!date) return "";
  const d = new Date(date);
  if (Number.isNaN(d.getTime())) return date;
  return d.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

/** 3 → "03" */
export function pad2(n: number): string {
  return String(n).padStart(2, "0");
}
