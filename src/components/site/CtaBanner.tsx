import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";

export function CtaBanner() {
  return (
    <section className="bg-primary text-primary-foreground">
      <div className="reveal mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 py-16 sm:px-6 md:flex-row md:items-center lg:px-8">
        <div className="max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Admissions open</p>
          <h2 className="mt-3 text-balance text-3xl font-medium sm:text-4xl">
            Give your child the support to learn today and lead tomorrow.
          </h2>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button asChild variant="gold" size="xl">
            <Link to="/admission">
              Enquire Now <ArrowRight />
            </Link>
          </Button>
          <Button asChild variant="outline-light" size="xl">
            <Link to="/contact">Contact Us</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
