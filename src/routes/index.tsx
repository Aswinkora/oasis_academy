import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpenCheck, ClipboardCheck, Sparkles, Users } from "lucide-react";

import { Button } from "@/components/ui/button";
import { AboutSection } from "@/components/site/AboutSection";
import { ClassCard } from "@/components/site/ClassCard";
import { CtaBanner } from "@/components/site/CtaBanner";
import { GalleryGrid } from "@/components/site/GalleryGrid";
import { SectionHeading } from "@/components/site/SectionHeading";
import { TeachersSection } from "@/components/site/TeachersSection";
import { TestimonialsSection } from "@/components/site/TestimonialsSection";
import { TimetableView } from "@/components/site/TimetableView";
import { WhyChoose } from "@/components/site/WhyChoose";
import { academy, classes } from "@/config/academy";
import { images } from "@/config/gallery";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Oasis Academy — Learn Today. Lead Tomorrow. | Tuition for Classes 5–10" },
      {
        name: "description",
        content:
          "Oasis Academy is a tuition centre for Classes 5 to 10 offering concept-based learning, individual attention, regular tests and revision. Admissions open.",
      },
      { property: "og:title", content: "Oasis Academy — Learn Today. Lead Tomorrow." },
      {
        property: "og:description",
        content: "Concept-based tuition for Classes 5 to 10 with individual attention and regular tests.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

const stats = [
  { icon: Users, label: "Small batches" },
  { icon: BookOpenCheck, label: "Concept-first teaching" },
  { icon: ClipboardCheck, label: "Regular tests" },
];

function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy-deep text-primary-foreground">
        <img
          src={images.hero}
          alt="Teacher explaining maths on a whiteboard to attentive students"
          className="absolute inset-0 -z-20 h-full w-full object-cover"
          fetchPriority="high"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-hero" aria-hidden="true" />
        <div className="mx-auto max-w-7xl px-4 pb-28 pt-20 sm:px-6 sm:pt-28 lg:px-8 lg:pb-36 lg:pt-32">
          <div className="max-w-2xl">
            <p className="animate-rise inline-flex items-center gap-2 rounded-full border border-gold/40 bg-primary-foreground/10 px-4 py-1.5 text-sm font-medium text-gold backdrop-blur-sm">
              <Sparkles className="h-4 w-4" aria-hidden="true" /> Welcome to Oasis Academy
            </p>
            <h1 className="animate-rise mt-6 text-balance text-5xl font-semibold leading-[1.05] [animation-delay:80ms] sm:text-6xl lg:text-7xl">
              Learn Today.
              <br />
              <span className="text-gold">Lead Tomorrow.</span>
            </h1>
            <p className="animate-rise mt-6 max-w-xl text-lg leading-relaxed text-primary-foreground/85 [animation-delay:160ms]">
              {academy.intro}
            </p>
            <div className="animate-rise mt-9 flex flex-col gap-3 [animation-delay:240ms] sm:flex-row">
              <Button asChild variant="gold" size="xl">
                <Link to="/classes">
                  Explore Classes <ArrowRight />
                </Link>
              </Button>
              <Button asChild variant="outline-light" size="xl">
                <Link to="/admission">Enquire Now</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Highlight strip */}
      <div className="relative z-10 mx-auto -mt-12 max-w-5xl px-4 sm:px-6">
        <ul className="grid gap-3 rounded-3xl border bg-card p-4 shadow-lift sm:grid-cols-3 sm:p-5">
          {stats.map((s) => (
            <li key={s.label} className="flex items-center gap-3 rounded-2xl px-3 py-2">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold-soft text-primary">
                <s.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="font-semibold text-primary">{s.label}</span>
            </li>
          ))}
        </ul>
      </div>

      <AboutSection />

      {/* Classes */}
      <section className="bg-secondary py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our classes"
            title="Tuition for Classes 5 to 10"
            description="Each class follows a clear plan with subject-wise teaching, practice and regular assessment."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {classes.map((c) => (
              <ClassCard key={c.grade} info={c} />
            ))}
          </div>
        </div>
      </section>

      <WhyChoose />

      {/* Timetable preview */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Class timetable"
            title="Batches that fit your child's day"
            description="Morning and evening batches for every class. Final timings will be updated soon."
          />
          <div className="mt-10">
            <TimetableView compact />
          </div>
          <div className="mt-8 text-center">
            <Button asChild variant="outline-navy" size="pill">
              <Link to="/timetable">
                View full timetable <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <TeachersSection />

      {/* Gallery preview */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Gallery"
            title="Life at Oasis Academy"
            description="A glimpse of our classrooms, learning activities and student celebrations."
          />
          <div className="mt-12">
            <GalleryGrid limit={3} showFilters={false} />
          </div>
          <div className="mt-8 text-center">
            <Button asChild variant="outline-navy" size="pill">
              <Link to="/gallery">
                See all photos <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <TestimonialsSection />
      <CtaBanner />
    </>
  );
}
