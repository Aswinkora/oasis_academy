import { createFileRoute } from "@tanstack/react-router";

import { CtaBanner } from "@/components/site/CtaBanner";
import { GalleryGrid } from "@/components/site/GalleryGrid";
import { PageHero } from "@/components/site/PageHero";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Classrooms, Activities & Events | Oasis Academy" },
      {
        name: "description",
        content: "Photos of Oasis Academy classrooms, teaching activities and student events.",
      },
      { property: "og:title", content: "Oasis Academy Gallery" },
      { property: "og:description", content: "Classrooms, teaching activities and academy events." },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "/images/gallary/weekendexam.png" },
      { property: "og:image:alt", content: "Oasis Academy classroom and student activities" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: GalleryPage,
});

function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Moments from our classrooms"
        description="Learning, discovering and celebrating together at Oasis Academy."
      />
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GalleryGrid />
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
