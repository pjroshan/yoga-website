import { Button } from "@/components/ui/Button";
import type { BlogPostMeta } from "@/lib/blog-types";
import Image from "next/image";
import Link from "next/link";

export function FeaturedPost({ post }: { post: BlogPostMeta }) {
  return (
    <article className="overflow-hidden rounded-3xl border border-border bg-card shadow-[var(--shadow-soft)] lg:grid lg:grid-cols-2">
      <div className="relative min-h-64">
        <Image
          src={post.cover}
          alt={post.title}
          fill
          className="object-cover"
          sizes="(max-width:1024px) 100vw, 50vw"
          priority
        />
      </div>
      <div className="flex flex-col justify-center p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">
          Featured · {post.category}
        </p>
        <h2 className="mt-3 text-2xl font-bold text-foreground sm:text-3xl">
          <Link href={`/blog/${post.slug}`} className="hover:text-primary">
            {post.title}
          </Link>
        </h2>
        <p className="mt-3 text-muted">{post.description}</p>
        <p className="mt-4 text-sm text-muted">
          {new Date(post.date).toLocaleDateString("en-IN", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}{" "}
          · {post.readingTime}
        </p>
        <Button href={`/blog/${post.slug}`} className="mt-6 w-fit">
          Read Article
        </Button>
      </div>
    </article>
  );
}
