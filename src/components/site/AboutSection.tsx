import { Link } from "@tanstack/react-router";
import { ArrowRight, Compass, Home, Target } from "lucide-react";

import { Button } from "@/components/ui/button";
import { images } from "@/config/gallery";
import { SectionHeading } from "./SectionHeading";

const pillars = [
  {
    icon: Compass,
    title: "Our teaching approach",
    text: "Clear explanations, real-life examples and step-by-step practice so concepts truly make sense.",
  },
  {
    icon: Home,
    title: "Our learning environment",
    text: "A calm, safe and encouraging space where students feel comfortable asking questions.",
  },
  {
    icon: Target,
    title: "Our educational goals",
    text: "Strong fundamentals, confident exam performance and good study habits for life.",
  },
];

export function AboutSection({ showLink = true }: { showLink?: boolean }) {
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div className="reveal relative">
          <div className="absolute -left-4 -top-4 h-full w-full rounded-[2rem] bg-gold-soft" aria-hidden="true" />
          <img
            src={images.about}
            alt="A bright, quiet study room at a tuition centre"
            loading="lazy"
            className="relative aspect-[4/3] w-full rounded-[2rem] object-cover shadow-lift"
          />
          <div className="animate-float absolute -bottom-6 right-6 rounded-2xl bg-primary px-6 py-4 text-primary-foreground shadow-lift">
            <p className="font-display text-3xl font-semibold text-gold">5 – 10</p>
            <p className="text-xs font-medium uppercase tracking-wider text-primary-foreground/80">Classes we teach</p>
          </div>
        </div>

        <div>
          <SectionHeading
            align="left"
            eyebrow={showLink ? "About us" : "Who we are"}
            title={
              <>
                A place where students <span className="underline-gold">understand</span>, not just memorise
              </>
            }
            description="Oasis Academy is a dedicated tuition centre for students from Classes 5 to 10. We combine patient teaching with structured practice so that every child builds strong foundations and the confidence to do well."
          />
          <div className="mt-8 space-y-4">
            {pillars.map((p) => (
              <div key={p.title} className="reveal flex gap-4 rounded-2xl border bg-card p-5 shadow-soft">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                  <p.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-sans text-base font-semibold text-primary">{p.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
                </div>
              </div>
            ))}
          </div>
          {showLink ? (
            <Button asChild variant="navy" size="xl" className="mt-8">
              <Link to="/about">
                More about us <ArrowRight />
              </Link>
            </Button>
          ) : null}
        </div>
      </div>
    </section>
  );
}
