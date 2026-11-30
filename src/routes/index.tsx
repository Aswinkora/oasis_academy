import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { AboutSection } from "@/components/site/AboutSection";
import { ClassCard } from "@/components/site/ClassCard";
import { CtaBanner } from "@/components/site/CtaBanner";
// import { FaqSection } from "@/components/site/FaqSection";
import { SectionHeading } from "@/components/site/SectionHeading";
import { TeachersSection } from "@/components/site/TeachersSection";
import { TestimonialsSection } from "@/components/site/TestimonialsSection";
import { WhyChoose } from "@/components/site/WhyChoose";
import { academy, classes } from "@/config/academy";
import { images } from "@/config/gallery";
import { GalleryGrid } from "@/components/site/GalleryGrid";


export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Oasis Academy — We Let Your. Mind Thrive | Tuition for Classes 5–10" },
      {
        name: "description",
        content:
          "Oasis Academy is a tuition centre for Classes 5 to 10 offering concept-based learning, individual attention, regular tests and revision. Admissions open.",
      },
      { property: "og:title", content: "Oasis Academy — We Let Your Mind Thrive" },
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


function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-background">
        <img
          src={images.hero}
          alt="A teacher kindly helping a student with her notebook"
          className="absolute inset-0 -z-20 hidden h-full w-full object-cover object-right lg:block"
          fetchPriority="high"
        />
        <div className="absolute inset-0 -z-10 hidden bg-gradient-hero lg:block" aria-hidden="true" />
        <div className="mx-auto max-w-7xl px-4 pb-12 pt-16 sm:px-6 sm:pt-24 lg:px-8 lg:py-40">
          <div className="max-w-xl">
            <p className="animate-rise text-xs font-semibold uppercase tracking-[0.3em] text-primary-soft">
              Welcome to Oasis Academy
            </p>
            <h1 className="animate-rise mt-6 text-balance text-5xl font-medium leading-[1.05] text-primary [animation-delay:80ms] sm:text-6xl lg:text-7xl">
              We Let Your
              <br />
              <em className="text-primary-soft">Mind Thrive</em>
            </h1>
            <span className="animate-rise mt-8 block h-px w-16 bg-gold [animation-delay:120ms]" aria-hidden="true" />
            <p className="animate-rise mt-8 max-w-md text-lg leading-relaxed text-muted-foreground [animation-delay:160ms]">
              {academy.intro}
            </p>
            <div className="animate-rise mt-10 flex flex-col gap-3 [animation-delay:240ms] sm:flex-row">
              <Button asChild variant="solid" size="xl">
                <Link to="/classes">
                  Explore Classes <ArrowRight />
                </Link>
              </Button>
              <Button asChild variant="outline-primary" size="xl">
                <Link to="/admission">Enquire Now</Link>
              </Button>
            </div>
          </div>
        </div>
        <img
          src={images.hero}
          alt=""
          aria-hidden="true"
          className="aspect-[4/3] w-full object-cover object-[70%_center] lg:hidden"
        />
      </section>

      <AboutSection />

      {/* Classes */}
      <section className="bg-secondary py-20 sm:py-28">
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

      <TeachersSection />
            {/* Life at Oasis / Gallery Preview */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Life at Oasis"
            title="Moments from Our Academy"
            description="A glimpse of our classroom test sessions, parent meetings, study tours, and student celebrations."
          />
          <div className="mt-12">
            <GalleryGrid limit={6} showFilters={false} />
          </div>
          <div className="mt-12 text-center">
            <Button asChild variant="outline-primary" size="lg">
              <Link to="/gallery">
                View All Photos & Moments <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>


      {/* <TestimonialsSection /> */}
      {/* <FaqSection /> */}
      <CtaBanner />
    </>
  );
}
