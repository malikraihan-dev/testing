import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionHeader from "./SectionHeader";
import PostList from "./PostList";
import type { BlogPostMeta } from "@/lib/types";

// Section "Tulisan" di homepage: 3 artikel terbaru dari posts/*.md.
export default function BlogPreview({ posts }: { posts: BlogPostMeta[] }) {
  return (
    <section id="blog" className="section" aria-labelledby="blog-title">
      <div className="wrap">
        <SectionHeader
          num="06"
          kicker="Tulisan"
          titleId="blog-title"
          title={
            <>
              Catatan dari project. <span className="muted">Angka, kode, dan kesalahannya.</span>
            </>
          }
          intro="Saya menulis proses di balik project: keputusan teknis, hasil yang terukur, dan kesalahan yang jadi pelajaran."
          aside={
            <Link href="/blog" className="btn btn-ghost">
              Semua Tulisan
              <ArrowRight className="btn-arrow" aria-hidden="true" />
            </Link>
          }
        />
        <PostList posts={posts} />
      </div>
    </section>
  );
}
