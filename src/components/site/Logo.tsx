import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    // <svg viewBox="0 0 40 40" aria-hidden="true" className={cn("h-10 w-10", className)}>
    //   <rect width="40" height="40" rx="11" className="fill-primary" />
    //   <path d="M8 27c4-2 8-3 12-3s8 1 12 3v3c-4-2-8-3-12-3s-8 1-12 3z" className="fill-gold" />
    //   <path
    //     d="M20 9c-.6 3.2-2.8 5.4-6 6 3.2.6 5.4 2.8 6 6 .6-3.2 2.8-5.4 6-6-3.2-.6-5.4-2.8-6-6z"
    //     className="fill-gold"
    //   />
    // </svg>
    <img 
    src="/images/logo.png"
    alt="Oasis Academy Logo"
    className={cn("h-10 w-10", className)}
    />
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className="group flex items-center gap-3" aria-label="Oasis Academy home">
      <LogoMark className="transition-transform group-hover:-rotate-6" />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-lg font-semibold tracking-wide",
            light ? "text-primary-foreground" : "text-primary",
          )}
        >
          OASIS ACADEMY
        </span>
        <span
          className={cn(
            "mt-1 text-[11px] font-medium tracking-wide",
            light ? "text-gold" : "text-muted-foreground",
          )}
        >
          We Let Your Mind Thrive
        </span>
      </span>
    </Link>
  );
}
