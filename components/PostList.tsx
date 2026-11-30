import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { BlogPostMeta } from "@/lib/types";
import { formatDate, pad2 } from "@/lib/format";

// Daftar artikel; dipakai di homepage (BlogPreview, judul h3) dan /blog (judul h2).
export default function PostList({ posts, level = "h3" }: { posts: BlogPostMeta[]; level?: "h2" | "h3" }) {
  const Heading = level;

  if (posts.length === 0) {
    return <p className="empty-note">Belum ada artikel. Segera hadir.</p>;
  }

  return (
    <ul className="post-list">
      {posts.map((post, i) => (
        <li key={post.slug}>
          <Link href={`/blog/${post.slug}`} className="post-row">
            <span className="post-num">{pad2(i + 1)}</span>
            <div>
              <Heading className="post-title">
                <span>{post.title}</span>
              </Heading>
              <p className="post-desc">{post.description}</p>
              <div className="post-meta">
                {post.date && <time dateTime={post.date}>{formatDate(post.date)}</time>}
                <span aria-hidden="true">·</span>
                <span>{post.readTime} read</span>
                {post.tags.map((tag) => (
                  <span key={tag} className="chip">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <ArrowUpRight className="post-arrow" aria-hidden="true" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
