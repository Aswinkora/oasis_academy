import { Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { ClassInfo } from "@/config/academy";

export function ClassCard({ info }: { info: ClassInfo }) {
  return (
    <article className="reveal group relative flex flex-col overflow-hidden rounded-3xl border bg-card p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
      <div
        className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gold-soft transition-transform duration-500 group-hover:scale-125"
        aria-hidden="true"
      />
      <div className="relative flex items-start justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-navy-soft">{info.stage}</p>
          <h3 className="mt-1 text-2xl font-semibold text-primary">{info.title}</h3>
        </div>
        <span className="font-display text-5xl font-semibold leading-none text-gold">{info.grade}</span>
      </div>

      <p className="relative mt-4 text-sm leading-relaxed text-muted-foreground">{info.description}</p>

      <div className="relative mt-5">
        <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-foreground/70">
          <BookOpen className="h-3.5 w-3.5 text-gold" aria-hidden="true" /> Subjects
        </p>
        <ul className="mt-2.5 flex flex-wrap gap-2">
          {info.subjects.map((s) => (
            <li
              key={s}
              className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground"
            >
              {s}
            </li>
          ))}
        </ul>
      </div>

      <div className="relative mt-auto pt-6">
        <Button asChild variant="outline-navy" size="pill" className="w-full">
          <Link to="/classes" hash={`class-${info.grade}`}>
            Learn More <ArrowRight className="transition-transform group-hover:translate-x-1" />
          </Link>
        </Button>
      </div>
    </article>
  );
}
