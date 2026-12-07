import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import { CtaBanner } from "@/components/site/CtaBanner";
import { PageHero } from "@/components/site/PageHero";
import { classes } from "@/config/academy";

export const Route = createFileRoute("/classes")({
  head: () => ({
    meta: [
      { title: "Tuition Classes 5 to 10 & SSLC Coaching — Oasis Academy Vavanoor" },
      {
        name: "description",
        content:
          "Explore tuition programmes for Classes 5 to 10 in Vavanoor. Morning batches for high school (8–10) and evening batches for UP school (5–7).",
      },
      { property: "og:title", content: "Classes 5 to 10 & SSLC Tuition — Oasis Academy" },
      {
        property: "og:description",
        content: "Subjects, batches and learning focus for Classes 5–10 in Vavanoor.",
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
                className="inline-flex rounded-md border border-primary/20 bg-card px-4 py-2 text-sm font-medium text-primary transition-colors hover:border-primary"
              >
                {c.title}
              </a>
            </li>
          ))}
        </ul>
      </PageHero>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6 lg:px-8">
          {classes.map((c) => (
            <article
              key={c.grade}
              id={`class-${c.grade}`}
              className="reveal grid scroll-mt-28 gap-8 overflow-hidden rounded-xl border bg-card p-6 sm:p-10 md:grid-cols-[200px_1fr]"
            >
              <div
                className="flex flex-col items-center justify-center rounded-lg bg-secondary p-6 text-center text-primary"
              >
                <span className="text-xs font-semibold uppercase tracking-[0.2em] opacity-80">Class</span>
                <span className="font-display text-7xl font-medium leading-none text-gold">{c.grade}</span>
                <span className="mt-2 text-sm font-medium opacity-90">{c.stage}</span>
              </div>
              <div>
                <h2 className="text-3xl font-medium text-primary">{c.title}</h2>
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
