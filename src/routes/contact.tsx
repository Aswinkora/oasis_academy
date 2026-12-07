import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ContactDetails, MapEmbed } from "@/components/site/ContactDetails";
import { PageHero } from "@/components/site/PageHero";
import { whatsappLink } from "@/config/academy";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Location — Oasis Academy Vavanoor, Palakkad" },
      {
        name: "description",
        content:
          "Find Oasis Academy opposite the petrol pump near Nagalassery High School, Vavanoor. Call +91 90486 21118 or message on WhatsApp.",
      },
      { property: "og:title", content: "Contact Oasis Academy Vavanoor" },
      { property: "og:description", content: "Address, phone, WhatsApp and map directions." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title="We'd love to hear from you"
        description="Visit us, call, or send a message on WhatsApp. We're happy to answer questions about classes and admissions."
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button asChild variant="gold" size="xl">
            <Link to="/admission">
              Admission Enquiry <ArrowRight />
            </Link>
          </Button>
          <Button asChild variant="whatsapp" size="xl">
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              Chat on WhatsApp
            </a>
          </Button>
        </div>
      </PageHero>
      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_1.2fr] lg:px-8">
          <ContactDetails />
          <MapEmbed />
        </div>
      </section>
    </>
  );
}
