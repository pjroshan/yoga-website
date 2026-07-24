"use client";

import { FeaturedPost } from "@/components/blog/FeaturedPost";
import { PostCard } from "@/components/blog/PostCard";
import { CardSkeleton } from "@/components/ui/Skeleton";
import { blogCategories, type BlogPostMeta } from "@/lib/blog-types";
import { cn } from "@/lib/utils";
import { Search } from "lucide-react";
import { useDeferredValue, useMemo, useState, useTransition } from "react";

export function BlogExplorer({ posts }: { posts: BlogPostMeta[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All");
  const [isPending, startTransition] = useTransition();
  const deferredQuery = useDeferredValue(query);

  const featured = posts.find((p) => p.featured) || posts[0];

  const filtered = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    return posts.filter((post) => {
      if (featured && post.slug === featured.slug && category === "All" && !q) {
        return false;
      }
      const matchesCategory = category === "All" || post.category === category;
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.description.toLowerCase().includes(q) ||
        post.tags.some((tag) => tag.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });
  }, [posts, deferredQuery, category, featured]);

  return (
    <div className="space-y-10">
      {featured && category === "All" && !query ? <FeaturedPost post={featured} /> : null}

      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Blog categories">
          {["All", ...blogCategories].map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => startTransition(() => setCategory(item))}
              className={cn(
                "rounded-xl px-3.5 py-2 text-sm font-medium transition",
                category === item
                  ? "bg-primary text-primary-foreground"
                  : "border border-border bg-card text-muted hover:text-foreground"
              )}
            >
              {item}
            </button>
          ))}
        </div>

        <label className="relative block w-full lg:max-w-xs">
          <span className="sr-only">Search articles</span>
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
            aria-hidden
          />
          <input
            type="search"
            value={query}
            onChange={(e) => startTransition(() => setQuery(e.target.value))}
            placeholder="Search articles…"
            className="w-full rounded-xl border border-border bg-background py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/30"
          />
        </label>
      </div>

      {isPending ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true">
          <CardSkeleton />
          <CardSkeleton />
          <CardSkeleton />
        </div>
      ) : filtered.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      ) : (
        <p className="rounded-2xl border border-border bg-card p-8 text-center text-muted">
          No articles match your search. Try another keyword or category.
        </p>
      )}
    </div>
  );
}
