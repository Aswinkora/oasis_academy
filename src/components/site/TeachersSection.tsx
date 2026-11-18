import { GraduationCap, UserRound } from "lucide-react";

import { teachers } from "@/config/academy";
import { Editable } from "./Editable";
import { SectionHeading } from "./SectionHeading";

export function TeachersSection() {
  return (
    <section className="bg-secondary py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our teachers"
          title="Meet the people who guide our students"
          description="Experienced, caring teachers who make every subject approachable. Teacher profiles will be updated soon."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {teachers.map((t, i) => (
            <article
              key={i}
              className="reveal overflow-hidden rounded-3xl border bg-card shadow-soft transition-all hover:-translate-y-1 hover:shadow-lift"
            >
              <div className="relative flex aspect-[4/3] items-center justify-center bg-muted">
                {t.photo ? (
                  <img src={t.photo} alt={t.name} className="h-full w-full object-cover" loading="lazy" />
                ) : (
                  <div className="flex flex-col items-center gap-2 text-muted-foreground">
                    <span className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-dashed border-gold bg-card">
                      <UserRound className="h-9 w-9 text-navy-soft" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-medium">Photo coming soon</span>
                  </div>
                )}
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-primary">
                  <Editable value={t.name} />
                </h3>
                <p className="mt-1 text-sm font-medium text-navy-soft">
                  <Editable value={t.subjects} />
                </p>
                <p className="mt-3 flex items-start gap-2 text-sm text-muted-foreground">
                  <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  <Editable value={t.qualification} />
                </p>
                <p className="mt-1 pl-6 text-sm text-muted-foreground">
                  <Editable value={t.experience} />
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
