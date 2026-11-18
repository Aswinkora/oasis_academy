import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import { CtaBanner } from "@/components/site/CtaBanner";
import { PageHero } from "@/components/site/PageHero";
import { classes } from "@/config/academy";

export const Route = createFileRoute("/classes")({
  head: () => ({
    meta: [
      { title: "Classes 5 to 10 — Subjects & Programmes | Oasis Academy" },
      {
        name: "description",
        content:
          "Explore Oasis Academy's tuition for Classes 5, 6, 7, 8, 9 and 10 — subjects covered, learning focus and how each class is taught.",
      },
      { property: "og:title", content: "Classes 5 to 10 at Oasis Academy" },
      {
        property: "og:description",
        content: "Subjects and learning focus for every class from 5 to 10.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ClassesPage,
});

function ClassesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our classes"
        title="Tuition for every step from Class 5 to Class 10"
        description="Subject-wise teaching, practice and regular tests tailored to each stage of school."
      >
        <ul className="flex flex-wrap gap-2">
          {classes.map((c) => (
            <li key={c.grade}>
              <a
                href={`#class-${c.grade}`}
                className="inline-flex rounded-full border border-primary-foreground/25 bg-primary-foreground/5 px-4 py-2 text-sm font-medium transition-colors hover:border-gold hover:text-gold"
              >
                {c.title}
              </a>
            </li>
          ))}
        </ul>
      </PageHero>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6 lg:px-8">
          {classes.map((c, i) => (
            <article
              key={c.grade}
              id={`class-${c.grade}`}
              className="reveal grid scroll-mt-28 gap-8 overflow-hidden rounded-[2rem] border bg-card p-6 shadow-soft sm:p-10 md:grid-cols-[200px_1fr]"
            >
              <div
                className={
                  i % 2 === 0
                    ? "flex flex-col items-center justify-center rounded-3xl bg-gradient-navy p-6 text-center text-primary-foreground"
                    : "flex flex-col items-center justify-center rounded-3xl bg-gradient-gold p-6 text-center text-gold-foreground"
                }
              >
                <span className="text-xs font-semibold uppercase tracking-[0.2em] opacity-80">Class</span>
                <span className="font-display text-7xl font-semibold leading-none">{c.grade}</span>
                <span className="mt-2 text-sm font-medium opacity-90">{c.stage}</span>
              </div>
              <div>
                <h2 className="text-3xl font-semibold text-primary">{c.title}</h2>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">{c.description}</p>
                <div className="mt-6 grid gap-6 sm:grid-cols-2">
                  <div>
                    <h3 className="flex items-center gap-2 font-sans text-sm font-semibold uppercase tracking-wider text-foreground/70">
                      <BookOpen className="h-4 w-4 text-gold" aria-hidden="true" /> Subjects
                    </h3>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {c.subjects.map((s) => (
                        <li key={s} className="rounded-full bg-secondary px-3 py-1.5 text-sm font-medium text-secondary-foreground">
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-sans text-sm font-semibold uppercase tracking-wider text-foreground/70">Focus areas</h3>
                    <ul className="mt-3 space-y-2">
                      {c.highlights.map((h) => (
                        <li key={h} className="flex items-center gap-2 text-sm">
                          <Check className="h-4 w-4 text-success" aria-hidden="true" /> {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button asChild variant="gold" size="pill">
                    <Link to="/admission" search={{ class: c.grade }}>
                      Enquire for {c.title} <ArrowRight />
                    </Link>
                  </Button>
                  <Button asChild variant="outline-navy" size="pill">
                    <Link to="/timetable">See timings</Link>
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
