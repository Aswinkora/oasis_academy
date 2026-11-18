import { useState } from "react";

import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { gallery, type GalleryCategory, type GalleryItem } from "@/config/gallery";
import { cn } from "@/lib/utils";

const categories: ("All" | GalleryCategory)[] = ["All", "Classroom", "Activities", "Events"];

export function GalleryGrid({ limit, showFilters = true }: { limit?: number; showFilters?: boolean }) {
  const [filter, setFilter] = useState<(typeof categories)[number]>("All");
  const [active, setActive] = useState<GalleryItem | null>(null);
  const items = gallery.filter((g) => filter === "All" || g.category === filter).slice(0, limit);

  return (
    <div>
      {showFilters ? (
        <div role="group" aria-label="Filter photos" className="flex flex-wrap justify-center gap-2">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setFilter(c)}
              aria-pressed={filter === c}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                filter === c
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-foreground/80 hover:border-primary/40 hover:text-primary",
              )}
            >
              {c}
            </button>
          ))}
        </div>
      ) : null}

      <ul className={cn("grid gap-4 sm:grid-cols-2 lg:grid-cols-3", showFilters && "mt-8")}>
        {items.map((g, i) => (
          <li key={g.src + i} className={cn("reveal", i === 0 && !limit && "sm:col-span-2 sm:row-span-2")}>
            <button
              type="button"
              onClick={() => setActive(g)}
              className="group relative block h-full w-full overflow-hidden rounded-3xl bg-muted text-left shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-label={`View photo: ${g.caption}`}
            >
              <img
                src={g.src}
                alt={g.alt}
                loading="lazy"
                className="aspect-[4/3] h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-navy-deep/85 to-transparent p-5 pt-16">
                <span className="font-display text-lg font-semibold text-primary-foreground">{g.caption}</span>
                <span className="rounded-full bg-gold px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-gold-foreground">
                  {g.category}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <Dialog open={!!active} onOpenChange={(o) => !o && setActive(null)}>
        <DialogContent className="max-w-4xl overflow-hidden border-0 bg-card p-0 [&>button]:rounded-full [&>button]:bg-card [&>button]:p-1.5 [&>button]:opacity-100 [&>button]:shadow-soft">
          <DialogTitle className="sr-only">{active?.caption}</DialogTitle>
          {active ? (
            <figure>
              <img src={active.src} alt={active.alt} className="max-h-[75vh] w-full object-cover" />
              <figcaption className="px-6 py-4 font-display text-lg text-primary">{active.caption}</figcaption>
            </figure>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}
