"use client";

import { useMemo, useState } from "react";

import { Image } from "@/components/primitives";
import { Badge } from "@/components/ui/badge";
import type { GalleryItem } from "@/lib/schema";

type GalleryExplorerProps = {
  items: GalleryItem[];
  allLabel: string;
};

export function GalleryExplorer({ items, allLabel }: GalleryExplorerProps) {
  const [category, setCategory] = useState(allLabel);

  const categories = useMemo(
    () => [allLabel, ...Array.from(new Set(items.map((i) => i.category)))],
    [items, allLabel],
  );

  const filtered = useMemo(
    () => (category === allLabel ? items : items.filter((i) => i.category === category)),
    [items, category, allLabel],
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter gallery by category">
        {categories.map((cat) => {
          const active = cat === category;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              aria-pressed={active}
              className={`min-h-10 rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
                active
                  ? "border-primary bg-primary text-primary-foreground"
                  : "bg-card text-foreground hover:border-primary/60"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <figure
            key={item.src}
            className="overflow-hidden rounded-2xl border bg-card shadow-sm"
          >
            <div className="relative aspect-4/3 w-full overflow-hidden bg-muted">
              <Image
                image={item}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="h-full w-full object-cover"
              />
              <Badge className="absolute top-3 left-3 bg-background/90 text-foreground hover:bg-background/90">
                {item.category}
              </Badge>
            </div>
            <figcaption className="p-4">
              <p className="font-heading text-base font-semibold">{item.title}</p>
              {item.caption ? (
                <p className="mt-1 text-xs text-muted-foreground">{item.caption}</p>
              ) : null}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
