import { createFileRoute } from "@tanstack/react-router";
import { Info } from "lucide-react";

import { CtaBanner } from "@/components/site/CtaBanner";
import { PageHero } from "@/components/site/PageHero";
import { TimetableView } from "@/components/site/TimetableView";

export const Route = createFileRoute("/timetable")({
  head: () => ({
    meta: [
      { title: "Class Timetable & Batches — Oasis Academy" },
      {
        name: "description",
        content: "View class timings, batches, days and subjects for Classes 5 to 10 at Oasis Academy.",
      },
      { property: "og:title", content: "Oasis Academy Class Timetable" },
      { property: "og:description", content: "Batches, days and timings for Classes 5 to 10." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TimetablePage,
});

function TimetablePage() {
  return (
    <>
      <PageHero
        eyebrow="Class timetable"
        title="Batches, days and timings"
        description="Choose a class to see its batches. Morning and evening options help fit tuition around school."
      />
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-start gap-3 rounded-2xl border border-gold/50 bg-gold-soft p-4 text-sm text-gold-foreground">
            <Info className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            <p>Final timings are being confirmed. Please contact us for the latest batch availability.</p>
          </div>
          <TimetableView />
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
