import type { ReactNode } from "react";

export function PageHero({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-gradient-navy text-primary-foreground">
      <div className="pointer-events-none absolute inset-0 bg-dots opacity-50" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-gold" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <p className="animate-rise text-xs font-semibold uppercase tracking-[0.2em] text-gold">{eyebrow}</p>
        <h1 className="animate-rise mt-3 max-w-3xl text-balance text-4xl font-semibold leading-tight [animation-delay:80ms] sm:text-5xl">
          {title}
        </h1>
        {description ? (
          <p className="animate-rise mt-5 max-w-2xl text-lg leading-relaxed text-primary-foreground/80 [animation-delay:160ms]">
            {description}
          </p>
        ) : null}
        {children ? <div className="animate-rise mt-8 [animation-delay:240ms]">{children}</div> : null}
      </div>
    </section>
  );
}
