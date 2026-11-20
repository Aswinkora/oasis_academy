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
    <section className="border-b bg-secondary">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <p className="animate-rise text-xs font-semibold uppercase tracking-[0.25em] text-primary-soft">{eyebrow}</p>
        <h1 className="animate-rise mt-4 max-w-3xl text-balance text-4xl font-medium leading-tight text-primary [animation-delay:80ms] sm:text-5xl">
          {title}
        </h1>
        <span className="animate-rise mt-6 block h-px w-16 bg-gold [animation-delay:120ms]" aria-hidden="true" />
        {description ? (
          <p className="animate-rise mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground [animation-delay:160ms]">
            {description}
          </p>
        ) : null}
        {children ? <div className="animate-rise mt-8 [animation-delay:240ms]">{children}</div> : null}
      </div>
    </section>
  );
}
