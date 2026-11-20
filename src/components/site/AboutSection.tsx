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
    <section className="py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div className="reveal relative">
          <img
            src={images.about}
            alt="A bright, quiet study room at a tuition centre"
            loading="lazy"
            className="aspect-[4/5] w-full rounded-xl object-cover sm:aspect-[4/3]"
          />
        </div>

        <div>
          <SectionHeading
            align="left"
            eyebrow={showLink ? "About us" : "Who we are"}
            title={
              <>
                A place where students <em className="text-primary-soft">understand</em>, not just memorise
              </>
            }
            description="Oasis Academy is a dedicated tuition centre for students from Classes 5 to 10. We combine patient teaching with structured practice so that every child builds strong foundations and the confidence to do well."
          />
          <div className="mt-8 space-y-4">
            {pillars.map((p) => (
              <div key={p.title} className="reveal flex gap-4 border-t pt-5">
                <p.icon className="mt-0.5 h-5 w-5 shrink-0 text-gold" strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <h3 className="font-sans text-base font-semibold text-primary">{p.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
                </div>
              </div>
            ))}
          </div>
          {showLink ? (
            <Button asChild variant="solid" size="xl" className="mt-8">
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
