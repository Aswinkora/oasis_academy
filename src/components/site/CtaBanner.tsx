import { Link } from "@tanstack/react-router";
import { ArrowRight, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";

export function CtaBanner() {
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal relative overflow-hidden rounded-[2rem] bg-gradient-navy px-6 py-14 text-center text-primary-foreground shadow-lift sm:px-12">
          <div className="pointer-events-none absolute inset-0 bg-dots opacity-40" aria-hidden="true" />
          <div
            className="pointer-events-none absolute -bottom-24 left-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-gold/25 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative mx-auto max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Admissions open</p>
            <h2 className="mt-3 text-balance text-3xl font-semibold sm:text-4xl">
              Give your child the support to learn today and lead tomorrow.
            </h2>
            <p className="mt-4 text-primary-foreground/75">
              Send us an enquiry and our team will get in touch to discuss classes, batches and timings.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Button asChild variant="gold" size="xl">
                <Link to="/admission">
                  Enquire Now <ArrowRight />
                </Link>
              </Button>
              <Button asChild variant="outline-light" size="xl">
                <Link to="/contact">
                  <Phone /> Contact Us
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
