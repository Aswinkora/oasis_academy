import { createFileRoute } from "@tanstack/react-router";
import { Heart, ShieldCheck, Sparkles, TrendingUp } from "lucide-react";

import { AboutSection } from "@/components/site/AboutSection";
import { CtaBanner } from "@/components/site/CtaBanner";
import { PageHero } from "@/components/site/PageHero";
import { SectionHeading } from "@/components/site/SectionHeading";
import { TeachersSection } from "@/components/site/TeachersSection";
import { WhyChoose } from "@/components/site/WhyChoose";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — Oasis Academy" },
      {
        name: "description",
        content:
          "Learn about Oasis Academy's teaching approach, learning environment and goals for students in Classes 5 to 10.",
      },
      { property: "og:title", content: "About Oasis Academy" },
      {
        property: "og:description",
        content: "Our teaching approach, learning environment and educational goals for Classes 5 to 10.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "/images/oasis-about.jpg" },
      { property: "og:image:alt", content: "Oasis Academy learning environment" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

const values = [
  { icon: Heart, title: "Care", text: "We treat every student as an individual with their own pace and strengths." },
  { icon: Sparkles, title: "Clarity", text: "We explain concepts simply until they make complete sense." },
  { icon: ShieldCheck, title: "Discipline", text: "Regular routines, homework and tests build steady progress." },
  { icon: TrendingUp, title: "Growth", text: "We celebrate improvement and help students aim higher every term." },
];

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Helping students learn with understanding and confidence"
        description="Oasis Academy is a tuition centre for Classes 5 to 10, built on patient teaching, structured practice and close partnership with parents."
      />
      <AboutSection showLink={false} />
      <section className="bg-secondary py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Our values" title="What guides us every day" />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <div key={v.title} className="reveal rounded-xl border bg-card p-7">
                <v.icon className="h-8 w-8 text-gold" aria-hidden="true" />
                <h3 className="mt-4 text-xl font-semibold text-primary">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <WhyChoose />
      <TeachersSection />
      <CtaBanner />
    </>
  );
}
