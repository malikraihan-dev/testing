import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main id="main" tabIndex={-1} className="wrap notfound">
      <p className="notfound-code" aria-hidden="true">
        404
      </p>
      <h1 className="page-title">Halaman tidak ditemukan.</h1>
      <p className="page-lead">Link-nya mungkin sudah berubah atau ada salah ketik. Coba mulai lagi dari beranda.</p>
      <div className="cs-actions">
        <Link href="/" className="btn btn-primary">
          <ArrowLeft aria-hidden="true" />
          Ke Beranda
        </Link>
        <Link href="/blog" className="btn btn-ghost">
          Baca Blog
        </Link>
      </div>
    </main>
  );
}
