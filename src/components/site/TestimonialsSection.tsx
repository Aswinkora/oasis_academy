import { Quote } from "lucide-react";

import { testimonials } from "@/config/academy";
import { Editable } from "./Editable";
import { SectionHeading } from "./SectionHeading";

export function TestimonialsSection() {
  const hasPlaceholders = testimonials.some((t) => t.isPlaceholder);
  return (
    <section className="bg-secondary py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Parent & student feedback"
          title="What families say about us"
          description={
            hasPlaceholders
              ? "Genuine feedback from our parents and students will appear here soon."
              : "Kind words from the parents and students of Oasis Academy."
          }
        />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <figure
              key={i}
              className="reveal relative flex flex-col rounded-3xl border bg-card p-7 shadow-soft"
            >
              <Quote className="h-8 w-8 text-gold" aria-hidden="true" />
              <blockquote className="mt-4 flex-1 text-base leading-relaxed text-foreground/85">
                <Editable value={t.quote} />
              </blockquote>
              <figcaption className="mt-6 border-t pt-4">
                <p className="font-semibold text-primary">
                  <Editable value={t.name} />
                </p>
                <p className="text-sm text-muted-foreground">
                  <Editable value={t.role} />
                </p>
              </figcaption>
              {t.isPlaceholder ? (
                <span className="absolute right-5 top-5 rounded-full bg-gold-soft px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-gold-foreground">
                  Sample
                </span>
              ) : null}
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
