import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";
import logoAsset from "@/assets/oasis-logo.png.asset.json";

export function LogoMark({ className }: { className?: string }) {
  return <img src="/images/logo.png"   alt="" aria-hidden="true" className={cn("h-11 w-11 object-contain", className)} />;
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className="group flex items-center gap-3" aria-label="Oasis Academy home">
      <LogoMark />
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
