import type { BlogPostMeta } from "@/lib/blog-types";
import Image from "next/image";
import Link from "next/link";

export function PostCard({ post }: { post: BlogPostMeta }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-soft)] transition hover:-translate-y-1">
      <Link href={`/blog/${post.slug}`} className="relative block h-44">
        <Image
          src={post.cover}
          alt={post.title}
          fill
          className="object-cover"
          sizes="(max-width:768px) 100vw, 33vw"
        />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">
          {post.category}
        </p>
        <h3 className="mt-2 text-lg font-semibold text-foreground">
          <Link href={`/blog/${post.slug}`} className="hover:text-primary">
            {post.title}
          </Link>
        </h3>
        <p className="mt-2 flex-1 text-sm text-muted">{post.description}</p>
        <p className="mt-4 text-xs text-muted">
          {new Date(post.date).toLocaleDateString("en-IN", {
            month: "short",
            day: "numeric",
            year: "numeric",
          })}{" "}
          · {post.readingTime}
        </p>
      </div>
    </article>
  );
}
