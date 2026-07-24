"use client";

import { galleryItems, type GalleryItem } from "@/lib/data/gallery";
import { cn } from "@/lib/utils";
import { X } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

const categories = [
  "All",
  "Yoga sessions",
  "Meditation",
  "Sound healing",
  "Events",
  "Healthy food",
  "Nature",
] as const;

export function MasonryGrid() {
  const [filter, setFilter] = useState<(typeof categories)[number]>("All");
  const [active, setActive] = useState<GalleryItem | null>(null);

  const items =
    filter === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === filter);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [active]);

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Gallery categories">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setFilter(category)}
            className={cn(
              "rounded-xl px-3.5 py-2 text-sm font-medium transition",
              filter === category
                ? "bg-primary text-primary-foreground"
                : "border border-border bg-card text-muted hover:text-foreground"
            )}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActive(item)}
            className="group mb-4 block w-full break-inside-avoid overflow-hidden rounded-2xl border border-border bg-card text-left shadow-[var(--shadow-soft)] transition hover:-translate-y-1"
          >
            <div
              className={cn(
                "relative w-full",
                item.aspect === "tall" && "aspect-[3/4]",
                item.aspect === "wide" && "aspect-[16/10]",
                item.aspect === "square" && "aspect-square"
              )}
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover transition duration-500 group-hover:scale-105"
                sizes="(max-width:768px) 100vw, 33vw"
              />
            </div>
            <div className="p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                {item.category}
              </p>
              <p className="mt-1 font-medium text-foreground">{item.title}</p>
            </div>
          </button>
        ))}
      </div>

      {active ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
          onClick={() => setActive(null)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-2xl bg-card"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close lightbox"
              className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-background/90 text-foreground"
              onClick={() => setActive(null)}
            >
              <X className="h-5 w-5" />
            </button>
            <div className="relative aspect-[16/10] w-full">
              <Image
                src={active.image}
                alt={active.title}
                fill
                className="object-cover"
                sizes="90vw"
              />
            </div>
            <div className="p-5">
              <p className="text-sm text-primary">{active.category}</p>
              <h3 className="text-xl font-semibold text-foreground">{active.title}</h3>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
