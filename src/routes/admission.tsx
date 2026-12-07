import { createFileRoute } from "@tanstack/react-router";
import { CalendarCheck, MessageSquare, PhoneCall } from "lucide-react";
import { z } from "zod";

import { EnquiryForm } from "@/components/site/EnquiryForm";
import { PageHero } from "@/components/site/PageHero";

const searchSchema = z.object({
  class: z.coerce.number().int().min(5).max(10).optional().catch(undefined),
});

export const Route = createFileRoute("/admission")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: "Admissions Open 2026 — Oasis Academy Vavanoor" },
      {
        name: "description",
        content:
          "Enrol your child at Oasis Academy, Vavanoor for Classes 5 to 10. Individual attention, experienced faculty, and regular mock exams.",
      },
      { property: "og:title", content: "Admissions Open — Oasis Academy Vavanoor" },
      { property: "og:description", content: "Enquire about admission for Classes 5 to 10." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AdmissionPage,
});

const steps = [
  { icon: MessageSquare, title: "Send your enquiry", text: "Share a few details about your child." },
  { icon: PhoneCall, title: "We get in touch", text: "Our team contacts you the way you prefer." },
  { icon: CalendarCheck, title: "Visit & enrol", text: "Meet us, see the classroom and choose a batch." },
];

function AdmissionPage() {
  const { class: defaultClass } = Route.useSearch();
  return (
    <>
      <PageHero
        eyebrow="Admissions open"
        title="Admission Enquiry"
        description="Fill in the form and our team will contact you to discuss classes, batches and timings."
      />
      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.6fr] lg:px-8">
          <div>
            <h2 className="text-2xl font-semibold text-primary">How admission works</h2>
            <ol className="mt-6 space-y-4">
              {steps.map((s, i) => (
                <li key={s.title} className="flex gap-4 rounded-xl border bg-card p-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold font-display text-lg font-semibold text-gold-foreground">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="flex items-center gap-2 font-sans text-base font-semibold text-primary">
                      <s.icon className="h-4 w-4 text-primary-soft" aria-hidden="true" /> {s.title}
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <EnquiryForm defaultClass={defaultClass} />
        </div>
      </section>
    </>
  );
}
