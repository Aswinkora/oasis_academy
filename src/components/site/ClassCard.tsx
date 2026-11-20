import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import type { ClassInfo } from "@/config/academy";

export function ClassCard({ info }: { info: ClassInfo }) {
  return (
    <article className="reveal group flex flex-col rounded-xl border bg-card p-8 transition-colors hover:border-primary/30">
      <div className="flex items-baseline justify-between">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-soft">{info.stage}</p>
        <span className="font-display text-4xl font-medium leading-none text-gold">{String(info.grade).padStart(2, "0")}</span>
      </div>
      <h3 className="mt-6 text-2xl font-medium text-primary">{info.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{info.description}</p>
      <p className="mt-5 text-sm text-foreground/80">
        <span className="font-semibold text-primary">Subjects: </span>
        {info.subjects.join(" · ")}
      </p>
      <div className="mt-auto pt-8">
        <Link
          to="/classes"
          hash={`class-${info.grade}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-primary underline-offset-4 hover:underline"
        >
          Learn More <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
